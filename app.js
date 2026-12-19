(function () {
  'use strict';

  var ITEMS = window.MISTYSTEP_ITEMS || [];
  var ITEM_TOTAL = ITEMS.length;

  /* Helpers */

  function esc(s) {
    if (s === null || s === undefined) { return ''; }
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cmpStr(a, b) {
    var as = (a === null || a === undefined) ? '' : String(a).toLowerCase();
    var bs = (b === null || b === undefined) ? '' : String(b).toLowerCase();
    return as.localeCompare(bs);
  }

  function fmtNum(n) {
    return Number(n).toLocaleString('en-US');
  }

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function closestEl(node, selector) {
    var el = node;
    if (el && el.nodeType === 1 && el.closest) {
      try { return el.closest(selector); } catch (e) { return null; }
    }
    while (el && el.nodeType === 1) {
      if (el.matches && el.matches(selector)) { return el; }
      el = el.parentElement;
    }
    return null;
  }

  function announce(text) {
    if (els.announcer) { els.announcer.textContent = text; }
  }

  /* Lookup tables */

  var ORIGINS = [
    { id: 'official', label: 'Book price' },
    { id: 'guides', label: 'Guide price' },
    { id: 'model', label: 'Model estimate' }
  ];
  var ORIGIN_LABEL = {};
  var i;
  for (i = 0; i < ORIGINS.length; i++) {
    ORIGIN_LABEL[ORIGINS[i].id] = ORIGINS[i].label;
  }

  var RARITY_ORDER = { Mundane: 0, Unknown: 1, 'Unknown Magic': 2, Common: 3, Uncommon: 4, Rare: 5, 'Very Rare': 6, Legendary: 7, Artifact: 8, Varies: 9 };
  var RARITIES_STANDARD = ['Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary', 'Artifact'];
  var RARITIES_OTHER = ['Mundane', 'Unknown', 'Unknown Magic', 'Varies'];
  var PIPS = { Common: 1, Uncommon: 2, Rare: 3, 'Very Rare': 4, Legendary: 5, Artifact: 6 };

  function raritySlug(rarity) {
    return String(rarity || '').toLowerCase().replace(/ /g, '-');
  }

  function rarityRank(rarity) {
    if (hasOwn(RARITY_ORDER, rarity)) { return RARITY_ORDER[rarity]; }
    return 9;
  }

  /* Derived data */

  var ALL_TYPES = [];
  var ALL_SOURCES = [];
  var PRICE_MAX = 0;
  var itemById = {};
  var familyTotals = {};
  (function buildDerived() {
    var seenTypes = {};
    var seenSources = {};
    var idx;
    for (idx = 0; idx < ITEMS.length; idx++) {
      var item = ITEMS[idx];
      item._hay = [item.name, item.familyLabel || '', item.type, item.source, item.rarity].join(' ').toLowerCase();
      if (item.id !== null && item.id !== undefined) { itemById[item.id] = item; }
      if (item.type && !hasOwn(seenTypes, item.type)) {
        seenTypes[item.type] = true;
        ALL_TYPES.push(item.type);
      }
      if (item.source && !hasOwn(seenSources, item.source)) {
        seenSources[item.source] = true;
        ALL_SOURCES.push(item.source);
      }
      if (typeof item.price === 'number' && item.price > PRICE_MAX) { PRICE_MAX = item.price; }
      if (item.familyId) {
        familyTotals[item.familyId] = (familyTotals[item.familyId] || 0) + 1;
      }
    }
    ALL_TYPES.sort(cmpStr);
    ALL_SOURCES.sort(cmpStr);
  })();
  if (!(PRICE_MAX > 0)) { PRICE_MAX = 10000; }

  var PRICE_MIN = 0;
  var PAGE_SIZE = 50;
  var SLIDER_MAX = 1000;
  var LOG_LO = Math.log10(0.001);
  var LOG_HI = Math.log10(PRICE_MAX);

  var PRESETS = [
    { id: 'under-100', label: 'Under 100 gp', min: 0, max: 100 },
    { id: '100-1000', label: '100–1,000 gp', min: 100, max: 1000 },
    { id: '1000-10000', label: '1,000–10,000 gp', min: 1000, max: 10000 },
    { id: 'over-10000', label: '10,000+ gp', min: 10000, max: PRICE_MAX }
  ];

  function fmtPrice(gp) {
    var n = Number(gp);
    if (isNaN(n)) { n = 0; }
    if (n < 1) { return Math.round(n * 100) + ' cp'; }
    if (n < 10) { return (Math.round(n * 10) / 10) + ' gp'; }
    return Math.round(n).toLocaleString('en-US') + ' gp';
  }

  function posToVal(p) {
    var pos = Number(p);
    if (isNaN(pos)) { pos = 0; }
    if (pos < 0) { pos = 0; }
    if (pos > SLIDER_MAX) { pos = SLIDER_MAX; }
    var val = Math.pow(10, LOG_LO + (LOG_HI - LOG_LO) * (pos / SLIDER_MAX));
    if (val < 10) { return Math.round(val * 100) / 100; }
    if (val < 100) { return Math.round(val * 10) / 10; }
    return Math.round(val);
  }

  function valToPos(v) {
    var val = Number(v);
    if (isNaN(val) || val < 0.001) { val = 0.001; }
    var pos = Math.round(1000 * (Math.log10(val) - LOG_LO) / (LOG_HI - LOG_LO));
    if (pos < 0) { pos = 0; }
    if (pos > SLIDER_MAX) { pos = SLIDER_MAX; }
    return pos;
  }

  /* Icons for JS-generated markup */

  var X_ICON = '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg>';
  var CARET_ICON = '<svg class="icon caret" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  var ARROW_LEFT_ICON = '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>';
  var ARROW_RIGHT_ICON = '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
  var CHECK_ICON = '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
  var WARN_ICON = '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>';
  var COPY_ICON = '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  var EXTERNAL_ICON = '<svg class="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';

  /* State */

  function allOriginIds() {
    var ids = [];
    var idx;
    for (idx = 0; idx < ORIGINS.length; idx++) { ids.push(ORIGINS[idx].id); }
    return ids;
  }

  function defaultState() {
    return {
      q: '',
      rarity: [],
      attune: '',
      origin: allOriginIds(),
      type: ALL_TYPES.slice(),
      source: ALL_SOURCES.slice(),
      min: PRICE_MIN,
      max: PRICE_MAX,
      sort: 'name',
      dir: 'asc',
      page: 1
    };
  }

  var state = defaultState();
  var preResetState = null;
  var expandedFamilies = {};
  var currentItemId = null;
  var itemHistoryPushed = false;
  var itemOpenSeq = 0;
  var handledItemCloseSeq = 0;
  var pendingItemCloseSeq = 0;
  var suppressUrlSync = false;
  var sliderRenderTimer = null;
  var descriptionsLoaded = false;
  var lastTotalPages = 1;
  var currentThemeMode = 'system';

  /* List separator choice: comma by default; if any rarity, type, or source
     value contains a comma, every comma list (rarity, type, source) uses
     the tilde character instead. Detected once here from the data. */
  var LIST_SEP = ',';
  (function chooseListSep() {
    var values = [];
    var idx;
    var key;
    for (key in RARITY_ORDER) {
      if (hasOwn(RARITY_ORDER, key)) { values.push(key); }
    }
    values = values.concat(ALL_TYPES);
    values = values.concat(ALL_SOURCES);
    for (idx = 0; idx < values.length; idx++) {
      if (String(values[idx]).indexOf(',') !== -1) {
        LIST_SEP = '~';
        return;
      }
    }
  })();

  /* URL state */

  function parseListParam(params, key) {
    var raw = params.get(key);
    if (raw === null) { return null; }
    if (raw === '') { return []; }
    var sep = LIST_SEP;
    if (raw.indexOf('~') !== -1) { sep = '~'; }
    else if (raw.indexOf(',') !== -1) { sep = ','; }
    return raw.split(sep);
  }

  function readItemParam() {
    var params;
    try { params = new URLSearchParams(window.location.search || ''); }
    catch (e) { return null; }
    return params.get('item');
  }

  function readURL() {
    var params;
    try { params = new URLSearchParams(window.location.search || ''); }
    catch (e) { return; }

    var q = params.get('q');
    if (q !== null) { state.q = q; }

    var rarityValues = parseListParam(params, 'rarity');
    if (rarityValues !== null) {
      state.rarity = [];
      var ri;
      for (ri = 0; ri < rarityValues.length; ri++) {
        if (hasOwn(RARITY_ORDER, rarityValues[ri]) && state.rarity.indexOf(rarityValues[ri]) === -1) {
          state.rarity.push(rarityValues[ri]);
        }
      }
    }

    var typeValues = parseListParam(params, 'type');
    if (typeValues !== null) {
      state.type = [];
      var ti;
      for (ti = 0; ti < ALL_TYPES.length; ti++) {
        if (typeValues.indexOf(ALL_TYPES[ti]) !== -1) { state.type.push(ALL_TYPES[ti]); }
      }
    }

    var sourceValues = parseListParam(params, 'source');
    if (sourceValues !== null) {
      state.source = [];
      var si;
      for (si = 0; si < ALL_SOURCES.length; si++) {
        if (sourceValues.indexOf(ALL_SOURCES[si]) !== -1) { state.source.push(ALL_SOURCES[si]); }
      }
    }

    var attune = params.get('attune');
    if (attune === 'Yes' || attune === 'No') { state.attune = attune; }

    var originValues = parseListParam(params, 'origin');
    if (originValues !== null) {
      state.origin = [];
      var oi;
      for (oi = 0; oi < ORIGINS.length; oi++) {
        if (originValues.indexOf(ORIGINS[oi].id) !== -1) { state.origin.push(ORIGINS[oi].id); }
      }
    }

    var minParam = params.get('min');
    if (minParam !== null) {
      var minVal = parseFloat(minParam);
      if (!isNaN(minVal)) {
        if (minVal < PRICE_MIN) { minVal = PRICE_MIN; }
        if (minVal > PRICE_MAX) { minVal = PRICE_MAX; }
        state.min = minVal;
      }
    }
    var maxParam = params.get('max');
    if (maxParam !== null) {
      var maxVal = parseFloat(maxParam);
      if (!isNaN(maxVal)) {
        if (maxVal < PRICE_MIN) { maxVal = PRICE_MIN; }
        if (maxVal > PRICE_MAX) { maxVal = PRICE_MAX; }
        state.max = maxVal;
      }
    }
    if (state.min > state.max) { state.max = state.min; }

    var sort = params.get('sort');
    if (sort === 'name' || sort === 'rarity' || sort === 'type' || sort === 'attunement' || sort === 'source' || sort === 'price') {
      state.sort = sort;
    }
    var dir = params.get('dir');
    if (dir === 'asc' || dir === 'desc') { state.dir = dir; }

    var pageParam = params.get('page');
    if (pageParam !== null) {
      var pageVal = parseInt(pageParam, 10);
      if (!isNaN(pageVal) && pageVal >= 1) { state.page = pageVal; }
      else { state.page = 1; }
    }
  }

  function buildParams(pageOverride, includeItem) {
    var params = new URLSearchParams();
    var effectivePage = (typeof pageOverride === 'number' && !isNaN(pageOverride)) ? pageOverride : state.page;
    if (state.q) { params.set('q', state.q); }
    if (state.rarity.length) { params.set('rarity', state.rarity.join(LIST_SEP)); }
    if (state.type.length < ALL_TYPES.length) { params.set('type', state.type.join(LIST_SEP)); }
    if (state.source.length < ALL_SOURCES.length) { params.set('source', state.source.join(LIST_SEP)); }
    if (state.attune) { params.set('attune', state.attune); }
    if (state.origin.length < ORIGINS.length) { params.set('origin', state.origin.join(',')); }
    if (state.min !== PRICE_MIN) { params.set('min', String(state.min)); }
    if (state.max !== PRICE_MAX) { params.set('max', String(state.max)); }
    if (state.sort !== 'name') { params.set('sort', state.sort); }
    if (state.dir !== 'asc') { params.set('dir', state.dir); }
    if (effectivePage > 1) { params.set('page', String(effectivePage)); }
    if (includeItem && currentItemId) { params.set('item', String(currentItemId)); }
    return params;
  }

  function writeURL() {
    try {
      var qs = buildParams(state.page, true).toString();
      window.history.replaceState(null, '', qs ? '?' + qs : window.location.pathname);
    } catch (e) { }
  }

  function buildHrefForPage(n) {
    var params = buildParams(n, false);
    params.set('page', String(n));
    return '?' + params.toString();
  }

  function buildShareURL(id) {
    var params = buildParams(state.page, false);
    params.set('item', String(id));
    var qs = params.toString();
    var base = '';
    if (window.location.origin && window.location.origin !== 'null') { base = window.location.origin; }
    return base + window.location.pathname + (qs ? '?' + qs : '');
  }

  /* Filtering, units, sorting */

  function isSearching() {
    return state.q.trim() !== '';
  }

  function matchesFacets(item, skipField) {
    var trimmed = state.q.trim().toLowerCase();
    if (trimmed) {
      var tokens = trimmed.split(/\s+/);
      var hay = item._hay || '';
      var ti;
      for (ti = 0; ti < tokens.length; ti++) {
        if (hay.indexOf(tokens[ti]) === -1) { return false; }
      }
    }
    if (skipField !== 'rarity' && state.rarity.length) {
      if (state.rarity.indexOf(item.rarity) === -1) { return false; }
    }
    if (skipField !== 'attune' && state.attune) {
      if (item.attunement !== state.attune) { return false; }
    }
    if (skipField !== 'origin' && state.origin.length < ORIGINS.length) {
      if (state.origin.indexOf(item.origin) === -1) { return false; }
    }
    if (skipField !== 'type' && state.type.length < ALL_TYPES.length) {
      if (state.type.indexOf(item.type) === -1) { return false; }
    }
    if (skipField !== 'source' && state.source.length < ALL_SOURCES.length) {
      if (state.source.indexOf(item.source) === -1) { return false; }
    }
    if (skipField !== 'price') {
      if (item.price < state.min || item.price > state.max) { return false; }
    }
    return true;
  }

  function uniformValue(members, key) {
    var first = members[0][key];
    var idx;
    for (idx = 1; idx < members.length; idx++) {
      if (members[idx][key] !== first) { return null; }
    }
    return first;
  }

  function smallestValue(members, key) {
    var best = members[0][key];
    var idx;
    for (idx = 1; idx < members.length; idx++) {
      if (cmpStr(members[idx][key], best) < 0) { best = members[idx][key]; }
    }
    return best;
  }

  function finalizeUnit(unit) {
    var members = unit.members;
    var idx;
    unit.minPrice = members[0].price;
    unit.maxPrice = members[0].price;
    unit.rarityMin = rarityRank(members[0].rarity);
    unit.rarityMax = unit.rarityMin;
    for (idx = 1; idx < members.length; idx++) {
      if (members[idx].price < unit.minPrice) { unit.minPrice = members[idx].price; }
      if (members[idx].price > unit.maxPrice) { unit.maxPrice = members[idx].price; }
      var rank = rarityRank(members[idx].rarity);
      if (rank < unit.rarityMin) { unit.rarityMin = rank; }
      if (rank > unit.rarityMax) { unit.rarityMax = rank; }
    }
    unit.uniformRarity = uniformValue(members, 'rarity');
    unit.uniformType = uniformValue(members, 'type');
    unit.uniformAttunement = uniformValue(members, 'attunement');
    unit.uniformSource = uniformValue(members, 'source');
    unit.typeKey = smallestValue(members, 'type');
    unit.sourceKey = smallestValue(members, 'source');
    unit.attuneKey = smallestValue(members, 'attunement');
    var seenTypes = {};
    var seenSources = {};
    unit.attuneAllYes = true;
    for (idx = 0; idx < members.length; idx++) {
      seenTypes[members[idx].type] = true;
      seenSources[members[idx].source] = true;
      if (members[idx].attunement !== 'Yes') { unit.attuneAllYes = false; }
    }
    unit.typeCount = Object.keys(seenTypes).length;
    unit.sourceCount = Object.keys(seenSources).length;
    return unit;
  }

  function buildUnits(matched) {
    var units = [];
    var idx;
    if (isSearching()) {
      for (idx = 0; idx < matched.length; idx++) {
        units.push(finalizeUnit({
          kind: 'item',
          id: matched[idx].id,
          label: matched[idx].name,
          members: [matched[idx]],
          familyId: matched[idx].familyId || null,
          totalMembers: 1
        }));
      }
      return units;
    }
    var byKey = {};
    for (idx = 0; idx < matched.length; idx++) {
      var item = matched[idx];
      var key = item.familyId || ('i:' + item.id);
      var unit = byKey[key];
      if (!unit) {
        var isFamily = !!item.familyId;
        unit = {
          kind: isFamily ? (item.familyKind || 'generic') : 'item',
          id: isFamily ? item.familyId : item.id,
          label: isFamily ? (item.familyLabel || item.name) : item.name,
          members: [],
          familyId: item.familyId || null,
          totalMembers: isFamily ? (familyTotals[item.familyId] || 1) : 1
        };
        byKey[key] = unit;
        units.push(unit);
      }
      unit.members.push(item);
    }
    for (idx = 0; idx < units.length; idx++) { finalizeUnit(units[idx]); }
    return units;
  }

  function sortUnits(units) {
    var dirFactor = (state.dir === 'desc') ? -1 : 1;
    units.sort(function (a, b) {
      var primary = 0;
      if (state.sort === 'name') {
        primary = cmpStr(a.label, b.label);
      } else if (state.sort === 'price') {
        var av = (state.dir === 'asc') ? a.minPrice : a.maxPrice;
        var bv = (state.dir === 'asc') ? b.minPrice : b.maxPrice;
        primary = (av < bv) ? -1 : ((av > bv) ? 1 : 0);
      } else if (state.sort === 'rarity') {
        var ar = (state.dir === 'asc') ? a.rarityMin : a.rarityMax;
        var br = (state.dir === 'asc') ? b.rarityMin : b.rarityMax;
        primary = (ar < br) ? -1 : ((ar > br) ? 1 : 0);
      } else if (state.sort === 'attunement') {
        primary = cmpStr(a.attuneKey, b.attuneKey);
      } else if (state.sort === 'type') {
        primary = cmpStr(a.typeKey, b.typeKey);
      } else if (state.sort === 'source') {
        primary = cmpStr(a.sourceKey, b.sourceKey);
      }
      if (primary !== 0) { return primary * dirFactor; }
      var byLabel = cmpStr(a.label, b.label);
      if (byLabel !== 0) { return byLabel; }
      return cmpStr(a.id, b.id);
    });
    return units;
  }

  /* Row and plate markup */

  function pipsInner(rarity) {
    var count = hasOwn(PIPS, rarity) ? PIPS[rarity] : 0;
    if (!count) { return ''; }
    var html = '';
    var idx;
    for (idx = 0; idx < count; idx++) { html += '<i class="pip"></i>'; }
    return html;
  }

  function pipsHtml(rarity) {
    var count = hasOwn(PIPS, rarity) ? PIPS[rarity] : 0;
    if (!count) { return ''; }
    return '<span class="pips" aria-hidden="true">' + pipsInner(rarity) + '</span>';
  }

  function rarityTag(rarity) {
    return '<span class="rarity-tag rarity--' + esc(raritySlug(rarity)) + '">' + pipsHtml(rarity) + esc(rarity) + '</span>';
  }

  function itemRowHtml(item, variant, familyIdx, open) {
    var extra = '';
    if (variant) {
      extra += ' data-family-idx="' + esc(familyIdx) + '"';
      if (!open) { extra += ' hidden'; }
    }
    return '<tr class="row item-row' + (variant ? ' variant-row' : '') + '" data-id="' + esc(item.id) + '"' + extra + '>'
      + '<td class="col-name"><button type="button" class="row-open" data-open="' + esc(item.id) + '">' + esc(item.name) + '</button></td>'
      + '<td class="col-rarity">' + rarityTag(item.rarity) + '</td>'
      + '<td class="col-type" title="' + esc(item.type) + '"><span class="cell-clamp">' + esc(item.type) + '</span></td>'
      + '<td class="col-attune">' + esc(item.attunement) + '</td>'
      + '<td class="col-source" title="' + esc(item.source) + '"><span class="cell-clamp">' + esc(item.source) + '</span></td>'
      + '<td class="col-price"><span class="price">' + esc(item.priceFormatted) + '</span><span class="price-origin">' + esc(ORIGIN_LABEL[item.origin] || '') + '</span></td>'
      + '</tr>';
  }

  function minPriceMember(unit) {
    var best = unit.members[0];
    var idx;
    for (idx = 1; idx < unit.members.length; idx++) {
      var m = unit.members[idx];
      if (m.price < best.price || (m.price === best.price && cmpStr(m.name, best.name) < 0)) { best = m; }
    }
    return best;
  }

  function maxPriceMember(unit) {
    var best = unit.members[0];
    var idx;
    for (idx = 1; idx < unit.members.length; idx++) {
      var m = unit.members[idx];
      if (m.price > best.price || (m.price === best.price && cmpStr(m.name, best.name) < 0)) { best = m; }
    }
    return best;
  }

  function formattedOf(member) {
    if (member.priceFormatted) { return String(member.priceFormatted); }
    return fmtPrice(member.price);
  }

  function rangeLabel(minItem, maxItem) {
    var minFmt = formattedOf(minItem);
    var maxFmt = formattedOf(maxItem);
    if (minItem.id === maxItem.id || minFmt === maxFmt) { return minFmt; }
    var minMatch = /( (?:cp|gp))$/.exec(minFmt);
    var maxMatch = /( (?:cp|gp))$/.exec(maxFmt);
    if (minMatch && maxMatch && minMatch[1] === maxMatch[1]) {
      var minNum = minFmt.slice(0, minFmt.length - minMatch[1].length);
      var maxNum = maxFmt.slice(0, maxFmt.length - maxMatch[1].length);
      return minNum + '–' + maxNum + minMatch[1];
    }
    return minFmt + ' – ' + maxFmt;
  }

  function priceRangeText(unit) {
    return rangeLabel(minPriceMember(unit), maxPriceMember(unit));
  }

  function familyOriginCaption(unit, range) {
    if (range.indexOf('–') !== -1) { return 'range'; }
    var origin = unit.members[0].origin;
    var mi;
    for (mi = 1; mi < unit.members.length; mi++) {
      if (unit.members[mi].origin !== origin) { return 'range'; }
    }
    return ORIGIN_LABEL[origin] || 'range';
  }

  function countLabelFor(unit) {
    if (unit.members.length < unit.totalMembers) {
      return unit.members.length + ' of ' + unit.totalMembers + ' variants';
    }
    if (unit.kind === 'name') { return unit.totalMembers + ' versions'; }
    return unit.totalMembers + ' variants';
  }

  function metaTextFor(item) {
    return item.type + (item.attunement === 'Yes' ? ' · Requires attunement' : '') + ' · ' + item.source;
  }

  function itemPlateHtml(item, familyIdx) {
    var isVariant = (familyIdx !== null && familyIdx !== undefined);
    var btnClass = isVariant ? 'plate plate--variant' : 'plate';
    var idxAttr = isVariant ? ' data-family-idx="' + esc(familyIdx) + '"' : '';
    return '<li class="plate-li"><button type="button" class="' + btnClass + '" data-open="' + esc(item.id) + '" data-id="' + esc(item.id) + '"' + idxAttr + '>'
      + '<span class="plate-main"><span class="plate-name">' + esc(item.name) + '</span>'
      + '<span class="plate-meta">' + rarityTag(item.rarity) + '<span class="plate-meta-type">' + esc(item.type) + '</span></span>'
      + '<span class="plate-meta plate-meta--sub"><span class="plate-meta-text">' + esc(item.source) + (item.attunement === 'Yes' ? ' · Requires attunement' : '') + '</span></span>'
      + '</span>'
      + '<span class="plate-side"><span class="plate-price">' + esc(item.priceFormatted) + '</span><span class="plate-origin">' + esc(ORIGIN_LABEL[item.origin] || '') + '</span></span>'
      + '</button></li>';
  }

  function familyTbodyHtml(unit, idx, open) {
    var countLabel = countLabelFor(unit);
    var range = rangeLabel(minPriceMember(unit), maxPriceMember(unit));
    var rarityCell = unit.uniformRarity ? rarityTag(unit.uniformRarity) : '<span class="muted">Mixed</span>';
    var typeCell = unit.uniformType ? unit.uniformType : (unit.typeCount + ' types');
    var attuneCell = unit.uniformAttunement ? unit.uniformAttunement : 'Varies';
    var sourceCell = unit.uniformSource ? unit.uniformSource : (unit.sourceCount + ' sources');
    var html = '<tbody class="family" id="ft-' + esc(idx) + '" data-family-idx="' + esc(idx) + '">'
      + '<tr class="row group-row">'
      + '<td class="col-name"><button type="button" class="group-toggle" data-toggle-family="' + esc(unit.familyId) + '" data-family-idx="' + esc(idx) + '" aria-expanded="' + (open ? 'true' : 'false') + '">'
      + CARET_ICON + '<span class="group-label">' + esc(unit.label) + '</span><span class="variant-count">' + esc(countLabel) + '</span></button></td>'
      + '<td class="col-rarity">' + rarityCell + '</td>'
      + '<td class="col-type" title="' + esc(typeCell) + '"><span class="cell-clamp">' + esc(typeCell) + '</span></td>'
      + '<td class="col-attune">' + esc(attuneCell) + '</td>'
      + '<td class="col-source" title="' + esc(sourceCell) + '"><span class="cell-clamp">' + esc(sourceCell) + '</span></td>'
      + '<td class="col-price"><span class="price">' + esc(range) + '</span><span class="price-origin">' + esc(familyOriginCaption(unit, range)) + '</span></td>'
      + '</tr>';
    var mi;
    for (mi = 0; mi < unit.members.length; mi++) {
      html += itemRowHtml(unit.members[mi], true, idx, open);
    }
    html += '</tbody>';
    return html;
  }

  function familyPlateHtml(unit, idx, open) {
    var countLabel = countLabelFor(unit);
    var range = rangeLabel(minPriceMember(unit), maxPriceMember(unit));
    var rarityHtml = unit.uniformRarity ? rarityTag(unit.uniformRarity) : '<span class="muted">Mixed</span>';
    var typeSummary = unit.uniformType ? unit.uniformType : (unit.typeCount + ' types');
    var variantHtml = '';
    var mi;
    for (mi = 0; mi < unit.members.length; mi++) {
      variantHtml += itemPlateHtml(unit.members[mi], idx);
    }
    return '<li class="plate-li plate-li--group">'
      + '<button type="button" class="plate plate--group" data-toggle-family="' + esc(unit.familyId) + '" data-family-idx="' + esc(idx) + '" aria-expanded="' + (open ? 'true' : 'false') + '">'
      + '<span class="plate-main"><span class="plate-name">' + CARET_ICON + '<span>' + esc(unit.label) + '</span></span>'
      + '<span class="plate-meta">' + rarityHtml + '<span class="plate-meta-text">' + esc(countLabel) + ' · ' + esc(typeSummary) + (unit.attuneAllYes ? ' · Requires attunement' : '') + '</span></span></span>'
      + '<span class="plate-side"><span class="plate-price">' + esc(range) + '</span><span class="plate-origin">' + esc(familyOriginCaption(unit, range)) + '</span></span>'
      + '</button>'
      + '<ul class="plates plates--variants" id="pt-' + esc(idx) + '"' + (open ? '' : ' hidden') + '>' + variantHtml + '</ul>'
      + '</li>';
  }

  /* Pagination */

  function paginationSlots(page, total) {
    var slots = [];
    var p;
    if (total <= 7) {
      for (p = 1; p <= total; p++) { slots.push(p); }
      return slots;
    }
    if (page <= 4) { return [1, 2, 3, 4, 5, 'gap', total]; }
    if (page >= total - 3) { return [1, 'gap', total - 4, total - 3, total - 2, total - 1, total]; }
    return [1, 'gap', page - 1, page, page + 1, 'gap', total];
  }

  function renderPagination(totalPages) {
    if (els.pagination === null || els.pagination === undefined) { return; }
    if (totalPages <= 1) {
      els.pagination.hidden = true;
      els.pagination.innerHTML = '';
      return;
    }
    els.pagination.hidden = false;
    var page = state.page;
    var total = totalPages;
    var slots = paginationSlots(page, total);
    var wide = '<div class="pagination-wide">';
    if (page > 1) {
      wide += '<a class="page-link page-step" href="' + esc(buildHrefForPage(page - 1)) + '" data-page="' + (page - 1) + '" rel="prev" aria-label="Previous page">' + ARROW_LEFT_ICON + '</a>';
    }
    var si;
    for (si = 0; si < slots.length; si++) {
      var slot = slots[si];
      if (slot === 'gap') {
        wide += '<span class="page-gap" aria-hidden="true">…</span>';
      } else if (slot === page) {
        wide += '<span class="page-current" aria-current="page">' + slot + '</span>';
      } else {
        wide += '<a class="page-link" href="' + esc(buildHrefForPage(slot)) + '" data-page="' + slot + '">' + slot + '</a>';
      }
    }
    if (page < total) {
      wide += '<a class="page-link page-step" href="' + esc(buildHrefForPage(page + 1)) + '" data-page="' + (page + 1) + '" rel="next" aria-label="Next page">' + ARROW_RIGHT_ICON + '</a>';
    }
    wide += '</div>';

    var compact = '<div class="pagination-compact">';
    if (page > 1) {
      compact += '<a class="page-link page-step" href="' + esc(buildHrefForPage(page - 1)) + '" data-page="' + (page - 1) + '" rel="prev">' + ARROW_LEFT_ICON + '<span>Previous</span></a>';
    }
    compact += '<span class="page-status">Page ' + page + ' of ' + total + '</span>';
    if (page < total) {
      compact += '<a class="page-link page-step" href="' + esc(buildHrefForPage(page + 1)) + '" data-page="' + (page + 1) + '" rel="next">' + ARROW_RIGHT_ICON + '<span>Next</span></a>';
    }
    compact += '</div>';
    els.pagination.innerHTML = wide + compact;
  }

  /* Elements */

  var els = {};

  function cacheElements() {
    els.loading = document.getElementById('state-loading');
    els.ledgerContent = document.getElementById('ledger-content');
    els.stateEmpty = document.getElementById('state-empty');
    els.stateError = document.getElementById('state-error');
    els.pagination = document.getElementById('pagination');
    els.results = document.getElementById('results');
    els.resultsCount = document.getElementById('results-count');
    els.tbody = document.getElementById('ledger-tbody');
    els.plates = document.getElementById('ledger-plates');
    els.ledger = document.getElementById('ledger');
    els.thead = document.querySelector('.ledger-table thead');
    els.search = document.getElementById('search');
    els.searchForm = document.getElementById('search-form');
    els.searchClear = document.getElementById('search-clear');
    els.sortSelect = document.getElementById('sort-select');
    els.undoBtn = document.getElementById('undo-btn');
    els.resetBtn = document.getElementById('reset-btn');
    els.facets = document.getElementById('facets');
    els.filtersRail = document.getElementById('filters-rail');
    els.filtersDialog = document.getElementById('filters-dialog');
    els.filtersDialogBody = document.getElementById('filters-dialog-body');
    els.filtersOpen = document.getElementById('filters-open');
    els.filtersCount = document.getElementById('filters-count');
    els.filtersApply = document.getElementById('filters-apply');
    els.filtersReset = document.getElementById('filters-reset');
    els.activeFilters = document.getElementById('active-filters');
    els.emptyReset = document.getElementById('empty-reset');
    els.emptyTitle = document.getElementById('empty-title');
    els.emptyBody = document.getElementById('empty-body');
    els.emptyClearSearch = document.getElementById('empty-clear-search');
    els.emptyClearPrice = document.getElementById('empty-clear-price');
    els.retryBtn = document.getElementById('retry-btn');
    els.itemDialog = document.getElementById('item-dialog');
    els.toast = document.getElementById('toast');
    els.toastTitle = document.getElementById('toast-title');
    els.toastMessage = document.getElementById('toast-message');
    els.toastClose = document.getElementById('toast-close');
    els.announcer = document.getElementById('sr-announcer');
    els.navToggle = document.getElementById('nav-toggle');
    els.navToggleLabel = document.getElementById('nav-toggle-label');
    els.headerPanel = document.getElementById('header-panel');
  }

  /* Sort options */

  var SORT_OPTIONS = [
    ['name:asc', 'Name A–Z'],
    ['name:desc', 'Name Z–A'],
    ['price:asc', 'Price low–high'],
    ['price:desc', 'Price high–low'],
    ['rarity:asc', 'Rarity low–high'],
    ['rarity:desc', 'Rarity high–low'],
    ['type:asc', 'Type A–Z'],
    ['type:desc', 'Type Z–A'],
    ['source:asc', 'Source A–Z'],
    ['source:desc', 'Source Z–A'],
    ['attunement:asc', 'Attuned: No first'],
    ['attunement:desc', 'Attuned: Yes first']
  ];

  function rebuildSortOptions() {
    if (!els.sortSelect) { return; }
    els.sortSelect.innerHTML = '';
    var idx;
    for (idx = 0; idx < SORT_OPTIONS.length; idx++) {
      var opt = document.createElement('option');
      opt.value = SORT_OPTIONS[idx][0];
      opt.textContent = SORT_OPTIONS[idx][1];
      els.sortSelect.appendChild(opt);
    }
  }

  /* Facets */

  function rarityChipHtml(rarity) {
    return '<button type="button" class="chip rarity-chip" data-rarity="' + esc(rarity) + '" aria-pressed="false">' + pipsHtml(rarity) + esc(rarity) + '</button>';
  }

  function buildFacets() {
    if (!els.facets) { return; }
    var html = '';

    html += '<section class="facet"><h3 class="facet-title">Price range</h3>';
    html += '<p class="facet-readout" id="price-readout"></p>';
    html += '<div class="price-sliders"><div class="dual-track" aria-hidden="true"><div class="dual-fill" id="price-fill"></div></div>';
    html += '<input type="range" id="price-min-r" min="0" max="1000" step="1" value="0" aria-label="Minimum price">';
    html += '<input type="range" id="price-max-r" min="0" max="1000" step="1" value="1000" aria-label="Maximum price"></div>';
    html += '<div class="price-inputs"><input type="number" id="price-min-n" min="0" step="any" inputmode="decimal" aria-label="Minimum price in gp"><span class="price-to">to</span><input type="number" id="price-max-n" min="0" step="any" inputmode="decimal" aria-label="Maximum price in gp"></div>';
    html += '<div class="preset-row">';
    var pi;
    for (pi = 0; pi < PRESETS.length; pi++) {
      html += '<button type="button" class="chip preset-chip" data-preset="' + esc(PRESETS[pi].id) + '" aria-pressed="false">' + esc(PRESETS[pi].label) + '</button>';
    }
    html += '</div></section>';

    html += '<section class="facet"><h3 class="facet-title" id="rarity-facet-title">Rarity</h3>';
    html += '<div class="rarity-chips" role="group" aria-labelledby="rarity-facet-title">';
    var ri;
    for (ri = 0; ri < RARITIES_STANDARD.length; ri++) { html += rarityChipHtml(RARITIES_STANDARD[ri]); }
    html += '</div><p class="facet-sub">Other bands</p><div class="rarity-chips rarity-chips--other" role="group" aria-labelledby="rarity-facet-title">';
    for (ri = 0; ri < RARITIES_OTHER.length; ri++) { html += rarityChipHtml(RARITIES_OTHER[ri]); }
    html += '</div></section>';

    html += '<section class="facet"><h3 class="facet-title">Attunement</h3>';
    html += '<label class="check-row"><input type="radio" name="attune" data-attune="" checked><span>Any</span></label>';
    html += '<label class="check-row"><input type="radio" name="attune" data-attune="Yes"><span>Requires attunement</span></label>';
    html += '<label class="check-row"><input type="radio" name="attune" data-attune="No"><span>No attunement</span></label>';
    html += '</section>';

    html += '<section class="facet"><h3 class="facet-title">Price source</h3>';
    var oi;
    for (oi = 0; oi < ORIGINS.length; oi++) {
      html += '<label class="check-row"><input type="checkbox" data-origin="' + esc(ORIGINS[oi].id) + '" checked><span>' + esc(ORIGINS[oi].label) + '</span><span class="check-count" data-count-origin="' + esc(ORIGINS[oi].id) + '"></span></label>';
    }
    html += '</section>';

    html += '<section class="facet"><h3 class="facet-title">Item type</h3>';
    html += '<input class="facet-search" data-facet-search="type" placeholder="Filter types…" aria-label="Filter item types" type="search">';
    html += '<label class="check-row check-row--all"><input type="checkbox" data-select-all="type" checked><span>All item types</span><span class="check-count" data-selected-count="type"></span></label>';
    html += '<div class="facet-scroll" role="group" aria-label="Item types" tabindex="0">';
    var ti2;
    for (ti2 = 0; ti2 < ALL_TYPES.length; ti2++) {
      html += '<label class="check-row" data-option-label="' + esc(ALL_TYPES[ti2]) + '"><input type="checkbox" data-type="' + esc(ALL_TYPES[ti2]) + '" checked><span>' + esc(ALL_TYPES[ti2]) + '</span><span class="check-count" data-count-type="' + esc(ALL_TYPES[ti2]) + '"></span></label>';
    }
    html += '</div></section>';

    html += '<section class="facet"><h3 class="facet-title">Sourcebook</h3>';
    html += '<input class="facet-search" data-facet-search="source" placeholder="Filter sourcebooks…" aria-label="Sourcebooks" type="search">';
    html += '<label class="check-row check-row--all"><input type="checkbox" data-select-all="source" checked><span>All sourcebooks</span><span class="check-count" data-selected-count="source"></span></label>';
    html += '<div class="facet-scroll" role="group" aria-label="Sourcebooks" tabindex="0">';
    var si2;
    for (si2 = 0; si2 < ALL_SOURCES.length; si2++) {
      html += '<label class="check-row" data-option-label="' + esc(ALL_SOURCES[si2]) + '"><input type="checkbox" data-source="' + esc(ALL_SOURCES[si2]) + '" checked><span>' + esc(ALL_SOURCES[si2]) + '</span><span class="check-count" data-count-source="' + esc(ALL_SOURCES[si2]) + '"></span></label>';
    }
    html += '</div></section>';

    els.facets.innerHTML = html;
  }

  function updatePriceControls() {
    var minR = document.getElementById('price-min-r');
    var maxR = document.getElementById('price-max-r');
    var minN = document.getElementById('price-min-n');
    var maxN = document.getElementById('price-max-n');
    var fill = document.getElementById('price-fill');
    var readout = document.getElementById('price-readout');
    if (!minR || !maxR) { return; }
    minR.value = String(valToPos(state.min));
    maxR.value = String(valToPos(state.max));
    if (fill) {
      fill.style.left = (valToPos(state.min) / 10) + '%';
      fill.style.right = (100 - valToPos(state.max) / 10) + '%';
    }
    minR.style.zIndex = (document.activeElement === minR) ? '5' : '3';
    maxR.style.zIndex = '4';
    if (minN && document.activeElement !== minN) { minN.value = String(state.min); }
    if (maxN && document.activeElement !== maxN) { maxN.value = String(state.max); }
    if (readout) { readout.textContent = fmtPrice(state.min) + ' – ' + fmtPrice(state.max); }
  }

  function isOriginSubset() { return state.origin.length < ORIGINS.length; }
  function isTypeSubset() { return state.type.length < ALL_TYPES.length; }
  function isSourceSubset() { return state.source.length < ALL_SOURCES.length; }
  function isPriceChanged() { return state.min !== PRICE_MIN || state.max !== PRICE_MAX; }

  function hasActiveFilters() {
    return !!(state.q.trim() || state.rarity.length || state.attune || isOriginSubset() || isTypeSubset() || isSourceSubset() || isPriceChanged());
  }

  function facetFilterCount() {
    var n = 0;
    if (state.rarity.length) { n += state.rarity.length; }
    if (state.attune) { n += 1; }
    if (isOriginSubset()) { n += 1; }
    if (isTypeSubset()) { n += 1; }
    if (isSourceSubset()) { n += 1; }
    if (isPriceChanged()) { n += 1; }
    return n;
  }

  function addChip(chips, token, label, ariaLabel) {
    chips.push('<button type="button" class="chip chip--removable" data-remove="' + esc(token) + '" aria-label="' + esc(ariaLabel) + '">' + esc(label) + X_ICON + '</button>');
  }

  function renderActiveChips() {
    if (!els.activeFilters) { return; }
    var chips = [];
    var idx;
    if (state.q && state.q.trim()) {
      addChip(chips, 'q', 'Search: “' + state.q + '”', 'Remove search filter: ' + state.q);
    }
    for (idx = 0; idx < state.rarity.length; idx++) {
      addChip(chips, 'rarity:' + state.rarity[idx], state.rarity[idx], 'Remove filter: ' + state.rarity[idx]);
    }
    if (state.attune) {
      var attuneLabel = (state.attune === 'Yes') ? 'Requires attunement' : 'No attunement';
      addChip(chips, 'attune', attuneLabel, 'Remove filter: ' + attuneLabel);
    }
    if (isPriceChanged()) {
      var priceLabel = null;
      var pi;
      for (pi = 0; pi < PRESETS.length; pi++) {
        if (PRESETS[pi].min === state.min && PRESETS[pi].max === state.max) { priceLabel = PRESETS[pi].label; }
      }
      if (!priceLabel) { priceLabel = 'Price: ' + fmtPrice(state.min) + ' – ' + fmtPrice(state.max); }
      addChip(chips, 'price', priceLabel, 'Remove filter: ' + priceLabel);
    }
    if (isOriginSubset()) {
      var originLabel;
      if (state.origin.length === 1) { originLabel = ORIGIN_LABEL[state.origin[0]] || state.origin[0]; }
      else if (state.origin.length === 0) { originLabel = 'No price sources'; }
      else { originLabel = state.origin.length + ' price sources'; }
      addChip(chips, 'origin', originLabel, 'Remove filter: ' + originLabel);
    }
    if (isTypeSubset()) {
      var typeLabel;
      if (state.type.length === 1) { typeLabel = state.type[0]; }
      else if (state.type.length === 0) { typeLabel = 'No item types'; }
      else { typeLabel = state.type.length + ' item types'; }
      addChip(chips, 'type', typeLabel, 'Remove filter: ' + typeLabel);
    }
    if (isSourceSubset()) {
      var sourceLabel;
      if (state.source.length === 1) { sourceLabel = state.source[0]; }
      else if (state.source.length === 0) { sourceLabel = 'No sourcebooks'; }
      else { sourceLabel = state.source.length + ' sourcebooks'; }
      addChip(chips, 'source', sourceLabel, 'Remove filter: ' + sourceLabel);
    }
    els.activeFilters.innerHTML = chips.join('');
    els.activeFilters.hidden = chips.length === 0;
  }

  function writeFacetCounts() {
    if (!els.facets) { return; }
    var idx;
    var item;
    var originCounts = {};
    for (idx = 0; idx < ITEMS.length; idx++) {
      item = ITEMS[idx];
      if (matchesFacets(item, 'origin')) {
        originCounts[item.origin] = (originCounts[item.origin] || 0) + 1;
      }
    }
    var typeCounts = {};
    for (idx = 0; idx < ITEMS.length; idx++) {
      item = ITEMS[idx];
      if (matchesFacets(item, 'type')) {
        typeCounts[item.type] = (typeCounts[item.type] || 0) + 1;
      }
    }
    var sourceCounts = {};
    for (idx = 0; idx < ITEMS.length; idx++) {
      item = ITEMS[idx];
      if (matchesFacets(item, 'source')) {
        sourceCounts[item.source] = (sourceCounts[item.source] || 0) + 1;
      }
    }
    var originEls = els.facets.querySelectorAll('[data-count-origin]');
    var oi;
    for (oi = 0; oi < originEls.length; oi++) {
      var oid = originEls[oi].getAttribute('data-count-origin');
      originEls[oi].textContent = fmtNum(originCounts[oid] || 0);
    }
    var typeEls = els.facets.querySelectorAll('[data-count-type]');
    var ti;
    for (ti = 0; ti < typeEls.length; ti++) {
      var tval = typeEls[ti].getAttribute('data-count-type');
      typeEls[ti].textContent = fmtNum(typeCounts[tval] || 0);
    }
    var sourceEls = els.facets.querySelectorAll('[data-count-source]');
    var si;
    for (si = 0; si < sourceEls.length; si++) {
      var sval = sourceEls[si].getAttribute('data-count-source');
      sourceEls[si].textContent = fmtNum(sourceCounts[sval] || 0);
    }
  }

  function syncControls(matchedCount) {
    var idx;
    if (els.search) {
      if (document.activeElement !== els.search && els.search.value !== state.q) {
        els.search.value = state.q;
      }
      if (els.searchClear) { els.searchClear.hidden = !state.q; }
    }
    if (els.facets) {
      var rarityChips = els.facets.querySelectorAll('[data-rarity]');
      for (idx = 0; idx < rarityChips.length; idx++) {
        rarityChips[idx].setAttribute('aria-pressed', state.rarity.indexOf(rarityChips[idx].getAttribute('data-rarity')) !== -1 ? 'true' : 'false');
      }
      var attuneRadios = els.facets.querySelectorAll('[data-attune]');
      for (idx = 0; idx < attuneRadios.length; idx++) {
        attuneRadios[idx].checked = ((attuneRadios[idx].getAttribute('data-attune') || '') === state.attune);
      }
      var originBoxes = els.facets.querySelectorAll('[data-origin]');
      for (idx = 0; idx < originBoxes.length; idx++) {
        originBoxes[idx].checked = state.origin.indexOf(originBoxes[idx].getAttribute('data-origin')) !== -1;
      }
      var typeBoxes = els.facets.querySelectorAll('[data-type]');
      for (idx = 0; idx < typeBoxes.length; idx++) {
        typeBoxes[idx].checked = state.type.indexOf(typeBoxes[idx].getAttribute('data-type')) !== -1;
      }
      var sourceBoxes = els.facets.querySelectorAll('[data-source]');
      for (idx = 0; idx < sourceBoxes.length; idx++) {
        sourceBoxes[idx].checked = state.source.indexOf(sourceBoxes[idx].getAttribute('data-source')) !== -1;
      }
      var typeAll = els.facets.querySelector('[data-select-all="type"]');
      if (typeAll) {
        var tSel = state.type.length;
        typeAll.checked = (tSel === ALL_TYPES.length);
        typeAll.indeterminate = (tSel > 0 && tSel < ALL_TYPES.length);
        var tSelCount = els.facets.querySelector('[data-selected-count="type"]');
        if (tSelCount) { tSelCount.textContent = tSel + ' / ' + ALL_TYPES.length; }
      }
      var sourceAll = els.facets.querySelector('[data-select-all="source"]');
      if (sourceAll) {
        var sSel = state.source.length;
        sourceAll.checked = (sSel === ALL_SOURCES.length);
        sourceAll.indeterminate = (sSel > 0 && sSel < ALL_SOURCES.length);
        var sSelCount = els.facets.querySelector('[data-selected-count="source"]');
        if (sSelCount) { sSelCount.textContent = sSel + ' / ' + ALL_SOURCES.length; }
      }
      var presetBtns = els.facets.querySelectorAll('[data-preset]');
      for (idx = 0; idx < presetBtns.length; idx++) {
        var pid = presetBtns[idx].getAttribute('data-preset');
        var pressed = false;
        var pj;
        for (pj = 0; pj < PRESETS.length; pj++) {
          if (PRESETS[pj].id === pid && PRESETS[pj].min === state.min && PRESETS[pj].max === state.max) { pressed = true; }
        }
        presetBtns[idx].setAttribute('aria-pressed', pressed ? 'true' : 'false');
      }
    }
    updatePriceControls();
    if (els.sortSelect) { els.sortSelect.value = state.sort + ':' + state.dir; }
    if (els.resetBtn) { els.resetBtn.hidden = false; els.resetBtn.disabled = !hasActiveFilters(); }
    if (els.undoBtn) { els.undoBtn.hidden = !preResetState; }
    if (els.filtersCount) {
      var fc = facetFilterCount();
      els.filtersCount.textContent = String(fc);
      els.filtersCount.hidden = fc === 0;
    }
    if (els.filtersApply) {
      els.filtersApply.textContent = 'Show ' + fmtNum(matchedCount) + ' items';
    }
    renderActiveChips();
    writeFacetCounts();
  }

  /* Render */

  function updateEmptyState() {
    var q = state.q.trim();
    var title = 'No items match these filters';
    var body = 'Try a wider price range, or clear one of the filters.';
    if (q) {
      var qDisp = q.length > 40 ? q.slice(0, 37) + '…' : q;
      title = 'No items match “' + qDisp + '”';
      body = 'Try a different search, or clear the search to see all items.';
    } else if (state.type.length === 0) {
      body = 'No item types are selected. Select at least one type, or reset filters.';
    } else if (state.source.length === 0) {
      body = 'No sourcebooks are selected. Select at least one sourcebook, or reset filters.';
    } else if (state.origin.length === 0) {
      body = 'No price sources are selected. Select at least one price source, or reset filters.';
    } else if (state.rarity.length || state.attune) {
      body = 'Try widening the filters, or reset filters to see everything.';
    }
    if (els.emptyTitle) { els.emptyTitle.textContent = title; }
    if (els.emptyBody) { els.emptyBody.textContent = body; }
    if (els.emptyClearSearch) { els.emptyClearSearch.hidden = !q; }
    if (els.emptyReset) {
      els.emptyReset.hidden = false;
      els.emptyReset.className = 'btn btn--sm ' + (q ? 'btn--secondary' : 'btn--primary');
    }
    if (els.emptyClearPrice) { els.emptyClearPrice.hidden = !isPriceChanged(); }
  }

  function render() {
    var matched = [];
    var idx;
    for (idx = 0; idx < ITEMS.length; idx++) {
      if (matchesFacets(ITEMS[idx], null)) { matched.push(ITEMS[idx]); }
    }
    var units = sortUnits(buildUnits(matched));
    var totalUnits = units.length;
    var totalPages = Math.max(1, Math.ceil(totalUnits / PAGE_SIZE));
    lastTotalPages = totalPages;
    if (state.page > totalPages) { state.page = totalPages; }
    if (state.page < 1) { state.page = 1; }
    var startIdx = (state.page - 1) * PAGE_SIZE;
    var slice = units.slice(startIdx, startIdx + PAGE_SIZE);

    if (els.loading) { els.loading.hidden = true; }

    if (totalUnits === 0) {
      if (els.stateEmpty) { els.stateEmpty.hidden = false; }
      updateEmptyState();
      if (els.ledgerContent) { els.ledgerContent.hidden = true; }
      if (els.pagination) { els.pagination.hidden = true; els.pagination.innerHTML = ''; }
      if (els.tbody) { els.tbody.innerHTML = ''; }
      if (els.plates) { els.plates.innerHTML = ''; }
    } else {
      if (els.stateEmpty) { els.stateEmpty.hidden = true; }
      if (els.ledgerContent) { els.ledgerContent.hidden = false; }
      var tbodyHtml = '';
      var platesHtml = '';
      var ui;
      for (ui = 0; ui < slice.length; ui++) {
        var unit = slice[ui];
        if (unit.kind === 'item') {
          tbodyHtml += itemRowHtml(unit.members[0], false);
          platesHtml += itemPlateHtml(unit.members[0], null);
        } else {
          var open = !!expandedFamilies[unit.familyId];
          tbodyHtml += familyTbodyHtml(unit, ui, open);
          platesHtml += familyPlateHtml(unit, ui, open);
        }
      }
      if (els.tbody) { els.tbody.innerHTML = tbodyHtml; }
      if (els.plates) { els.plates.innerHTML = platesHtml; }
      renderPagination(totalPages);
    }

    if (els.resultsCount) {
      if (matched.length === 0) {
        els.resultsCount.textContent = 'Showing 0 of ' + fmtNum(ITEM_TOTAL) + ' items';
      } else if (isSearching()) {
        var searchStart = (state.page - 1) * PAGE_SIZE + 1;
        var searchEnd = Math.min(state.page * PAGE_SIZE, matched.length);
        els.resultsCount.textContent = 'Showing ' + fmtNum(searchStart) + '–' + fmtNum(searchEnd) + ' of ' + fmtNum(matched.length) + ' items';
      } else {
        var rowStart = startIdx + 1;
        var rowEnd = Math.min(startIdx + PAGE_SIZE, units.length);
        els.resultsCount.textContent = 'Showing ' + fmtNum(rowStart) + '–' + fmtNum(rowEnd) + ' of ' + fmtNum(totalUnits) + ' rows · ' + fmtNum(matched.length) + ' items';
      }
    }

    if (els.thead) {
      var ths = els.thead.querySelectorAll('th[data-col]');
      var thi;
      for (thi = 0; thi < ths.length; thi++) {
        if (ths[thi].getAttribute('data-col') === state.sort) {
          ths[thi].setAttribute('aria-sort', state.dir === 'asc' ? 'ascending' : 'descending');
        } else {
          ths[thi].removeAttribute('aria-sort');
        }
      }
    }

    syncControls(matched.length);
    writeURL();
  }

  /* Reset and undo */

  function snapshotState() {
    return {
      q: state.q,
      rarity: state.rarity.slice(),
      attune: state.attune,
      origin: state.origin.slice(),
      type: state.type.slice(),
      source: state.source.slice(),
      min: state.min,
      max: state.max,
      sort: state.sort,
      dir: state.dir,
      page: state.page
    };
  }

  function applySnapshot(snap) {
    state = defaultState();
    state.q = snap.q;
    state.rarity = snap.rarity.slice();
    state.attune = snap.attune;
    state.origin = snap.origin.slice();
    state.type = snap.type.slice();
    state.source = snap.source.slice();
    state.min = snap.min;
    state.max = snap.max;
    state.sort = snap.sort;
    state.dir = snap.dir;
    state.page = snap.page;
  }

  function invalidateUndo() {
    preResetState = null;
    if (els.undoBtn) { els.undoBtn.hidden = true; }
  }

  function resetFilters() {
    preResetState = snapshotState();
    state = defaultState();
    render();
  }

  function undoReset() {
    if (!preResetState) { return; }
    var snap = preResetState;
    preResetState = null;
    applySnapshot(snap);
    render();
  }

  /* Toast */

  var toastTimer = null;

  function hideToast() {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    if (els.toast) { els.toast.hidden = true; }
  }

  function showToast(kind, title, message, duration) {
    if (!els.toast) { return; }
    els.toast.setAttribute('data-kind', kind);
    if (els.toastTitle) { els.toastTitle.textContent = title; }
    if (els.toastMessage) {
      if (message) {
        els.toastMessage.textContent = message;
        els.toastMessage.hidden = false;
      } else {
        els.toastMessage.textContent = '';
        els.toastMessage.hidden = true;
      }
    }
    els.toast.hidden = false;
    announce(message ? (title + ' ' + message) : title);
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    if (duration) {
      toastTimer = setTimeout(hideToast, duration);
    }
  }

  /* Item dialog */

  function parseGpText(s) {
    if (!s) { return null; }
    var m = String(s).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
    return m ? parseFloat(m[0]) : null;
  }

  function bandHtml(item) {
    if (!item.priceLowFormatted || !item.priceHighFormatted) { return ''; }
    var low = parseGpText(item.priceLowFormatted);
    var high = parseGpText(item.priceHighFormatted);
    var price = (typeof item.price === 'number') ? item.price : null;
    var left = 50;
    if (low !== null && high !== null && price !== null && high > low) {
      left = ((price - low) / (high - low)) * 100;
      if (left < 2) { left = 2; }
      if (left > 98) { left = 98; }
    }
    var leftStr = (Math.round(left * 10) / 10) + '%';
    return '<div class="price-band" role="group" aria-label="Price band"><div class="band-track" aria-hidden="true"><span class="band-marker" style="left:' + leftStr + '"></span></div>'
      + '<div class="band-labels"><span>Low <b>' + esc(item.priceLowFormatted) + '</b></span><span>High <b>' + esc(item.priceHighFormatted) + '</b></span></div></div>';
  }

  function priceDetail(item) {
    var base = '';
    if (item.origin === 'official') {
      base = 'Official book price';
    } else if (item.origin === 'model') {
      base = 'Formula + ML estimate, no guide anchor';
    } else {
      var ps = item.priceSource || '';
      var match = /\(([^)]*)\)/.exec(ps);
      var inside = match ? match[1] : '';
      var names = [];
      if (inside) {
        var parts = inside.split(',');
        var pi;
        for (pi = 0; pi < parts.length; pi++) {
          var trimmed = parts[pi].replace(/^\s+|\s+$/g, '');
          if (trimmed) { names.push(trimmed); }
        }
      }
      if (ps.indexOf('Single source') === 0) {
        base = 'Priced from a single guide (' + names.join(', ') + ')';
      } else if (names.length === 1) {
        base = 'Averaged from ' + names[0];
      } else if (names.length > 1) {
        base = 'Averaged from ' + names.slice(0, names.length - 1).join(', ') + ', and ' + names[names.length - 1];
      } else {
        base = 'Averaged from published guides';
      }
    }
    if (item.confidence) { base += ' · ' + item.confidence + ' confidence'; }
    return base;
  }

  function showDialogElement(dialog) {
    if (!dialog || dialog.open) { return; }
    try {
      if (dialog.showModal) { dialog.showModal(); }
      else { dialog.setAttribute('open', ''); }
    } catch (e) {
      dialog.setAttribute('open', '');
    }
  }

  function closeDialogElement(dialog) {
    if (!dialog) { return; }
    try {
      if (dialog.close) { dialog.close(); }
      else { dialog.removeAttribute('open'); }
    } catch (e) {
      dialog.removeAttribute('open');
    }
  }

  function markOpenItem(id) {
    var nodes = document.querySelectorAll('[data-id]');
    var idx;
    for (idx = 0; idx < nodes.length; idx++) {
      if (nodes[idx].getAttribute('data-id') === String(id)) {
        nodes[idx].classList.add('is-open');
      }
    }
  }

  function clearOpenItemMarks() {
    var nodes = document.querySelectorAll('[data-id].is-open');
    var idx;
    for (idx = 0; idx < nodes.length; idx++) {
      nodes[idx].classList.remove('is-open');
    }
  }

  function openItemById(id, opts) {
    var item = itemById[id];
    if (!item || !els.itemDialog) { return; }
    opts = opts || {};
    var outlierHtml = '';
    if (item.outlier) {
      outlierHtml = '<div class="alert" role="note"><span class="alert-icon" aria-hidden="true">' + WARN_ICON + '</span><div><p class="alert-title">Price outlier</p><p class="alert-body">This price was flagged as an outlier during validation. Check it against the item text.</p></div></div>';
    }
    els.itemDialog.innerHTML =
      '<div class="item-sheet"><div class="item-head"><span class="item-eyebrow">' + rarityTag(item.rarity) + '</span>'
      + '<button type="button" class="icon-btn" data-close-item aria-label="Close dialog">' + X_ICON + '</button></div>'
      + '<h2 class="item-title" id="item-title" tabindex="-1">' + esc(item.name) + '</h2>'
      + '<p class="item-meta">' + esc(item.type) + ' · ' + esc(item.source) + '</p>'
      + '<div class="price-slab"><p class="eyebrow">Typical price</p><div class="price-row"><span class="price-big">' + esc(item.priceFormatted) + '</span><span class="origin-tag">' + esc(ORIGIN_LABEL[item.origin] || '') + '</span></div>'
      + bandHtml(item)
      + '<p class="price-detail">' + esc(priceDetail(item)) + '</p></div>'
      + '<dl class="facts">'
      + '<div><dt>Rarity</dt><dd>' + esc(item.rarity) + '</dd></div>'
      + '<div><dt>Type</dt><dd>' + esc(item.type) + '</dd></div>'
      + '<div><dt>Attunement</dt><dd>' + esc(item.attunement === 'Yes' ? 'Requires attunement' : 'No') + '</dd></div>'
      + '<div><dt>Source</dt><dd>' + esc(item.source) + '</dd></div>'
      + '<div><dt>Confidence</dt><dd>' + esc(item.confidence || '—') + '</dd></div>'
      + '<div><dt>Price source</dt><dd>' + esc(item.priceSource) + '</dd></div>'
      + '</dl>'
      + outlierHtml
      + '<p class="item-desc' + (item.desc ? '' : ' item-desc--empty') + '">' + esc(item.desc || 'No rules summary in this build. Open on 5e.tools for the full text.') + '</p>'
      + '<div class="item-actions"><a class="btn btn--primary btn--lg" href="' + esc(item.url) + '" target="_blank" rel="noopener">Open on 5e.tools</a>'
      + '<button class="btn btn--secondary btn--lg" type="button" id="copy-link" data-copy-id="' + esc(item.id) + '">Copy link</button></div></div>';
    itemOpenSeq++;
    currentItemId = item.id;
    showDialogElement(els.itemDialog);
    var title = els.itemDialog.querySelector('#item-title');
    if (title) {
      try { title.focus(); } catch (e) { }
    }
    markOpenItem(item.id);
    if (opts.push) {
      try { window.history.pushState({ item: item.id }, '', buildShareURL(item.id)); itemHistoryPushed = true; }
      catch (e) { itemHistoryPushed = false; }
    }
  }

  function applyDescriptions(map) {
    descriptionsLoaded = true;
    var idx;
    for (idx = 0; idx < ITEMS.length; idx++) {
      var item = ITEMS[idx];
      var d = (map && map[item.id]) ? String(map[item.id]) : '';
      item.desc = d;
      item._hay = [item.name, item.familyLabel || '', item.type, item.source, item.rarity, d].join(' ').toLowerCase();
    }
    window.__MISTYSTEP_DESC_LOADED__ = true;
    if (state.q && state.q.trim()) { render(); }
    else if (currentItemId && els.itemDialog && els.itemDialog.open) {
      var openItem = itemById[currentItemId];
      var descEl = els.itemDialog.querySelector('.item-desc');
      if (openItem && descEl) {
        descEl.textContent = openItem.desc || 'No rules summary in this build. Open on 5e.tools for the full text.';
        descEl.className = 'item-desc' + (openItem.desc ? '' : ' item-desc--empty');
      }
    }
  }

  function loadDescriptions() {
    var s = document.createElement('script');
    s.src = 'items-desc.js';
    s.async = true;
    s.onload = function () {
      try { applyDescriptions(window.MISTYSTEP_DESCS || {}); } catch (e) { descriptionsLoaded = true; }
    };
    s.onerror = function () { descriptionsLoaded = true; };
    document.body.appendChild(s);
  }

  function fallbackCopy(url) {
    var ta = document.createElement('textarea');
    ta.value = url;
    ta.setAttribute('readonly', '');
    ta.style.position = 'absolute';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    var ok = false;
    try {
      var prevFocus = document.activeElement;
      ta.select();
      ok = !!(document.execCommand && document.execCommand('copy'));
      if (prevFocus && prevFocus.focus) { prevFocus.focus(); }
    } catch (e) {
      ok = false;
    }
    try { document.body.removeChild(ta); } catch (e2) { }
    if (ok) {
      showToast('success', 'Link copied', '', 4000);
    } else {
      showToast('error', 'Copy failed', 'Copy the address from the browser bar instead.', 8000);
    }
  }

  function copyShareLink(id) {
    var url = buildShareURL(id);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast('success', 'Link copied', '', 4000);
      }, function () {
        fallbackCopy(url);
      });
    } else {
      fallbackCopy(url);
    }
  }

  /* Family toggle */

  function toggleFamily(btn) {
    var id = btn.getAttribute('data-toggle-family');
    var idx = btn.getAttribute('data-family-idx');
    if (expandedFamilies[id]) { delete expandedFamilies[id]; }
    else { expandedFamilies[id] = true; }
    var open = !!expandedFamilies[id];
    if (els.ledger) {
      var rows = els.ledger.querySelectorAll('tr[data-family-idx="' + idx + '"]');
      var ri;
      for (ri = 0; ri < rows.length; ri++) { rows[ri].hidden = !open; }
      var toggles = els.ledger.querySelectorAll('[data-toggle-family][data-family-idx="' + idx + '"]');
      var ti;
      for (ti = 0; ti < toggles.length; ti++) {
        toggles[ti].setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    }
    var panel = document.getElementById('pt-' + idx);
    if (panel) { panel.hidden = !open; }
  }

  /* Theme */

  function applyTheme(mode, persist) {
    if (mode !== 'light' && mode !== 'dark' && mode !== 'system') { mode = 'system'; }
    currentThemeMode = mode;
    if (persist) {
      try {
        if (mode === 'system') { window.localStorage.removeItem('ds-theme'); }
        else { window.localStorage.setItem('ds-theme', mode); }
      } catch (e) { }
    }
    var resolvedDark = (mode === 'dark') || (mode === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', resolvedDark);
    document.documentElement.dataset.themeMode = mode;
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) { meta.content = (mode === 'system') ? 'light dark' : mode; }
    var buttons = document.querySelectorAll('[data-theme-option]');
    var idx;
    for (idx = 0; idx < buttons.length; idx++) {
      buttons[idx].setAttribute('aria-pressed', buttons[idx].getAttribute('data-theme-option') === mode ? 'true' : 'false');
    }
  }

  function addMediaChangeListener(mql, handler) {
    if (!mql) { return; }
    if (mql.addEventListener) {
      try { mql.addEventListener('change', handler); return; } catch (e) { }
    }
    if (mql.addListener) {
      try { mql.addListener(handler); } catch (e2) { }
    }
  }

  function wireTheme() {
    var toggle = document.querySelector('.theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', function (event) {
        var btn = closestEl(event.target, '[data-theme-option]');
        if (btn) { applyTheme(btn.getAttribute('data-theme-option'), true); }
      });
    }
    if (window.matchMedia) {
      var darkMql = window.matchMedia('(prefers-color-scheme: dark)');
      addMediaChangeListener(darkMql, function () {
        if (currentThemeMode === 'system') { applyTheme('system', false); }
      });
    }
  }

  /* Navigation toggle */

  function navIsOpen() {
    return !!(els.headerPanel && els.headerPanel.classList.contains('is-open'));
  }

  function closeNav() {
    if (!els.headerPanel) { return; }
    els.headerPanel.classList.remove('is-open');
    if (els.navToggle) { els.navToggle.setAttribute('aria-expanded', 'false'); }
    if (els.navToggleLabel) { els.navToggleLabel.textContent = 'Menu'; }
  }

  function wireNav() {
    if (els.navToggle && els.headerPanel) {
      els.navToggle.addEventListener('click', function () {
        var open = els.headerPanel.classList.toggle('is-open');
        els.navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (els.navToggleLabel) { els.navToggleLabel.textContent = open ? 'Close' : 'Menu'; }
      });
      els.headerPanel.addEventListener('click', function (event) {
        var link = closestEl(event.target, 'a');
        if (link) { closeNav(); }
      });
      document.addEventListener('click', function (event) {
        if (!navIsOpen()) { return; }
        if (els.headerPanel.contains(event.target)) { return; }
        if (els.navToggle.contains(event.target)) { return; }
        closeNav();
      });
      if (window.matchMedia) {
        var wideMql = window.matchMedia('(min-width: 56rem)');
        addMediaChangeListener(wideMql, function (event) {
          var matches = (event && typeof event.matches === 'boolean') ? event.matches : wideMql.matches;
          if (matches) { closeNav(); }
        });
      }
    }
  }

  /* Events */

  var searchTimer = null;

  function setSort(col) {
    if (state.sort === col) {
      state.dir = (state.dir === 'asc') ? 'desc' : 'asc';
    } else {
      state.sort = col;
      state.dir = 'asc';
    }
    state.page = 1;
    render();
  }

  function wireRetry() {
    if (els.retryBtn) {
      els.retryBtn.addEventListener('click', function () {
        try { window.location.reload(); } catch (e) { }
      });
    }
  }

  function wireEvents() {
    var idx;

    if (els.search) {
      els.search.addEventListener('input', function () {
        if (searchTimer) { clearTimeout(searchTimer); }
        searchTimer = setTimeout(function () {
          searchTimer = null;
          state.q = els.search.value;
          state.page = 1;
          invalidateUndo();
          render();
        }, 150);
      });
    }
    if (els.searchForm) {
      els.searchForm.addEventListener('submit', function (event) { event.preventDefault(); });
    }
    if (els.searchClear) {
      els.searchClear.addEventListener('click', function () {
        state.q = '';
        if (els.search) { els.search.value = ''; }
        state.page = 1;
        invalidateUndo();
        render();
        if (els.search) { els.search.focus(); }
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && els.search && event.target === els.search) {
        if (els.search.value) {
          state.q = '';
          els.search.value = '';
          state.page = 1;
          invalidateUndo();
          render();
        } else {
          els.search.blur();
        }
        return;
      }
      if (event.key === 'Escape' && navIsOpen()) {
        closeNav();
        return;
      }
      if (event.key !== '/') { return; }
      if (event.ctrlKey || event.metaKey || event.altKey) { return; }
      var target = event.target;
      var tag = (target && target.tagName) ? String(target.tagName).toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') { return; }
      if (target && target.isContentEditable) { return; }
      if (target && target.closest && target.closest('[contenteditable]')) { return; }
      event.preventDefault();
      if (els.search) {
        els.search.focus();
        if (els.search.select) {
          try { els.search.select(); } catch (e) { }
        }
      }
    });

    if (els.thead) {
      els.thead.addEventListener('click', function (event) {
        var btn = closestEl(event.target, '[data-sort]');
        if (btn) { setSort(btn.getAttribute('data-sort')); }
      });
    }
    if (els.sortSelect) {
      els.sortSelect.addEventListener('change', function () {
        var parts = String(els.sortSelect.value || '').split(':');
        var col = parts[0];
        var dir = parts[1];
        if (col !== 'name' && col !== 'rarity' && col !== 'type' && col !== 'attunement' && col !== 'source' && col !== 'price') { col = 'name'; }
        state.sort = col;
        state.dir = (dir === 'desc') ? 'desc' : 'asc';
        state.page = 1;
        render();
      });
    }

    if (els.resetBtn) { els.resetBtn.addEventListener('click', resetFilters); }
    if (els.emptyReset) { els.emptyReset.addEventListener('click', resetFilters); }
    if (els.emptyClearSearch) {
      els.emptyClearSearch.addEventListener('click', function () {
        state.q = '';
        if (els.search) { els.search.value = ''; }
        state.page = 1;
        invalidateUndo();
        render();
        if (els.search) { try { els.search.focus(); } catch (e) { } }
      });
    }
    if (els.filtersReset) { els.filtersReset.addEventListener('click', resetFilters); }
    if (els.undoBtn) { els.undoBtn.addEventListener('click', undoReset); }
    if (els.emptyClearPrice) {
      els.emptyClearPrice.addEventListener('click', function () {
        state.min = PRICE_MIN;
        state.max = PRICE_MAX;
        state.page = 1;
        invalidateUndo();
        render();
      });
    }
    wireRetry();

    if (els.ledger) {
      els.ledger.addEventListener('click', function (event) {
        var toggleBtn = closestEl(event.target, '[data-toggle-family]');
        if (toggleBtn) {
          toggleFamily(toggleBtn);
          return;
        }
        var openBtn = closestEl(event.target, '[data-open]');
        if (openBtn) {
          openItemById(openBtn.getAttribute('data-open'), { push: true });
        }
      });
    }

    if (els.pagination) {
      els.pagination.addEventListener('click', function (event) {
        var anchor = closestEl(event.target, 'a[data-page]');
        if (!anchor) { return; }
        event.preventDefault();
        var page = parseInt(anchor.getAttribute('data-page'), 10);
        if (isNaN(page)) { return; }
        state.page = page;
        render();
        if (els.results) {
          try { els.results.focus({ preventScroll: true }); }
          catch (e) { els.results.focus(); }
          var reduced = false;
          try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e2) { }
          try { els.results.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' }); }
          catch (e3) {
            try { els.results.scrollIntoView(); } catch (e4) { }
          }
        }
        announce('Page ' + state.page + ' of ' + lastTotalPages);
      });
    }

    if (els.activeFilters) {
      els.activeFilters.addEventListener('click', function (event) {
        var btn = closestEl(event.target, '[data-remove]');
        if (!btn) { return; }
        var token = btn.getAttribute('data-remove') || '';
        if (token === 'q') {
          state.q = '';
          if (els.search) { els.search.value = ''; }
        } else if (token.indexOf('rarity:') === 0) {
          var rarityName = token.slice('rarity:'.length);
          var nextRarity = [];
          var ri;
          for (ri = 0; ri < state.rarity.length; ri++) {
            if (state.rarity[ri] !== rarityName) { nextRarity.push(state.rarity[ri]); }
          }
          state.rarity = nextRarity;
        } else if (token === 'attune') {
          state.attune = '';
        } else if (token === 'price') {
          state.min = PRICE_MIN;
          state.max = PRICE_MAX;
        } else if (token === 'origin') {
          state.origin = allOriginIds();
        } else if (token === 'type') {
          state.type = ALL_TYPES.slice();
        } else if (token === 'source') {
          state.source = ALL_SOURCES.slice();
        }
        state.page = 1;
        invalidateUndo();
        render();
      });
    }

    if (els.toastClose) {
      els.toastClose.addEventListener('click', hideToast);
    }

    if (els.facets) {
      els.facets.addEventListener('click', function (event) {
        var presetBtn = closestEl(event.target, '[data-preset]');
        if (presetBtn) {
          var pid = presetBtn.getAttribute('data-preset');
          var pj;
          for (pj = 0; pj < PRESETS.length; pj++) {
            if (PRESETS[pj].id === pid) {
              state.min = PRESETS[pj].min;
              state.max = PRESETS[pj].max;
            }
          }
          state.page = 1;
          invalidateUndo();
          render();
          return;
        }
        var rarityBtn = closestEl(event.target, '[data-rarity]');
        if (rarityBtn) {
          var rarityName = rarityBtn.getAttribute('data-rarity');
          var existing = state.rarity.indexOf(rarityName);
          if (existing !== -1) {
            state.rarity.splice(existing, 1);
          } else {
            state.rarity.push(rarityName);
          }
          state.page = 1;
          invalidateUndo();
          render();
        }
      });

      els.facets.addEventListener('change', function (event) {
        var target = event.target;
        if (!target) { return; }
        if (target.getAttribute && target.getAttribute('data-attune') !== null && target.type === 'radio') {
          state.attune = target.getAttribute('data-attune') || '';
          state.page = 1;
          invalidateUndo();
          render();
          return;
        }
        if (target.getAttribute && target.getAttribute('data-origin') !== null && target.type === 'checkbox') {
          var checkedOrigins = [];
          var boxes = els.facets.querySelectorAll('[data-origin]');
          var bi;
          for (bi = 0; bi < boxes.length; bi++) {
            if (boxes[bi].checked) { checkedOrigins.push(boxes[bi].getAttribute('data-origin')); }
          }
          state.origin = [];
          var oi;
          for (oi = 0; oi < ORIGINS.length; oi++) {
            if (checkedOrigins.indexOf(ORIGINS[oi].id) !== -1) { state.origin.push(ORIGINS[oi].id); }
          }
          state.page = 1;
          invalidateUndo();
          render();
          return;
        }
        if (target.getAttribute && target.getAttribute('data-select-all') !== null && target.type === 'checkbox') {
          var whichAll = target.getAttribute('data-select-all');
          if (whichAll === 'type') { state.type = target.checked ? ALL_TYPES.slice() : []; }
          else if (whichAll === 'source') { state.source = target.checked ? ALL_SOURCES.slice() : []; }
          state.page = 1;
          invalidateUndo();
          render();
          return;
        }
        if (target.getAttribute && target.getAttribute('data-type') !== null && target.type === 'checkbox') {
          var checkedTypes = {};
          var typeBoxes = els.facets.querySelectorAll('[data-type]');
          var ti;
          for (ti = 0; ti < typeBoxes.length; ti++) {
            if (typeBoxes[ti].checked) { checkedTypes[typeBoxes[ti].getAttribute('data-type')] = true; }
          }
          state.type = [];
          var tai;
          for (tai = 0; tai < ALL_TYPES.length; tai++) {
            if (checkedTypes[ALL_TYPES[tai]]) { state.type.push(ALL_TYPES[tai]); }
          }
          state.page = 1;
          invalidateUndo();
          render();
          return;
        }
        if (target.getAttribute && target.getAttribute('data-source') !== null && target.type === 'checkbox') {
          var checkedSources = {};
          var sourceBoxes = els.facets.querySelectorAll('[data-source]');
          var si;
          for (si = 0; si < sourceBoxes.length; si++) {
            if (sourceBoxes[si].checked) { checkedSources[sourceBoxes[si].getAttribute('data-source')] = true; }
          }
          state.source = [];
          var sai;
          for (sai = 0; sai < ALL_SOURCES.length; sai++) {
            if (checkedSources[ALL_SOURCES[sai]]) { state.source.push(ALL_SOURCES[sai]); }
          }
          state.page = 1;
          invalidateUndo();
          render();
          return;
        }
        var targetId = target.id || '';
        if (targetId === 'price-min-r' || targetId === 'price-max-r') {
          if (sliderRenderTimer) { clearTimeout(sliderRenderTimer); sliderRenderTimer = null; }
          render();
          announce('Price range ' + fmtPrice(state.min) + ' to ' + fmtPrice(state.max));
          return;
        }
        if (targetId === 'price-min-n' || targetId === 'price-max-n') {
          var parsed = parseFloat(target.value);
          if (isNaN(parsed)) { parsed = (targetId === 'price-min-n') ? state.min : state.max; }
          if (parsed < 0) { parsed = 0; }
          if (parsed > PRICE_MAX) { parsed = PRICE_MAX; }
          if (targetId === 'price-min-n') {
            state.min = Math.min(parsed, state.max);
          } else {
            state.max = Math.max(parsed, state.min);
          }
          state.page = 1;
          invalidateUndo();
          render();
        }
      });

      els.facets.addEventListener('input', function (event) {
        var target = event.target;
        if (!target) { return; }
        var targetId = target.id || '';
        if (targetId === 'price-min-r' || targetId === 'price-max-r') {
          var pos = parseInt(target.value, 10);
          if (isNaN(pos)) { return; }
          var val = posToVal(pos);
          if (targetId === 'price-min-r') {
            state.min = Math.min(val, state.max);
            target.value = String(valToPos(state.min));
          } else {
            state.max = Math.max(val, state.min);
            target.value = String(valToPos(state.max));
          }
          updatePriceControls();
          state.page = 1;
          invalidateUndo();
          renderActiveChips();
          if (sliderRenderTimer) { clearTimeout(sliderRenderTimer); }
          sliderRenderTimer = setTimeout(function () { sliderRenderTimer = null; render(); }, 90);
          return;
        }
        if (target.getAttribute && target.getAttribute('data-facet-search') !== null) {
          var facetEl = target;
          while (facetEl && !(facetEl.classList && facetEl.classList.contains('facet'))) {
            facetEl = facetEl.parentElement;
          }
          if (!facetEl) { return; }
          var needle = String(target.value || '').toLowerCase().replace(/^\s+|\s+$/g, '');
          var labels = facetEl.querySelectorAll('[data-option-label]');
          var li;
          for (li = 0; li < labels.length; li++) {
            var labelText = labels[li].getAttribute('data-option-label') || '';
            labels[li].hidden = !!(needle && labelText.toLowerCase().indexOf(needle) === -1);
          }
        }
      });
    }

    if (els.filtersOpen && els.filtersDialog) {
      els.filtersOpen.addEventListener('click', function () {
        if (els.filtersDialog.open) { return; }
        if (els.facets && els.filtersDialogBody) {
          els.filtersDialogBody.appendChild(els.facets);
        }
        showDialogElement(els.filtersDialog);
      });
    }
    if (els.filtersDialog) {
      var restoreFacets = function () {
        if (els.facets && els.filtersRail) {
          els.filtersRail.appendChild(els.facets);
        }
      };
      els.filtersDialog.addEventListener('close', restoreFacets);
      els.filtersDialog.addEventListener('click', function (event) {
        if (event.target === els.filtersDialog) {
          closeDialogElement(els.filtersDialog);
          restoreFacets();
          return;
        }
        var closeBtn = closestEl(event.target, '[data-close-filters]');
        if (closeBtn) {
          closeDialogElement(els.filtersDialog);
          restoreFacets();
          return;
        }
        var primaryBtn = closestEl(event.target, '#filters-apply');
        if (primaryBtn) {
          closeDialogElement(els.filtersDialog);
          restoreFacets();
        }
      });
    }

    if (els.itemDialog) {
      var handleItemDialogClosed = function (fromCloseEvent) {
        var seq = itemOpenSeq;
        if (fromCloseEvent) {
          if (pendingItemCloseSeq && handledItemCloseSeq === pendingItemCloseSeq) {
            pendingItemCloseSeq = 0;
            return;
          }
          if (pendingItemCloseSeq && pendingItemCloseSeq !== seq) {
            pendingItemCloseSeq = 0;
            return;
          }
        }
        if (handledItemCloseSeq === seq && !currentItemId) {
          if (fromCloseEvent) { pendingItemCloseSeq = 0; }
          return;
        }
        handledItemCloseSeq = seq;
        if (fromCloseEvent) { pendingItemCloseSeq = 0; }
        var closedItemId = currentItemId;
        if (currentItemId) {
          clearOpenItemMarks();
          currentItemId = null;
          if (!suppressUrlSync) {
            if (itemHistoryPushed) {
              itemHistoryPushed = false;
              try { window.history.back(); } catch (e) { writeURL(); }
              setTimeout(function () {
                if (itemOpenSeq === seq && closedItemId && new URLSearchParams(window.location.search).get('item') === String(closedItemId)) { writeURL(); }
              }, 300);
            } else {
              writeURL();
            }
          }
        }
        itemHistoryPushed = false;
        suppressUrlSync = false;
      };
      els.itemDialog.addEventListener('click', function (event) {
        if (event.target === els.itemDialog) {
          closeDialogElement(els.itemDialog);
          pendingItemCloseSeq = itemOpenSeq;
          handleItemDialogClosed(false);
          return;
        }
        var copyBtn = closestEl(event.target, '[data-copy-id]');
        if (copyBtn) {
          copyShareLink(copyBtn.getAttribute('data-copy-id'));
          return;
        }
        var closeBtn = closestEl(event.target, '[data-close-item]');
        if (closeBtn) {
          closeDialogElement(els.itemDialog);
          pendingItemCloseSeq = itemOpenSeq;
          handleItemDialogClosed(false);
        }
      });
      els.itemDialog.addEventListener('close', function () { handleItemDialogClosed(true); });
    }

    window.addEventListener('popstate', function () {
      itemHistoryPushed = false;
      var id = readItemParam();
      if (id && itemById[id]) {
        openItemById(id, { push: false });
      } else if (els.itemDialog && els.itemDialog.open) {
        suppressUrlSync = true;
        closeDialogElement(els.itemDialog);
      }
    });

    idx = 0;
  }

  /* Init */

  function init() {
    cacheElements();
    readURL();
    var initialMode = document.documentElement.dataset.themeMode || 'system';

    if (!ITEMS.length) {
      wireTheme();
      wireNav();
      wireRetry();
      if (window.console && window.console.warn) { window.console.warn('MISTYSTEP: item data missing — open index.html next to items-data.js or serve the folder over HTTP.'); }
      if (els.loading) { els.loading.hidden = true; }
      if (els.ledgerContent) { els.ledgerContent.hidden = true; }
      if (els.stateError) { els.stateError.hidden = false; }
      if (els.stateEmpty) { els.stateEmpty.hidden = true; }
      applyTheme(initialMode, false);
      return;
    }

    buildFacets();
    rebuildSortOptions();
    wireTheme();
    wireNav();
    wireEvents();
    var linkedId = readItemParam();
    render();
    if (els.loading) { els.loading.hidden = true; }
    applyTheme(initialMode, false);
    if (linkedId && itemById[linkedId]) {
      openItemById(linkedId, { push: false });
    }
    loadDescriptions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
