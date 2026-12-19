"""Vendor the Fontsource variable woff2 files used by the site.

Copies from the local design-system checkout when available, otherwise
downloads from jsDelivr. Verifies the wOF2 magic bytes and reports
size + sha256 for each file.
"""

import hashlib
import shutil
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TARGET_DIR = ROOT / 'fonts'

FONTS = {
    'inter-latin-wght-normal.woff2': (
        'https://cdn.jsdelivr.net/npm/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
        '/Users/ryan/opencode/design_system/node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
    ),
    'bricolage-grotesque-latin-wght-normal.woff2': (
        'https://cdn.jsdelivr.net/npm/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
        '/Users/ryan/opencode/design_system/node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
    ),
}


def _sha256(path):
    digest = hashlib.sha256()
    with open(path, 'rb') as fh:
        for chunk in iter(lambda: fh.read(65536), b''):
            digest.update(chunk)
    return digest.hexdigest()


def _report(path, verbose, label):
    if verbose:
        print(f'{label}: {path.name} {path.stat().st_size} bytes sha256={_sha256(path)}')


def _is_valid(font_path):
    try:
        if not font_path.exists() or font_path.stat().st_size <= 10000:
            return False
        with open(font_path, 'rb') as fh:
            return fh.read(4) == b'wOF2'
    except Exception:
        return False


def _download(url, dest):
    request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (site font vendor)'})
    with urllib.request.urlopen(request, timeout=30) as response:
        data = response.read()
    if not data.startswith(b'wOF2'):
        raise ValueError(f'downloaded bytes for {url} do not start with wOF2 magic')
    dest.write_bytes(data)


def ensure_fonts(verbose=False):
    TARGET_DIR.mkdir(parents=True, exist_ok=True)
    results = {}
    for filename, (url, local_src) in FONTS.items():
        dest = TARGET_DIR / filename
        if _is_valid(dest):
            _report(dest, verbose, 'skip (already present)')
            results[filename] = dest
            continue
        copied = False
        try:
            src = Path(local_src)
            if src.exists():
                shutil.copyfile(src, dest)
                copied = _is_valid(dest)
                if not copied:
                    print(f'local copy failed validation for {filename}, falling back to download')
        except Exception as exc:
            print(f'local copy unavailable for {filename}: {exc!r}')
            copied = False
        if copied:
            _report(dest, verbose, 'copied local')
        else:
            _download(url, dest)
            if not _is_valid(dest):
                raise ValueError(f'font file failed validation after download: {dest}')
            _report(dest, verbose, 'downloaded')
        results[filename] = dest
    return results


if __name__ == '__main__':
    ensure_fonts(verbose=True)
