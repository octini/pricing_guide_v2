"""Generate the Counter & Ledger pricing-guide site.

Usage (from repo root):
    python scripts/11_generate_html.py

Reads:
    output/pricing_guide.csv, data/processed/items_validated.csv, items-sublist-data.json, 2026_07_12_item_list.json
Writes (repo root):
    index.html, items-data.js, items-desc.js

The site assets (app.js, site.css, tokens.css, fonts.css, fonts/) live at the repo root."""

import json
import re
import sys
from collections import Counter
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT
ITEMS_JSON = ROOT / 'items-sublist-data.json'

sys.path.insert(0, str(ROOT))

from src.source_names import translate_source

# Item type mapping: 5e.tools code -> common name
TYPE_NAMES = {
    # Standard types
    "M": "Melee Weapon",
    "R": "Ranged Weapon",
    "A": "Ammunition",
    "G": "Adventuring Gear",
    "P": "Potion",
    "S": "Shield",
    "W": "Wondrous Item",
    "OTH": "Other",

    # Armor types
    "MA": "Medium Armor",
    "LA": "Light Armor",
    "HA": "Heavy Armor",

    # Specific item types
    "SCF": "Spellcasting Focus",
    "AT": "Artisan's Tools",
    "INS": "Musical Instrument",
    "T": "Tool",
    "TG": "Trade Goods",
    "FD": "Food & Drink",
    "GS": "Gaming Set",
    "EXP": "Explosive",
    "MNT": "Mount or Vehicle (Land)",

    # Magic item categories
    "RG": "Ring",
    "WD": "Wand",
    "RD": "Rod",
    "SC": "Scroll",

    # Vehicles
    "SHP": "Ship/Vehicle (Water)",
    "VEH": "Vehicle (Land)",
    "AIR": "Vehicle (Air)",

    # Special
    "SPC": "Vehicle (Space)",  # From Astral Adventurer's Guide
    "Dele": "Delerium",  # From Monsters of Drakkenheim
    "EM": "Eldritch Machine",  # From Exploring Eberron
    "TAH": "Tack & Harness",

    # Treasure / currency codes (5e.tools "$" family)
    "$": "Currency",
    "$A": "Art Object",
    "$C": "Currency",
    "$G": "Gemstone",

    # Third-party / variant codes
    "AdvEq": "Adventuring Gear",
    "IDG": "Other",  # Drakkenheim substances; no player-facing category
    "Ingred": "Ingredient",
    "LTG": "Trade Goods",
    "MF": "Ranged Weapon",  # Firearms are ranged weapons
    "TB": "Trade Goods",
}

def translate_type(type_code):
    """Translate 5e.tools type code to common name.

    Type codes are pipe-separated as 'TYPE|SOURCE' (e.g., 'M|XPHB').
    The second part is a sourcebook identifier, not a type — we ignore it.
    The column also carries plain display names (no pipe); those pass through.
    Anything else buckets as Other so a raw system code never reaches the UI.
    """
    if pd.isna(type_code):
        return 'Wondrous Item'
    base_type = str(type_code).split('|')[0].strip()
    if base_type in TYPE_NAMES:
        return TYPE_NAMES[base_type]
    if base_type in _TYPE_DISPLAY:
        return base_type
    return 'Other'


_TYPE_DISPLAY = set(TYPE_NAMES.values())


def strip_5e_tags(text):
    """Remove 5e.tools {@tag ...} markup, keeping the display text."""
    # {@tag text|extra|extra} -> text
    # {@tag text} -> text
    return re.sub(r'\{@\w+\s+([^|}]+)[^}]*\}', r'\1', str(text))


def extract_description(entries, max_len=400):
    """Extract a short plain-text description from 5e.tools entries."""
    parts = []
    for entry in (entries or []):
        if isinstance(entry, str):
            parts.append(strip_5e_tags(entry))
        elif isinstance(entry, dict) and entry.get('type') == 'entries':
            # Recurse into nested entries
            for sub in entry.get('entries', []):
                if isinstance(sub, str):
                    parts.append(strip_5e_tags(sub))
        if len(' '.join(parts)) >= max_len:
            break
    desc = ' '.join(parts).strip()
    if len(desc) > max_len:
        desc = desc[:max_len].rsplit(' ', 1)[0] + '…'
    return desc


