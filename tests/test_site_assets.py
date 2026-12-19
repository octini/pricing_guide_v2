import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_prototype_fonts_vendored():
    fonts_dir = ROOT / 'fonts'
    for name in ('inter-latin-wght-normal.woff2', 'bricolage-grotesque-latin-wght-normal.woff2'):
        path = fonts_dir / name
        assert path.exists(), name
        assert path.stat().st_size > 10000, name
        assert path.read_bytes()[:4] == b'wOF2', name
    fonts_css = (ROOT / 'fonts.css').read_text(encoding='utf-8')
    assert "url('fonts/inter-latin-wght-normal.woff2')" in fonts_css
    assert "url('fonts/bricolage-grotesque-latin-wght-normal.woff2')" in fonts_css
    assert 'jsdelivr' not in fonts_css
