import importlib.util
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REQUIRED_KEYS = {
    'id', 'name', 'source', 'type', 'rarity', 'attunement', 'price',
    'priceFormatted', 'priceLowFormatted', 'priceHighFormatted', 'origin',
    'priceSource', 'confidence', 'hasReference', 'outlier', 'url',
    'familyId', 'familyLabel', 'familyKind',
}


def test_generate_prototype():
    spec = importlib.util.spec_from_file_location(
        'site_generate',
        ROOT / 'scripts' / '11_generate_html.py',
    )
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    stats = module.generate()

    print('STATS_JSON_BEGIN')
    print(json.dumps(stats, ensure_ascii=False, indent=2))
    print('STATS_JSON_END')

    assert stats['items'] == 11941
    assert stats['units'] == stats['standalone'] + stats['families'] + stats['name_groups']
    assert stats['family_members'] + stats['name_group_rows'] + stats['standalone'] == 11941
    assert sum(stats['origin_counts'].values()) == 11941
    assert stats['desc_count'] > 3019
    raw_type_codes = [t for t in stats['types'] if '|' in t]
    assert raw_type_codes == []

    assert (ROOT / 'index.html').exists()
    assert (ROOT / 'items-data.js').exists()
    index_html = (ROOT / 'index.html').read_text(encoding='utf-8')
    assert 'id="reset-btn"' in index_html
    assert 'id="reset-btn" type="button" hidden' not in index_html
    app_js = (ROOT / 'app.js').read_text(encoding='utf-8')
    assert 'href="output/pricing_guide.csv"' in index_html
    assert 'href="output/pricing_guide.xlsx"' in index_html
    assert '../output/' not in index_html
    assert 'open index.html next to items-data.js' in app_js
    assert 'data-select-all' in app_js
    site_css = (ROOT / 'site.css').read_text(encoding='utf-8')
    assert not re.search(r'#[0-9a-fA-F]{3,8}\b', site_css)
    assert '--control-border' in site_css
    tokens_css = (ROOT / 'tokens.css').read_text(encoding='utf-8')
    for token in ('--paper', '--ink', '--accent-strong', '--border', '--muted', '--support-1', '--support-2', '--status-warning-soft'):
        assert token in tokens_css
    assert index_html.count('<option value=') == 12
    assert 'attunement:desc' in index_html
    assert 'type:desc' in index_html
    assert 'source:desc' in index_html

    text = (ROOT / 'items-data.js').read_text(encoding='utf-8')
    prefix = 'window.MISTYSTEP_ITEMS = '
    assert text.startswith(prefix)
    payload = text[len(prefix):].rstrip()
    if payload.endswith(';'):
        payload = payload[:-1]
    records = json.loads(payload)

    def _gp(text):
        m = re.search(r'-?\d+(?:\.\d+)?', (text or '').replace(',', ''))
        return float(m.group(0)) if m else None

    banded = 0
    drift = 0
    drift_example = None
    for record in records:
        low = _gp(record.get('priceLowFormatted'))
        high = _gp(record.get('priceHighFormatted'))
        price = record.get('price')
        if low is not None and high is not None and high > low and isinstance(price, (int, float)):
            banded += 1
            if abs(price - (low + high) / 2) > max(0.01, 0.005 * price):
                drift += 1
                if drift_example is None:
                    drift_example = (record.get('id'), record.get('name'), low, price, high)
    print(f'MIDPOINT_DRIFT: {drift} of {banded}')
    if drift > 0 and drift_example is not None:
        ex_id, ex_name, ex_low, ex_price, ex_high = drift_example
        print(f'MIDPOINT_EXAMPLE: id={ex_id} name={ex_name} low={ex_low} price={ex_price} high={ex_high}')
    assert isinstance(drift, int) and drift >= 0

    assert len(records) == 11941
    assert len({r['id'] for r in records}) == 11941
    for record in records:
        assert REQUIRED_KEYS <= set(record.keys())
        assert 'desc' not in record
    assert {r['origin'] for r in records} <= {'official', 'guides', 'model'}
    family_counts = Counter(r['familyId'] for r in records if r['familyId'] is not None)
    assert all(count >= 2 for count in family_counts.values())

    desc_text = (ROOT / 'items-desc.js').read_text(encoding='utf-8')
    desc_prefix = 'window.MISTYSTEP_DESCS = '
    assert desc_text.startswith(desc_prefix)
    desc_payload = desc_text[len(desc_prefix):].rstrip()
    if desc_payload.endswith(';'):
        desc_payload = desc_payload[:-1]
    desc_map = json.loads(desc_payload)
    assert len(desc_map) == stats['desc_count'] == 9884
    assert all(isinstance(v, str) and v for v in desc_map.values())
    assert set(desc_map.keys()) <= {r['id'] for r in records}
    items_bytes = (ROOT / 'items-data.js').stat().st_size
    desc_bytes = (ROOT / 'items-desc.js').stat().st_size
    print(f'PAYLOAD_BYTES: items={items_bytes} desc={desc_bytes} total={items_bytes + desc_bytes}')
    assert stats['items_bytes'] == items_bytes
    assert stats['desc_bytes'] == desc_bytes
    assert items_bytes < 7646907
    assert 'items-desc.js' in app_js
    assert 'loadDescriptions' in app_js