def build_5etools_url(name, source):
    """Build a 5e.tools item URL from name and source."""
    slug = name.lower().replace(' ', '%20')
    src = source.lower() if source else 'dmg'
    return f"https://5e.tools/items.html#{slug}_{src}"


def load_item_metadata():
    """Load descriptions and source info from the 5e.tools JSON."""
    if not ITEMS_JSON.exists():
        print(f"Warning: {ITEMS_JSON} not found, skipping descriptions/links")
        return {}

    data = json.loads(ITEMS_JSON.read_text(encoding='utf-8'))
    lookup = {}
    for item in data:
        name = item.get('name', '')
        source = item.get('source', '')
        desc = extract_description(item.get('entries', []))
        # Also check inherits.entries as fallback
        if not desc and item.get('inherits', {}).get('entries'):
            desc = extract_description(item['inherits']['entries'])
        lookup[name.lower()] = {
            'url': build_5etools_url(name, source),
            'description': desc,
        }
    return lookup


def extract_desc(entries, max_len=400):
    parts = []

    def walk(node):
        if isinstance(node, str):
            parts.append(strip_5e_tags(node))
        elif isinstance(node, list):
            for entry in node:
                walk(entry)
        elif isinstance(node, dict):
            if node.get('entries'):
                walk(node.get('entries'))
            if node.get('items'):
                walk(node.get('items'))
            entry_value = node.get('entry')
            if isinstance(entry_value, str):
                parts.append(strip_5e_tags(entry_value))

    walk(entries)
    desc = re.sub(r'\s+', ' ', ' '.join(parts)).strip()
    if len(desc) > max_len:
        desc = desc[:max_len].rsplit(' ', 1)[0] + '…'
    return desc


def load_raw_items():
    raw_path = ROOT / '2026_07_12_item_list.json'
    if not raw_path.exists():
        return []
    data = json.loads(raw_path.read_text(encoding='utf-8'))
    if isinstance(data, list):
        return data
    if isinstance(data, dict):
        items = data.get('items')
        return items if isinstance(items, list) else []
    return []


def _normalize_gp(value):
    if value is None:
        return None
    try:
        if pd.isna(value):
            return None
    except (TypeError, ValueError):
        pass
    text = str(value).strip()
    while text.endswith(' (*)'):
        text = text[:-4].strip()
    if not text:
        return None
    return text


def _slugify(text):
    slug = re.sub(r'[^a-z0-9]+', '-', str(text).lower()).strip('-')
    return slug or 'item'


INDEX_TEMPLATE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<script>
(function(){try{var m=localStorage.getItem('ds-theme');if(m!=='light'&&m!=='dark'){m='system'}var d=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var el=document.documentElement;el.classList.add('js');el.classList.toggle('dark',d);el.dataset.themeMode=m;var meta=document.querySelector('meta[name="color-scheme"]');if(meta){meta.content=m==='system'?'light dark':m}}catch(e){document.documentElement.classList.add('js')}})();
</script>
<title>Magic Item Pricing Guide — Mistystep</title>
<meta name="description" content="One fair price for {{ITEM_COUNT}} D&D 5e magic items — with the band it trades in and where the price came from.">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="fonts.css">
<link rel="stylesheet" href="site.css">
</head>
<body>
<a class="skip-link" href="#main-content">Skip to main content</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="#catalogue"><span class="brand-mark" aria-hidden="true"></span><span class="brand-name">Mistystep</span><span class="brand-sub">Pricing Guide</span></a>
    <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="header-panel"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg><span id="nav-toggle-label">Menu</span></button>
    <div class="header-panel" id="header-panel">
      <nav class="site-nav" aria-label="Primary"><ul><li><a href="#catalogue" aria-current="page">Catalogue</a></li><li><a href="#how-prices-work">How prices work</a></li></ul></nav>
      <div class="header-actions">
        <div class="theme-toggle" role="group" aria-label="Theme" data-theme-toggle>
          <button type="button" data-theme-option="system" aria-pressed="true">System</button>
          <button type="button" data-theme-option="light" aria-pressed="false">Light</button>
          <button type="button" data-theme-option="dark" aria-pressed="false">Dark</button>
        </div>
        <a class="btn btn--secondary btn--sm" href="output/pricing_guide.csv" download>Download CSV</a>
      </div>
    </div>
  </div>
