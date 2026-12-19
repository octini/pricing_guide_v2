(function () {
  'use strict';
  window.__pop = 0;
  window.addEventListener('popstate', function () { window.__pop++; });

  var pre = document.createElement('pre');
  pre.id = 'test-results';
  document.body.appendChild(pre);

  var pass = 0;
  var fail = 0;
  var lines = [];

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }
  function frameWait(ms) {
    return new Promise(function (resolve) {
      requestAnimationFrame(function () { setTimeout(resolve, ms); });
    });
  }
  function assert(cond, msg) {
    if (!cond) { throw new Error(msg || 'assertion failed'); }
  }
  function eq(actual, expected, msg) {
    if (actual !== expected) {
      throw new Error((msg || 'not equal') + ' (got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected) + ')');
    }
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function countText() { return document.getElementById('results-count').textContent; }
  function setSearch(value) {
    var input = document.getElementById('search');
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function visibleVariantRows(idx) {
    return $$('.variant-row:not([hidden])').filter(function (el) {
      return idx === null || el.getAttribute('data-family-idx') === String(idx);
    }).length;
  }

  var checks = [
    {
      name: 'initial_render',
      fn: async function () {
        eq(countText(), 'Showing 1–50 of 4,351 rows · 11,941 items', 'initial count line');
        eq(visibleVariantRows(null), 0, 'variant rows hidden initially');
        assert($$('.item-row:not([hidden])').length > 0, 'standalone item rows render on page 1');
        assert($$('.group-row').length >= 1, 'group rows present');
        assert(document.getElementById('pagination').hidden === false, 'pagination visible');
      }
    },
    {
      name: 'descriptions_loaded',
      fn: async function () {
        assert(window.__MISTYSTEP_DESC_LOADED__ === true, 'desc loaded flag');
      }
    },
    {
      name: 'family_expand_collapse',
      fn: async function () {
        var btn = $('[data-toggle-family]');
        assert(btn, 'group toggle exists');
        var idx = btn.getAttribute('data-family-idx');
        btn.click();
        eq(btn.getAttribute('aria-expanded'), 'true', 'expanded after click');
        assert(visibleVariantRows(idx) > 0, 'variant rows visible after expand');
        btn.click();
        eq(btn.getAttribute('aria-expanded'), 'false', 'collapsed after second click');
        eq(visibleVariantRows(idx), 0, 'variant rows hidden after collapse');
      }
    },
    {
      name: 'search_flattens',
      fn: async function () {
        setSearch('longsword');
        await wait(280);
        eq(countText(), 'Showing 1–50 of 129 items', 'search count');
        eq($$('#ledger-tbody .group-row').length, 0, 'no group rows while searching');
        eq($$('#ledger-tbody .item-row:not([hidden])').length, 50, '50 flat item rows');
        var chipText = '';
        $$('#active-filters .chip').forEach(function (c) { chipText += c.textContent + ' '; });
        assert(chipText.indexOf('Search: “longsword”') !== -1, 'search chip text, got: ' + chipText);
        document.getElementById('search-clear').click();
        await wait(280);
        eq(countText(), 'Showing 1–50 of 4,351 rows · 11,941 items', 'count after clear');
      }
    },
    {
      name: 'sort_header',
      fn: async function () {
        $('button[data-sort="price"]').click();
        eq($('th[data-col="price"]').getAttribute('aria-sort'), 'ascending', 'price ascending');
        eq($$('th[aria-sort]').length, 1, 'exactly one aria-sort');
        $('button[data-sort="price"]').click();
        eq($('th[data-col="price"]').getAttribute('aria-sort'), 'descending', 'price descending');
        $('button[data-sort="name"]').click();
        eq($('th[data-col="name"]').getAttribute('aria-sort'), 'ascending', 'name ascending');
      }
    },
    {
      name: 'master_type_clear_pick_all',
      fn: async function () {
        var master = $('input[data-select-all="type"]');
        assert(master, 'type master exists');
        master.click();
        await wait(30);
        eq(master.checked, false, 'master unchecked after clear');
        eq(master.indeterminate, false, 'master not indeterminate when empty');
        eq(countText(), 'Showing 0 of 11,941 items', 'empty count (no types)');
        eq(document.getElementById('state-empty').hidden, false, 'empty state visible');
        eq(document.getElementById('empty-title').textContent, 'No items match these filters', 'empty title');
        assert(document.getElementById('empty-body').textContent.indexOf('No item types are selected') !== -1, 'empty body mentions types');
        eq(document.getElementById('reset-btn').disabled, false, 'reset enabled with active filter');
        $('input[data-type="Potion"]').click();
        await wait(30);
        eq(master.indeterminate, true, 'master indeterminate with one type');
        eq($('[data-selected-count="type"]').textContent, '1 / 34', 'type selected count');
        eq(document.getElementById('state-empty').hidden, true, 'empty state hidden');
        assert($$('.item-row:not([hidden])').length > 0, 'rows visible for Potion');
        master.click();
        await wait(30);
        eq(master.checked, true, 'master checked after select all');
        eq(master.indeterminate, false, 'master not indeterminate when full');
        eq($('[data-selected-count="type"]').textContent, '34 / 34', 'type full count');
        eq(countText(), 'Showing 1–50 of 4,351 rows · 11,941 items', 'count restored');
      }
    },
    {
      name: 'master_source_facet_search_flow',
      fn: async function () {
        var master = $('input[data-select-all="source"]');
        assert(master, 'source master exists');
        master.click();
        await wait(30);
        var facetSearch = $('[data-facet-search="source"]');
        facetSearch.value = 'Call from the Deep';
        facetSearch.dispatchEvent(new Event('input', { bubbles: true }));
        await wait(30);
        $('input[data-source="Call from the Deep"]').click();
        await wait(50);
        eq(master.indeterminate, true, 'source master indeterminate');
        eq($('[data-selected-count="source"]').textContent, '1 / 86', 'source selected count');
        eq(countText(), 'Showing 1–50 of 50 rows · 483 items', 'single-source count');
        var chipText = '';
        $$('#active-filters .chip').forEach(function (c) { chipText += c.textContent + ' '; });
        assert(chipText.indexOf('Call from the Deep') !== -1, 'source chip present: ' + chipText);
      }
    },
    {
      name: 'reset_and_undo',
      fn: async function () {
        document.getElementById('reset-btn').click();
        await wait(30);
        eq(countText(), 'Showing 1–50 of 4,351 rows · 11,941 items', 'count after reset');
        eq(document.getElementById('reset-btn').disabled, true, 'reset disabled after reset');
        eq(document.getElementById('undo-btn').hidden, false, 'undo visible after reset');
        document.getElementById('undo-btn').click();
        await wait(30);
        eq(countText(), 'Showing 1–50 of 50 rows · 483 items', 'count after undo');
        document.getElementById('reset-btn').click();
        await wait(30);
        eq(countText(), 'Showing 1–50 of 4,351 rows · 11,941 items', 'count after second reset');
        var facetSearch = $('[data-facet-search="source"]');
        facetSearch.value = '';
        facetSearch.dispatchEvent(new Event('input', { bubbles: true }));
      }
    },
    {
      name: 'pagination',
      fn: async function () {
        var link = $('#pagination a[data-page="2"]');
        assert(link, 'page 2 link exists');
        link.click();
        await wait(40);
        eq(countText(), 'Showing 51–100 of 4,351 rows · 11,941 items', 'page 2 count');
        eq($('#pagination [aria-current="page"]').textContent, '2', 'current page indicator');
        eq(new URLSearchParams(window.location.search).get('page'), '2', 'page URL param');
        eq(document.activeElement && document.activeElement.id, 'results', 'focus moved to results');
        $('#pagination a[data-page="1"]').click();
        await wait(40);
        eq(countText(), 'Showing 1–50 of 4,351 rows · 11,941 items', 'back to page 1');
      }
    },
    {
      name: 'price_input_and_slider_debounce',
      fn: async function () {
        var num = document.getElementById('price-min-n');
        num.value = '500';
        num.dispatchEvent(new Event('change', { bubbles: true }));
        await wait(40);
        var readout = document.getElementById('price-readout');
        assert(readout.textContent.indexOf('500 gp') === 0, 'readout starts at 500 gp, got: ' + readout.textContent);
        var before = readout.textContent;
        var range = document.getElementById('price-min-r');
        range.click();
        range.value = '350';
        range.dispatchEvent(new Event('input', { bubbles: true }));
        await wait(160);
        assert(readout.textContent !== before, 'readout changed after slider');
        assert(readout.textContent.indexOf('1.4 gp') === 0, 'readout from slider pos 350, got: ' + readout.textContent);
        document.getElementById('reset-btn').click();
        await wait(40);
        eq(readout.textContent, '0 cp – 985,000 gp', 'readout after reset');
      }
    },
    {
      name: 'theme_toggle',
      fn: async function () {
        var darkBtn = $('[data-theme-option="dark"]');
        darkBtn.click();
        await wait(20);
        eq(document.documentElement.classList.contains('dark'), true, 'dark class on');
        eq(window.localStorage.getItem('ds-theme'), 'dark', 'localStorage dark');
        eq(darkBtn.getAttribute('aria-pressed'), 'true', 'dark pressed');
        $('[data-theme-option="light"]').click();
        await wait(20);
        eq(document.documentElement.classList.contains('dark'), false, 'dark class off');
        eq(window.localStorage.getItem('ds-theme'), 'light', 'localStorage light');
        $('[data-theme-option="system"]').click();
        await wait(20);
        eq(document.documentElement.dataset.themeMode, 'system', 'theme mode system');
        var stored = window.localStorage.getItem('ds-theme');
        assert(stored === null || stored === 'system', 'system clears stored theme, got: ' + stored);
      }
    },
    {
      name: 'dialog_open_desc_and_band',
      fn: async function () {
        setSearch('acid');
        await wait(280);
        var btn = $('.row-open[data-open="acid_xphb"]');
        assert(btn, 'acid row button exists');
        btn.click();
        await wait(40);
        var dialog = document.getElementById('item-dialog');
        eq(dialog.open, true, 'dialog open');
        eq(new URLSearchParams(window.location.search).get('item'), 'acid_xphb', 'item URL param');
        eq(document.getElementById('item-title').textContent, 'Acid', 'dialog title');
        eq($('.price-big').textContent, '25 gp', 'price big');
        var descText = $('.item-desc').textContent;
        assert(descText.indexOf('Attack action') !== -1, 'desc text present');
        assert(descText.indexOf('No rules summary') === -1, 'desc is not fallback');
        eq($('.band-marker').style.left, '50%', 'band marker at midpoint');
      }
    },
    {
      name: 'dialog_copy_link_toast',
      fn: async function () {
        Object.defineProperty(navigator, 'clipboard', {
          value: { writeText: function (t) { window.__copied = t; return Promise.resolve(); } },
          configurable: true
        });
        document.getElementById('copy-link').click();
        await wait(80);
        assert(window.__copied && window.__copied.indexOf('item=acid_xphb') !== -1, 'copied URL includes item, got: ' + window.__copied);
        eq(document.getElementById('toast').hidden, false, 'toast visible');
        eq(document.getElementById('toast-title').textContent, 'Link copied', 'toast title');
        document.getElementById('toast-close').click();
        await wait(20);
        eq(document.getElementById('toast').hidden, true, 'toast hidden after close');
      }
    },
    {
      name: 'dialog_close_history_back',
      fn: async function () {
        $('[data-close-item]').click();
        for (var pi = 0; pi < 40; pi++) {
          await wait(50);
          if (document.getElementById('item-dialog').open === false && new URLSearchParams(window.location.search).get('item') === null && window.__pop >= 1) { break; }
        }
        eq(document.getElementById('item-dialog').open, false, 'dialog closed');
        eq(new URLSearchParams(window.location.search).get('item'), null, 'item param removed');
        assert(window.__pop >= 1, 'popstate fired (history.back used), __pop=' + window.__pop);
        var btn = $('.row-open[data-open="acid_xphb"]');
        assert(btn, 'acid row button exists on reopen');
        btn.click();
        await wait(60);
        eq(document.getElementById('item-dialog').open, true, 'dialog reopened');
        window.history.back();
        for (var pj = 0; pj < 40; pj++) {
          await wait(50);
          if (document.getElementById('item-dialog').open === false && new URLSearchParams(window.location.search).get('item') === null) { break; }
        }
        eq(document.getElementById('item-dialog').open, false, 'dialog closed by back');
        eq(new URLSearchParams(window.location.search).get('item'), null, 'item param null after back');
      }
    },
    {
      name: 'filters_sheet_reparent',
      fn: async function () {
        document.getElementById('filters-open').click();
        await wait(60);
        eq(document.getElementById('filters-dialog').open, true, 'filters dialog open');
        eq(document.getElementById('facets').parentElement.id, 'filters-dialog-body', 'facets moved into dialog');
        document.getElementById('filters-apply').click();
        await wait(60);
        eq(document.getElementById('filters-dialog').open, false, 'filters dialog closed');
        eq(document.getElementById('facets').parentElement.id, 'filters-rail', 'facets moved back to rail');
      }
    },
    {
      name: 'empty_search_context_and_clear',
      fn: async function () {
        document.getElementById('reset-btn').click();
        await wait(30);
        setSearch('zzzz');
        await wait(280);
        eq(countText(), 'Showing 0 of 11,941 items', 'empty search count');
        eq(document.getElementById('state-empty').hidden, false, 'empty state visible');
        eq(document.getElementById('empty-title').textContent, 'No items match “zzzz”', 'contextual empty title');
        assert(document.getElementById('empty-body').textContent.indexOf('Try a different search') !== -1, 'contextual empty body');
        eq(document.getElementById('empty-clear-search').hidden, false, 'clear search visible');
        document.getElementById('empty-clear-search').click();
        await wait(60);
        eq(document.getElementById('search').value, '', 'search cleared');
        eq(countText(), 'Showing 1–50 of 4,351 rows · 11,941 items', 'count restored after clear search');
      }
    }
  ];

  function pollDesc(attempts) {
    return new Promise(function (resolve) {
      function step(left) {
        if (window.__MISTYSTEP_DESC_LOADED__ === true || left <= 0) { resolve(); return; }
        setTimeout(function () { step(left - 1); }, 100);
      }
      step(attempts);
    });
  }

  function finish() {
    var summary = 'SUMMARY pass=' + pass + ' fail=' + fail;
    lines.push(summary);
    pre.textContent = lines.join('\n');
    document.title = summary;
  }

  function runChecks() {
    var chain = pollDesc(40);
    checks.forEach(function (check) {
      chain = chain.then(function () {
        return Promise.resolve()
          .then(function () { return check.fn(); })
          .then(function () {
            pass++;
            lines.push('PASS ' + check.name);
          })
          .catch(function (err) {
            fail++;
            lines.push('FAIL ' + check.name + ': ' + (err && err.message ? err.message : String(err)));
          });
      });
    });
    chain.then(finish).catch(function (err) {
      fail++;
      lines.push('FAIL runner: ' + (err && err.message ? err.message : String(err)));
      finish();
    });
  }

  if (document.readyState === 'complete') {
    runChecks();
  } else {
    window.addEventListener('load', function () {
      setTimeout(runChecks, 30);
    });
  }
})();
