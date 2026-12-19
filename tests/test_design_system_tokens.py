import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOKENS_JSON = ROOT / 'design-system' / 'tokens' / 'tokens.json'
TOKENS_CSS = ROOT / 'tokens.css'

DROP_SEGMENTS = {'primitive', 'semantic', 'light', 'dark'}

# Documented exceptions: prototype vars with no direct upstream DTCG leaf.
# --font-display / --font-body are font stacks composed in tokens.css
# (upstream fontFamily lists omit the un-variable fallback family names);
# --motion-duration / --motion-ease are prototype aliases composed via
# var(--motion-duration-base) / var(--motion-ease-out) if upstream lacks
# plain duration/ease leaves. Absent vars outside this list fail the test
# and are printed as INFO_TOKEN_ABSENT lines for review.
ALLOWED_ABSENT = {
    '--font-display',
    '--font-body',
    '--motion-duration',
    '--motion-ease',
}

CORE_SEMANTIC = [
    'paper', 'paper-raised', 'ink', 'muted', 'border',
    'accent', 'accent-strong', 'accent-soft', 'accent-ink',
    'support-1', 'support-1-soft', 'support-2', 'support-2-soft',
    'status-error-soft', 'status-warning-soft', 'status-success-soft', 'status-info-soft',
    'status-error', 'status-error-strong', 'status-warning-strong',
    'data-1', 'data-2', 'data-3', 'data-neutral',
]


def _flatten(node, path, out):
    if isinstance(node, dict):
        if '$value' in node:
            out['.'.join(path)] = node['$value']
            return
        for key, child in node.items():
            if key.startswith('$'):
                continue
            _flatten(child, path + [key], out)


def _resolve(value, flat, seen):
    if isinstance(value, str):
        match = re.fullmatch(r'\{([^}]+)\}', value.strip())
        if match:
            ref = match.group(1).strip()
            if ref in seen:
                raise AssertionError(f'token alias cycle at {ref}')
            if ref not in flat:
                raise AssertionError(f'unknown token alias {{{ref}}}')
            return _resolve(flat[ref], flat, seen | {ref})
    return value


def _stringify(value):
    if isinstance(value, dict):
        return '{} {} {} {} {}'.format(value.get('offsetX', '0'), value.get('offsetY', '0'), value.get('blur', '0'), value.get('spread', '0'), value.get('color', '')).strip()
    if isinstance(value, list):
        if value and all(isinstance(x, (int, float)) and not isinstance(x, bool) for x in value):
            return 'cubic-bezier(' + ', '.join(str(x) for x in value) + ')'
        return ', '.join(str(x).strip('"\'') for x in value)
    return str(value)


def _expected_maps():
    data = json.loads(TOKENS_JSON.read_text(encoding='utf-8'))
    flat = {}
    _flatten(data, [], flat)
    root = {}
    dark = {}
    for dotted, raw in flat.items():
        segments = dotted.split('.')
        var_name = '--' + '-'.join(seg for seg in segments if seg not in DROP_SEGMENTS)
        resolved = _resolve(raw, flat, {dotted})
        text = _stringify(resolved)
        if 'dark' in segments:
            dark[var_name] = text
        else:
            root[var_name] = text
    return root, dark


def _normalize(value):
    text = re.sub(r'\s+', ' ', str(value)).strip()
    text = re.sub(r'#[0-9a-fA-F]{3,8}\b', lambda m: m.group(0).lower(), text)
    return text


def _parse_css_blocks(css_text):
    css_text = re.sub(r'/\*.*?\*/', '', css_text, flags=re.S)
    blocks = {}
    for selector, label in ((r':root\s*\{', 'root'), (r'\.dark\s*\{', 'dark')):
        match = re.search(selector + r'(.*?)\n\}', css_text, flags=re.S)
        declarations = {}
        if match:
            for piece in match.group(1).split(';'):
                piece = piece.strip()
                if not piece.startswith('--') or ':' not in piece:
                    continue
                name, value = piece.split(':', 1)
                declarations[name.strip()] = value.strip()
        blocks[label] = declarations
    return blocks


def _resolve_css_vars(value, root_map, depth=0):
    if depth > 10:
        raise AssertionError(f'var() resolution too deep in {value!r}')
    def repl(match):
        ref = match.group(1).strip()
        assert ref in root_map, f'unknown var() reference {ref}'
        return _resolve_css_vars(root_map[ref], root_map, depth + 1)
    return re.sub(r'var\(\s*(--[A-Za-z0-9_-]+)\s*\)', repl, value)


def test_design_system_tokens_match_prototype():
    assert (ROOT / 'design-system' / 'VERSION').read_text(encoding='utf-8').strip() == '1.3.0'

    expected_root, expected_dark = _expected_maps()
    css_blocks = _parse_css_blocks(TOKENS_CSS.read_text(encoding='utf-8'))
    proto_root = css_blocks['root']
    proto_dark = css_blocks['dark']

    mismatches = []
    absent = []

    for var_name, proto_value in sorted(proto_root.items()):
        if var_name in ('--font-display', '--font-body') and var_name in expected_root:
            print(f'INFO_TOKEN_FONT_STACK: {var_name} prototype={proto_value!r} upstream={expected_root[var_name]!r} (documented composition)')
            continue
        if var_name in ALLOWED_ABSENT and var_name not in expected_root:
            print(f'INFO_TOKEN_ALLOWED_ABSENT: {var_name} (documented exception)')
            continue
        if var_name not in expected_root:
            absent.append(var_name)
            print(f'INFO_TOKEN_ABSENT_UPSTREAM: {var_name} = {proto_value}')
            continue
        resolved = _resolve_css_vars(proto_value, proto_root)
        if _normalize(resolved) != _normalize(expected_root[var_name]):
            mismatches.append(f'{var_name}: prototype={resolved!r} upstream={expected_root[var_name]!r}')

    for var_name, proto_value in sorted(proto_dark.items()):
        if var_name in ALLOWED_ABSENT and var_name not in expected_dark:
            print(f'INFO_TOKEN_ALLOWED_ABSENT: {var_name} (dark)')
            continue
        if var_name not in expected_dark:
            absent.append(var_name)
            print(f'INFO_TOKEN_ABSENT_UPSTREAM_DARK: {var_name} = {proto_value}')
            continue
        resolved = _resolve_css_vars(proto_value, proto_root)
        if _normalize(resolved) != _normalize(expected_dark[var_name]):
            mismatches.append(f'{var_name} (.dark): prototype={resolved!r} upstream={expected_dark[var_name]!r}')

    for core in CORE_SEMANTIC:
        var_name = '--' + core
        assert var_name in expected_root, f'core token missing upstream: {var_name}'
        assert var_name in proto_root, f'core token missing in prototype tokens.css: {var_name}'

    assert not mismatches, 'token value mismatches:\n' + '\n'.join(mismatches)
    undocumented = [name for name in absent if name not in ALLOWED_ABSENT]
    assert not undocumented, 'prototype tokens absent upstream (extend ALLOWED_ABSENT with justification): ' + ', '.join(undocumented)