</header>
<main id="main-content" tabindex="-1">
  <section class="opener container" id="catalogue">
    <p class="eyebrow">Mistystep shop guide · {{ITEM_COUNT}} items</p>
    <h1>Magic Item Pricing Guide</h1>
    <p class="lede">One fair price per item, the band it trades in, and where the number came from.</p>
    <dl class="stats">
      <div class="stat"><dt>Items</dt><dd>{{ITEM_COUNT}}</dd></div>
      <div class="stat"><dt>Sourcebooks</dt><dd>{{SOURCE_COUNT}}</dd></div>
      <div class="stat"><dt>Item types</dt><dd>{{TYPE_COUNT}}</dd></div>
      <div class="stat"><dt>Book prices</dt><dd>{{BOOK_COUNT}}</dd></div>
    </dl>
  </section>
  <div class="query-bar" id="query-bar">
    <div class="container query-inner">
      <form class="search-card" id="search-form" role="search">
        <svg class="icon search-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>
        <label class="sr-only" for="search">Search items</label>
        <input id="search" name="q" type="search" placeholder="Search by name, type, or rules…" autocomplete="off" spellcheck="false">
        <span class="search-hint" aria-hidden="true"><kbd>/</kbd></span>
        <button class="search-clear" id="search-clear" type="button" aria-label="Clear search" hidden><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg></button>
      </form>
      <button class="btn btn--secondary filters-open" id="filters-open" type="button" aria-haspopup="dialog" aria-controls="filters-dialog"><span>Filters</span><span class="count-badge" id="filters-count" hidden>0</span></button>
    </div>
  </div>
  <div class="workspace container">
    <aside class="filters-rail" id="filters-rail" aria-label="Filters" data-voice="quiet">
      <div class="filters-head"><h2>Filters</h2></div>
      <div id="facets"></div>
    </aside>
    <section class="results" id="results" data-voice="quiet" aria-label="Catalogue results" tabindex="-1">
      <div class="toolbar">
        <p class="results-count" id="results-count" role="status">Showing 1–50 of {{ITEM_COUNT}} items</p>
        <div class="toolbar-actions">
          <button class="btn btn--secondary btn--sm" id="undo-btn" type="button" hidden>Undo</button>
          <button class="btn btn--secondary btn--sm" id="reset-btn" type="button" disabled>Reset filters</button>
          <label class="sr-only" for="sort-select">Sort items</label>
          <select id="sort-select" class="sort-select">
            <option value="name:asc">Name A–Z</option><option value="name:desc">Name Z–A</option>
            <option value="price:asc">Price low–high</option><option value="price:desc">Price high–low</option>
            <option value="rarity:asc">Rarity low–high</option><option value="rarity:desc">Rarity high–low</option>
            <option value="type:asc">Type A–Z</option><option value="type:desc">Type Z–A</option>
            <option value="source:asc">Source A–Z</option><option value="source:desc">Source Z–A</option>
            <option value="attunement:asc">Attuned: No first</option><option value="attunement:desc">Attuned: Yes first</option>
          </select>
        </div>
      </div>
      <div class="active-filters" id="active-filters" aria-label="Active filters" hidden></div>
      <div id="ledger">
        <div class="state-loading" id="state-loading" role="status" aria-busy="true">
          <p class="state-line">Loading items…</p>
          <div class="skeleton-rows" aria-hidden="true"><div class="skeleton-row"></div><div class="skeleton-row"></div><div class="skeleton-row"></div><div class="skeleton-row"></div></div>
        </div>
        <div id="ledger-content" hidden>
          <div class="table-wrap" id="table-wrap" role="region" aria-label="Catalogue table" tabindex="0">
            <table class="ledger-table">
              <caption class="sr-only">Pricing guide results</caption>
              <thead><tr>
                <th scope="col" data-col="name"><button type="button" class="sort-btn" data-sort="name"><span class="sort-label">Name</span><svg class="icon sort-icon sort-idle" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 9 4-4 4 4"/><path d="m8 15 4 4 4-4"/></svg><svg class="icon sort-icon sort-asc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg><svg class="icon sort-icon sort-desc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 10 6 6 6-6"/></svg></button></th>
                <th scope="col" data-col="rarity"><button type="button" class="sort-btn" data-sort="rarity"><span class="sort-label">Rarity</span><svg class="icon sort-icon sort-idle" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 9 4-4 4 4"/><path d="m8 15 4 4 4-4"/></svg><svg class="icon sort-icon sort-asc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg><svg class="icon sort-icon sort-desc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 10 6 6 6-6"/></svg></button></th>
                <th scope="col" data-col="type"><button type="button" class="sort-btn" data-sort="type"><span class="sort-label">Type</span><svg class="icon sort-icon sort-idle" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 9 4-4 4 4"/><path d="m8 15 4 4 4-4"/></svg><svg class="icon sort-icon sort-asc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg><svg class="icon sort-icon sort-desc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 10 6 6 6-6"/></svg></button></th>
                <th scope="col" data-col="attunement"><button type="button" class="sort-btn" data-sort="attunement"><span class="sort-label">Attuned</span><svg class="icon sort-icon sort-idle" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 9 4-4 4 4"/><path d="m8 15 4 4 4-4"/></svg><svg class="icon sort-icon sort-asc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg><svg class="icon sort-icon sort-desc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 10 6 6 6-6"/></svg></button></th>
                <th scope="col" data-col="source"><button type="button" class="sort-btn" data-sort="source"><span class="sort-label">Source</span><svg class="icon sort-icon sort-idle" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 9 4-4 4 4"/><path d="m8 15 4 4 4-4"/></svg><svg class="icon sort-icon sort-asc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg><svg class="icon sort-icon sort-desc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 10 6 6 6-6"/></svg></button></th>
                <th scope="col" data-col="price" class="col-price"><button type="button" class="sort-btn" data-sort="price"><span class="sort-label">Price</span><svg class="icon sort-icon sort-idle" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 9 4-4 4 4"/><path d="m8 15 4 4 4-4"/></svg><svg class="icon sort-icon sort-asc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 14 6-6 6 6"/></svg><svg class="icon sort-icon sort-desc" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 10 6 6 6-6"/></svg></button></th>
              </tr></thead>
              <tbody id="ledger-tbody"></tbody>
            </table>
          </div>
          <ul class="plates" id="ledger-plates" aria-label="Catalogue results"></ul>
        </div>
        <div class="empty-state" id="state-empty" hidden>
          <span class="state-chip" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 13h5l1.5 2.5h5L16 13h5"/><path d="M5 5h14l2 8v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5l2-8z"/></svg></span>
          <h2 id="empty-title">No items match these filters</h2>
          <p id="empty-body">Try a wider price range, or clear one of the filters.</p>
          <div class="state-actions"><button class="btn btn--primary btn--sm" id="empty-clear-search" type="button" hidden>Clear search</button><button class="btn btn--primary btn--sm" id="empty-reset" type="button">Reset filters</button><button class="btn btn--secondary btn--sm" id="empty-clear-price" type="button" hidden>Clear price</button></div>
        </div>
        <div class="error-state" id="state-error" role="alert" hidden>
          <span class="state-chip state-chip--error" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 3 20h18L12 3.5z"/><path d="M12 10v4"/><path d="M12 17.2h.01"/></svg></span>
          <h2>The pricing data didn’t load</h2>
          <p>Check your connection and try again.</p>
          <div class="state-actions"><button class="btn btn--secondary btn--sm" id="retry-btn" type="button">Retry</button></div>
        </div>
      </div>
      <nav class="pagination-nav" id="pagination" aria-label="Pagination" hidden></nav>
    </section>
  </div>
  <section class="method-band" id="how-prices-work" aria-labelledby="method-title">
    <div class="container">
      <p class="eyebrow">How prices work</p>
      <h2 id="method-title">Three ways a price is set</h2>
      <p class="method-lede">Every item follows the same trust order. A printed book price wins. Then published guides. Then a model estimate.</p>
      <div class="method-grid">
        <article class="method-card"><span class="method-chip method-chip--book" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20"/></svg></span><h3>Book price</h3><p>Printed in an official book. Used exactly as printed.</p><p class="method-count">{{BOOK_COUNT}} items</p></article>
        <article class="method-card"><span class="method-chip method-chip--guide" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M8 21h8"/><path d="M5 7h14"/><path d="M5 7l-2.5 6a3.5 3.5 0 0 0 5 0L5 7z"/><path d="M19 7l-2.5 6a3.5 3.5 0 0 0 5 0L19 7z"/></svg></span><h3>Guide price</h3><p>Averaged from published price guides — DSA, MSRP, and DMPG — or set by the single guide that covers the item.</p><p class="method-count">{{GUIDE_COUNT}} items</p></article>
        <article class="method-card"><span class="method-chip method-chip--model" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg></span><h3>Model estimate</h3><p>A rules formula refined by a learned model, for items no guide prices yet.</p><p class="method-count">{{MODEL_COUNT}} items</p></article>
      </div>
      <div class="method-actions">
        <a class="btn btn--primary" href="output/pricing_guide.csv" download>Download CSV</a>
        <a class="method-link" href="output/pricing_guide.xlsx" download>Download XLSX</a>
      </div>
    </div>
  </section>
  <noscript><p class="container noscript-note">This guide needs JavaScript to search and filter {{ITEM_COUNT}} items. You can still <a href="output/pricing_guide.csv" download>download the CSV</a>.</p></noscript>
