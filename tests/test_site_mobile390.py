import html
import json
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
SHOT_DIR = ROOT / '.tgo' / 'prototype-shots'
HARNESS = ROOT / '.tgo' / 'mobile390_harness.html'
SHOT_HARNESS = ROOT / '.tgo' / 'm390_shot.html'
FILTERS_SHOT_HARNESS = ROOT / '.tgo' / 'm390_filters_shot.html'

CHECKS_SCRIPT = """
(function () {
  var out = { checks: {}, widths: {}, error: null };
  function finish() {
    var pre = document.getElementById('test-results');
    if (pre) { pre.textContent = JSON.stringify(out); }
    document.title = 'M390_DONE';
  }
  function visible(el) {
    return !!(el && (el.offsetParent !== null || window.getComputedStyle(el).position === 'fixed'));
  }
  function pollDesc(win, tries, cb) {
    var ok = false;
    try { ok = !!(win && win.__MISTYSTEP_DESC_LOADED__ === true); } catch (e) { ok = false; }
    if (ok || tries <= 0) { cb(); return; }
    setTimeout(function () { pollDesc(win, tries - 1, cb); }, 100);
  }
  function runChecks() {
    try {
      var frame = document.getElementById('f');
      var win = frame.contentWindow;
      var doc = win.document;
      out.widths.docScrollWidth = doc.documentElement.scrollWidth;
      out.widths.bodyScrollWidth = doc.body ? doc.body.scrollWidth : null;
      out.checks.noHOverflow = doc.documentElement.scrollWidth <= 390 && (!doc.body || doc.body.scrollWidth <= 390);
      out.checks.navToggleVisible = visible(doc.getElementById('nav-toggle'));
      out.checks.filtersOpenVisible = visible(doc.getElementById('filters-open'));
      out.checks.resetVisible = visible(doc.getElementById('reset-btn'));
      out.checks.sortVisible = visible(doc.getElementById('sort-select'));
      var plate = doc.querySelector('.plate');
      out.checks.firstPlateVisible = visible(plate);
      var plates = doc.querySelector('.plates');
      out.checks.platesNoOverflow = !!plates && plates.scrollWidth <= 392;
      var sub = doc.querySelector('.plate-meta--sub');
      out.checks.plateSubHasSource = !!(sub && sub.textContent.trim().length > 0);
      doc.getElementById('filters-open').click();
      setTimeout(function () {
        out.checks.filtersDialogOpen = doc.getElementById('filters-dialog').open === true;
        out.checks.facetsInDialog = doc.getElementById('facets').parentElement.id === 'filters-dialog-body';
        doc.getElementById('filters-apply').click();
        setTimeout(function () {
          out.checks.filtersDialogClosed = doc.getElementById('filters-dialog').open === false;
          out.checks.facetsBackInRail = doc.getElementById('facets').parentElement.id === 'filters-rail';
          finish();
        }, 80);
      }, 80);
    } catch (err) {
      out.error = String(err && err.message ? err.message : err);
      finish();
    }
  }
  var frameEl = document.getElementById('f');
  frameEl.addEventListener('load', function () {
    pollDesc(frameEl.contentWindow, 40, runChecks);
  });
})();
"""

SHOT_SCRIPT = """
(function () {
  var frameEl = document.getElementById('f');
  frameEl.addEventListener('load', function () {
    var tries = 0;
    function poll() {
      var win = frameEl.contentWindow;
      var ready = false;
      try { ready = !!(win && win.__MISTYSTEP_DESC_LOADED__ === true); } catch (e) { ready = false; }
      if ((ready || tries >= 40) && win && win.document.getElementById('filters-open')) {
        win.document.getElementById('filters-open').click();
        return;
      }
      tries++;
      setTimeout(poll, 100);
    }
    poll();
  });
})();
"""


def _harness_page(script):
    return (
        '<!doctype html><html><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        '<title>390 harness</title></head><body style="margin:0">'
        '<iframe id="f" src="../index.html" style="width:390px;height:844px;border:0;display:block"></iframe>'
        '<pre id="test-results"></pre>'
        '<script>\n' + script + '\n</script>'
        '</body></html>'
    )


def _run_dump(profile_dir, page_path):
    cmd = [
        CHROME,
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--no-first-run',
        '--no-default-browser-check',
        '--allow-file-access-from-files',
        f'--user-data-dir={profile_dir}',
        '--window-size=500,900',
        '--virtual-time-budget=15000',
        '--dump-dom',
        'file://' + str(page_path),
    ]
    return subprocess.run(cmd, capture_output=True, text=True, timeout=180)


def test_mobile390_layout():
    HARNESS.parent.mkdir(parents=True, exist_ok=True)
    SHOT_DIR.mkdir(parents=True, exist_ok=True)
    profile_dir = ROOT / '.tgo' / 'chrome-prof-mobile390'
    profile_dir.mkdir(parents=True, exist_ok=True)
    try:
        HARNESS.write_text(_harness_page(CHECKS_SCRIPT), encoding='utf-8')
        SHOT_HARNESS.write_text(_harness_page(''), encoding='utf-8')
        FILTERS_SHOT_HARNESS.write_text(_harness_page(SHOT_SCRIPT), encoding='utf-8')
        proc = _run_dump(profile_dir, HARNESS)
        out = proc.stdout or ''
        match = re.search(r'<pre id="test-results">(.*?)</pre>', out, flags=re.S)
        assert match, 'test-results <pre> not found; stderr tail: ' + (proc.stderr or '')[-2000:]
        payload = json.loads(html.unescape(match.group(1)))
        print(json.dumps(payload, indent=2, ensure_ascii=False))
        assert not payload.get('error'), f'390 harness error: {payload.get("error")}'
        checks = payload.get('checks') or {}
        for name in (
            'noHOverflow', 'navToggleVisible', 'filtersOpenVisible', 'resetVisible',
            'sortVisible', 'firstPlateVisible', 'platesNoOverflow', 'plateSubHasSource',
            'filtersDialogOpen', 'facetsInDialog', 'filtersDialogClosed', 'facetsBackInRail',
        ):
            assert checks.get(name) is True, f'390 check failed: {name} in {payload}'
    finally:
        shutil.rmtree(profile_dir, ignore_errors=True)
