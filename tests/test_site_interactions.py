import html
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
HARNESS = ROOT / '_interaction_harness.html'


def test_prototype_interactions():
    index_html = (ROOT / 'index.html').read_text(encoding='utf-8')
    checks_js = (ROOT / 'tests' / 'site_interaction_checks.js').read_text(encoding='utf-8')
    harness = index_html.replace(
        '</body>',
        '<script>\n' + checks_js + '\n</script></body>',
        1,
    )
    assert harness != index_html
    profile_dir = ROOT / '.tgo' / 'chrome-prof-interactions'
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
            '--virtual-time-budget=30000',
            '--dump-dom',
            'file://' + str(HARNESS),
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
        out = proc.stdout or ''
        match = re.search(r'<pre id="test-results">(.*?)</pre>', out, flags=re.S)
        assert match, 'test-results <pre> not found in dumped DOM; stderr tail: ' + (proc.stderr or '')[-2000:]
        results_text = html.unescape(match.group(1))
        print(results_text)
        summary = re.search(r'SUMMARY pass=(\d+) fail=(\d+)', results_text)
        assert summary, 'SUMMARY line missing in results:\n' + results_text
        assert int(summary.group(2)) == 0, 'interaction failures:\n' + results_text
        assert int(summary.group(1)) >= 16, 'expected at least 16 passes:\n' + results_text
    finally:
        try:
            HARNESS.unlink()
        except FileNotFoundError:
            pass
        shutil.rmtree(profile_dir, ignore_errors=True)