</main>
<footer class="site-footer">
  <div class="container footer-inner">
    <p class="footer-note">Mistystep pricing guide · {{ITEM_COUNT}} items · prices in gp</p>
    <nav class="footer-links" aria-label="Footer"><a href="output/pricing_guide.csv" download>Download CSV</a><a href="output/pricing_guide.xlsx" download>Download XLSX</a><a href="https://5e.tools/items.html" target="_blank" rel="noopener">5e.tools</a></nav>
  </div>
</footer>
<dialog class="filters-dialog" id="filters-dialog" aria-labelledby="filters-dialog-title">
  <div class="filters-dialog-panel">
    <header class="filters-dialog-head"><h2 id="filters-dialog-title">Filters</h2><button class="icon-btn" type="button" data-close-filters aria-label="Close filters"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg></button></header>
    <div class="filters-dialog-body" id="filters-dialog-body"></div>
    <footer class="filters-dialog-foot"><button class="btn btn--primary" type="button" id="filters-apply">Show {{ITEM_COUNT}} items</button><button class="btn btn--secondary" type="button" id="filters-reset">Reset filters</button></footer>
  </div>
</dialog>
<dialog class="item-dialog" id="item-dialog" aria-labelledby="item-title"></dialog>
<div class="toast" id="toast" hidden><span class="toast-chip" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg></span><div class="toast-text"><p class="toast-title" id="toast-title">Link copied</p><p class="toast-message" id="toast-message"></p></div><button class="toast-close" id="toast-close" type="button" aria-label="Dismiss notification"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg></button></div>
<div class="sr-announcer sr-only" id="sr-announcer" role="status" aria-live="polite"></div>
<script src="items-data.js" defer></script>
<script src="app.js" defer></script>
</body>
</html>
"""


def generate():
    df = pd.read_csv(ROOT / 'output/pricing_guide.csv', dtype={'Type Code': str})
    val = pd.read_csv(ROOT / 'data/processed/items_validated.csv', usecols=['name', 'source', 'url', 'generic_parent'], dtype=str)
    item_meta = load_item_metadata()

    raw_items = load_raw_items()
    raw_by_key = {}
    raw_by_name = {}
    parent_entries = {}
    for raw_item in raw_items:
        if not isinstance(raw_item, dict):
            continue
        raw_name = str(raw_item.get('name', '') or '')
        if not raw_name:
            continue
        raw_name_key = raw_name.lower()
        raw_source_code = str(raw_item.get('source', '') or '')
        raw_by_key.setdefault((raw_name_key, raw_source_code.lower()), raw_item)
        raw_by_name.setdefault(raw_name_key, raw_item)
        if raw_item.get('variants') and raw_item.get('entries'):
            parent_entries.setdefault(raw_name_key, raw_item.get('entries'))
    if ITEMS_JSON.exists():
        legacy_data = json.loads(ITEMS_JSON.read_text(encoding='utf-8'))
        if isinstance(legacy_data, list):
            for legacy_item in legacy_data:
                if not isinstance(legacy_item, dict):
                    continue
                legacy_name = str(legacy_item.get('name', '') or '')
                if legacy_name and legacy_item.get('variants') and legacy_item.get('entries'):
                    parent_entries.setdefault(legacy_name.lower(), legacy_item.get('entries'))

    url_to_gp = {}
    url_to_source = {}
    fallback_to_gp = {}
    url_conflicts = 0
    for _, vrow in val.iterrows():
        gp = _normalize_gp(vrow.get('generic_parent'))
        raw_url = vrow.get('url')
        url = '' if pd.isna(raw_url) else str(raw_url).strip()
        if url:
            if url in url_to_gp:
                existing = url_to_gp[url]
                if existing is None and gp is not None:
                    url_to_gp[url] = gp
                elif existing is not None and gp is not None and existing != gp:
                    url_conflicts += 1
            else:
                url_to_gp[url] = gp
            validated_source_value = vrow.get('source')
            if url not in url_to_source and not pd.isna(validated_source_value) and str(validated_source_value):
                url_to_source[url] = str(validated_source_value)
        raw_name = vrow.get('name')
        name_key = '' if pd.isna(raw_name) else str(raw_name)
        translated = translate_source(vrow.get('source'))
        key = (name_key, translated)
        if key in fallback_to_gp:
            existing = fallback_to_gp[key]
            if existing is None and gp is not None:
                fallback_to_gp[key] = gp
            elif existing is not None and gp is not None and existing != gp:
                url_conflicts += 1
        else:
            fallback_to_gp[key] = gp

    name_counts = df['Name'].value_counts().to_dict()

    records = []
    seen_ids = set()
    url_match = 0
    fallback_match = 0
    unmatched_join = 0
    id_fixups = 0
    desc_from_item = 0
    desc_from_parent_count = 0
    desc_from_legacy = 0
    desc_map = {}

    for _, row in df.iterrows():
        name = '' if pd.isna(row['Name']) else str(row['Name'])
        source = '' if pd.isna(row['Source']) else str(row['Source'])
        csv_url = '' if pd.isna(row['URL']) else str(row['URL'])
        csv_url_stripped = csv_url.strip()

        if csv_url_stripped and csv_url_stripped in url_to_gp:
            url_match += 1
            gp = url_to_gp[csv_url_stripped]
        elif (name, source) in fallback_to_gp:
            fallback_match += 1
            gp = fallback_to_gp[(name, source)]
        else:
            unmatched_join += 1
            gp = None

        meta = item_meta.get(name.lower(), {})
        desc = ''
        desc_kind = None
        validated_source = url_to_source.get(csv_url_stripped, '')
        raw_item = None
        if validated_source:
            raw_item = raw_by_key.get((name.lower(), validated_source.lower()))
        if raw_item is None:
            raw_item = raw_by_name.get(name.lower())
        if raw_item is not None:
            if raw_item.get('entries'):
                desc = extract_desc(raw_item.get('entries'))
                if desc:
                    desc_kind = 'item'
            if not desc:
                inherits = raw_item.get('inherits')
                if isinstance(inherits, dict) and inherits.get('entries'):
                    desc = extract_desc(inherits.get('entries'))
                    if desc:
                        desc_kind = 'item'
            if not desc and raw_item.get('genericVariant'):
                generic_variant = raw_item.get('genericVariant')
                parent_name = generic_variant.get('name') if isinstance(generic_variant, dict) else str(generic_variant)
                if parent_name:
                    parent_entry_list = parent_entries.get(str(parent_name).lower())
                    if parent_entry_list:
                        desc = extract_desc(parent_entry_list)
                        if desc:
                            desc_kind = 'parent'
        if not desc:
            desc = strip_5e_tags(meta.get('description', '') or '')
            if desc:
                desc_kind = 'legacy'
        if desc:
            if desc_kind == 'item':
                desc_from_item += 1
            elif desc_kind == 'parent':
                desc_from_parent_count += 1
            elif desc_kind == 'legacy':
                desc_from_legacy += 1

        if csv_url_stripped.startswith('http'):
            url = csv_url_stripped
        else:
            url = meta.get('url') or build_5etools_url(name, source)

        fragment = csv_url.partition('#')[2] if '#' in csv_url else ''
        if not fragment:
            fragment = _slugify(name + '-' + source)
        record_id = fragment
        if record_id in seen_ids:
            id_fixups += 1
            suffix = 2
            while f"{fragment}-{suffix}" in seen_ids:
                suffix += 1
            record_id = f"{fragment}-{suffix}"
        seen_ids.add(record_id)

        raw_ps = '' if pd.isna(row['Price Source']) else str(row['Price Source']).strip()
        if raw_ps == 'Official':
            origin = 'official'
            price_source_display = 'Official book price'
        elif raw_ps.startswith('Amalgamated') or raw_ps.startswith('Single source'):
            origin = 'guides'
            price_source_display = re.sub(r',\s*', ', ', raw_ps)
        else:
            origin = 'model'
            price_source_display = 'Formula + ML estimate'

        if gp is not None:
            family_kind = 'generic'
            family_label = gp
            family_id = 'g:' + gp
        elif name_counts.get(name, 0) > 1:
            family_kind = 'name'
            family_label = name
            family_id = 'n:' + name
        else:
            family_kind = None
            family_label = None
            family_id = None

        records.append({
            'id': record_id,
            'name': name,
            'source': source,
            'type': translate_type(row['Type']),
            'rarity': '' if pd.isna(row['Rarity']) else str(row['Rarity']),
            'attunement': 'Yes' if str(row['Attunement']).strip() == 'Yes' else 'No',
            'price': round(float(row['Price (gp)']), 2),
            'priceFormatted': '' if pd.isna(row['Price Formatted']) else str(row['Price Formatted']),
            'priceLowFormatted': '' if pd.isna(row['Price Low']) else str(row['Price Low']),
            'priceHighFormatted': '' if pd.isna(row['Price High']) else str(row['Price High']),
            'origin': origin,
            'priceSource': price_source_display,
            'confidence': '' if pd.isna(row['Confidence']) else str(row['Confidence']).strip(),
            'hasReference': str(row['Has Reference']).strip().lower() == 'true',
            'outlier': '⚠' in ('' if pd.isna(row['Notes']) else str(row['Notes'])),
            'url': url,
            'familyId': family_id,
            'familyLabel': family_label,
            'familyKind': family_kind,
        })
        if desc:
            desc_map[record_id] = desc

    family_counts = Counter(r['familyId'] for r in records if r['familyId'] is not None)
    demoted_labels = []
    for fid, count in family_counts.items():
        if count < 2:
            demoted_labels.append(next(r['familyLabel'] for r in records if r['familyId'] == fid))
    if demoted_labels:
        demoted_ids = {fid for fid, count in family_counts.items() if count < 2}
        for r in records:
            if r['familyId'] in demoted_ids:
                r['familyId'] = None
                r['familyLabel'] = None
                r['familyKind'] = None
    demoted_singletons = sorted(demoted_labels)

    generic_counts = Counter(r['familyId'] for r in records if r['familyKind'] == 'generic')
    families = len(generic_counts)
    family_members = sum(generic_counts.values())
    name_family_counts = Counter(r['familyId'] for r in records if r['familyKind'] == 'name')
    name_groups = len(name_family_counts)
    name_group_rows = sum(name_family_counts.values())
    standalone = sum(1 for r in records if r['familyId'] is None)
    units = standalone + families + name_groups

    origin_counts = {'official': 0, 'guides': 0, 'model': 0}
    for r in records:
        origin_counts[r['origin']] += 1
    confidence_counter = Counter(r['confidence'] for r in records)
    confidence_counts = {k: confidence_counter[k] for k in sorted(confidence_counter)}
    types = sorted({r['type'] for r in records})
    type_count = len(types)
    raw_type_re = re.compile(r'^(\$[A-Z]?|[A-Z]{1,5}|[A-Z][a-z]+[A-Z]\w*)$')
    raw_type_codes = [t for t in types if '|' in t or raw_type_re.match(t)]

    generic_prices = {}
    for r in records:
        if r['familyKind'] == 'generic':
            generic_prices.setdefault(r['familyLabel'], []).append(r['price'])
    top_families = [
        {
            'label': label,
            'count': len(prices),
            'min_price': min(prices),
            'max_price': max(prices),
        }
        for label, prices in sorted(generic_prices.items(), key=lambda kv: (-len(kv[1]), kv[0]))[:15]
    ]

    stats = {
        'items': len(records),
        'origin_counts': origin_counts,
        'confidence_counts': confidence_counts,
        'source_count': len({r['source'] for r in records}),
        'type_count': type_count,
        'types': types,
        'families': families,
        'family_members': family_members,
        'demoted_singletons': demoted_singletons,
        'name_groups': name_groups,
        'name_group_rows': name_group_rows,
        'standalone': standalone,
        'units': units,
        'url_match': url_match,
        'fallback_match': fallback_match,
        'unmatched_join': unmatched_join,
        'id_fixups': id_fixups,
        'desc_count': len(desc_map),
        'desc_from_item': desc_from_item,
        'desc_from_parent_count': desc_from_parent_count,
        'desc_from_legacy': desc_from_legacy,
        'items_bytes': 0,
        'desc_bytes': 0,
        'top_families': top_families,
    }

    assert stats['items'] == 11941
    assert len(seen_ids) == len(records)
    assert sum(origin_counts.values()) == stats['items']
    final_family_counts = Counter(r['familyId'] for r in records if r['familyId'] is not None)
    assert all(count >= 2 for count in final_family_counts.values())
    assert units == standalone + families + name_groups
    assert type_count == 34, types
    assert len(raw_type_codes) == 0, raw_type_codes
    assert set(types) <= _TYPE_DISPLAY, types
    assert family_members + name_group_rows + standalone == stats['items']

    OUT.mkdir(parents=True, exist_ok=True)
    items_text = 'window.MISTYSTEP_ITEMS = ' + json.dumps(records, ensure_ascii=False, separators=(',', ':')) + ';'
    (OUT / 'items-data.js').write_text(items_text, encoding='utf-8')
    desc_text = 'window.MISTYSTEP_DESCS = ' + json.dumps(desc_map, ensure_ascii=False, separators=(',', ':')) + ';'
    (OUT / 'items-desc.js').write_text(desc_text, encoding='utf-8')
    stats['items_bytes'] = len(items_text.encode('utf-8'))
    stats['desc_bytes'] = len(desc_text.encode('utf-8'))

    html = INDEX_TEMPLATE
    replacements = {
        'ITEM_COUNT': f"{stats['items']:,}",
        'SOURCE_COUNT': f"{stats['source_count']:,}",
        'TYPE_COUNT': f"{stats['type_count']:,}",
        'BOOK_COUNT': f"{origin_counts['official']:,}",
        'GUIDE_COUNT': f"{origin_counts['guides']:,}",
        'MODEL_COUNT': f"{origin_counts['model']:,}",
    }
    for placeholder, value in replacements.items():
        html = html.replace('{{' + placeholder + '}}', value)
    (OUT / 'index.html').write_text(html, encoding='utf-8')

    print(json.dumps(stats, indent=2, ensure_ascii=False))
    return stats


if __name__ == '__main__':
    generate()
