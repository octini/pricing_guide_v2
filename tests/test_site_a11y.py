import html
import json
import re
import shutil
import subprocess
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
AXE_URL = 'https://cdn.jsdelivr.net/npm/axe-core@4/axe.min.js'
AXE_PATH = ROOT / '.tgo' / 'axe.min.js'
HARNESS = ROOT / '_a11y_harness.html'

RUNNER = """
window.addEventListener('load', function () {
  var out = { initial: null, dialog: null, error: null };
  function writeOut() {
    var el = document.getElementById('axe-results');
    if (el) { el.textContent = JSON.stringify(out); }
    document.title = 'AXE_DONE';
  }
  function simplify(res) {
    return (res.violations || []).map(function (v) {
      return {
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: (v.nodes || []).map(function (n) { return n.target; })
      };
    });
  }
  function pollDesc(cb, tries) {
    if (window.__MISTYSTEP_DESC_LOADED__ === true || tries <= 0) { cb(); return; }
    setTimeout(function () { pollDesc(cb, tries - 1); }, 100);
  }
  function fail(err) {
    out.error = String(err && err.message ? err.message : err);
    writeOut();
  }
  pollDesc(function () {
    var config = { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] } };
    axe.run(document, config).then(function (res1) {
      out.initial = simplify(res1);
      var s = document.getElementById('search');
      s.value = 'acid';
      s.dispatchEvent(new Event('input', { bubbles: true }));
      setTimeout(function () {
        var b = document.querySelector('.row-open[data-open="acid_xphb"]');
        if (b) { b.click(); }
        setTimeout(function () {
          axe.run(document).then(function (res2) {
            out.dialog = simplify(res2);
            writeOut();
          }).catch(fail);
        }, 150);
      }, 280);
    }).catch(fail);
  }, 40);
});
"""


def _ensure_axe():
    if AXE_PATH.exists() and AXE_PATH.stat().st_size >= 100000:
        content = AXE_PATH.read_text(encoding='utf-8', errors='replace')
        if 'axe.run' in content or content.startswith('!function'):
            return content
    AXE_PATH.parent.mkdir(parents=True, exist_ok=True)
    try:
        request = urllib.request.Request(AXE_URL, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(request, timeout=60) as response:
            data = response.read()
    except Exception as exc:
        raise AssertionError(f'axe download failed: {exc!r}')
    text = data.decode('utf-8', errors='replace')
    assert 'axe.run' in text or text.startswith('!function'), 'downloaded axe content looks invalid'
    AXE_PATH.write_text(text, encoding='utf-8')
    return text


def test_prototype_axe_audit():
    axe_js = _ensure_axe()
    assert '</script>' not in axe_js, 'axe source contains a script-closing sequence'
    index_html = (ROOT / 'index.html').read_text(encoding='utf-8')
    injection = (
        '<pre id="axe-results" hidden></pre>'
        '<script>\n' + axe_js + '\n</script>'
        '<script>\n' + RUNNER + '\n</script></body>'
    )
    harness = index_html.replace('</body>', injection, 1)
    assert harness != index_html
    profile_dir = ROOT / '.tgo' / 'chrome-prof-a11y'
    profile_dir.mkdir(parents=True, exist_ok=True)
    try:
        HARNESS.write_text(harness, encoding='utf-8')
        cmd = [
            CHROME,
            '--headless=new',
            '--disable-gpu',
            '--hide-scrollbars',
            '--no-first-run',
            '--no-default-browser-check',
            '--allow-file-access-from-files',
            f'--user-data-dir={profile_dir}',
            '--window-size=1440,1000',
            '--virtual-time-budget=60000',
            '--dump-dom',
            'file://' + str(HARNESS),
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
        out = proc.stdout or ''
        match = re.search(r'<pre id="axe-results"[^>]*>(.*?)</pre>', out, flags=re.S)
        assert match, 'axe-results <pre> not found in dumped DOM; stderr tail: ' + (proc.stderr or '')[-2000:]
        payload = json.loads(html.unescape(match.group(1)))
        print(json.dumps(payload, indent=2, ensure_ascii=False))
        assert not payload.get('error'), f'axe runner error: {payload.get("error")}'
        for label in ('initial', 'dialog'):
            violations = payload.get(label) or []
            for violation in violations:
                print(f'AXE {label}: {violation.get("id")} impact={violation.get("impact")} help={violation.get("help")} nodes={violation.get("nodes")}')
            serious = [v for v in violations if v.get('impact') in ('serious', 'critical')]
            assert not serious, f'{label} serious/critical axe violations: {json.dumps(serious, indent=2)}'
    finally:
        try:
            HARNESS.unlink()
        except FileNotFoundError:
            pass
        shutil.rmtree(profile_dir, ignore_errors=True)
