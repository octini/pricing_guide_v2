"""Sync the in-repo design-system/ copy from the upstream trio-and-punch repo.

Downloads the main-branch tarball, verifies VERSION == 1.3.0, and replaces
the design-system/ tree (excluding .git, node_modules, dist, caches).
"""

import io
import shutil
import tarfile
import tempfile
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / 'design-system'

URLS = [
    'https://codeload.github.com/octini/trio-and-punch/tar.gz/refs/heads/main',
    'https://github.com/octini/trio-and-punch/archive/refs/heads/main.tar.gz',
]

EXCLUDE_NAMES = {
    '.git', 'node_modules', 'dist', '.astro', '.tgo',
    '__pycache__', '.pytest_cache', 'snapshots', '__snapshots__', 'test-results',
}


def _ignore(dirpath, names):
    return [name for name in names if name in EXCLUDE_NAMES]


def _download_tarball():
    errors = []
    for url in URLS:
        try:
            request = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(request, timeout=60) as response:
                return response.read(), url
        except Exception as exc:
            errors.append(f'{url}: {exc!r}')
            print(f'download failed for {url}: {exc!r}')
    raise RuntimeError('all tarball URLs failed: ' + '; '.join(errors))


def _extract(data, tmp_dir):
    with tarfile.open(fileobj=io.BytesIO(data), mode='r:gz') as tar:
        try:
            tar.extractall(tmp_dir, filter='data')
        except TypeError:
            tar.extractall(tmp_dir)


def sync_design_system(force=False, verbose=False):
    data, used_url = _download_tarball()
    if verbose:
        print(f'downloaded {len(data)} bytes from {used_url}')
    try:
        tmp_root = Path('/private/var/folders/jp/g4bc4lzd5kl6y1jn5qzxnpqm0000gn/T/opencode')
        tmp_root.mkdir(parents=True, exist_ok=True)
        tmp_dir = Path(tempfile.mkdtemp(prefix='ds-sync-', dir=str(tmp_root)))
    except Exception:
        tmp_dir = Path(tempfile.mkdtemp(prefix='ds-sync-'))
    try:
        _extract(data, tmp_dir)
        entries = sorted(p for p in tmp_dir.iterdir())
        dirs = [p for p in entries if p.is_dir()]
        if len(dirs) != 1:
            raise RuntimeError(f'expected a single extracted top-level dir, found: {[str(p) for p in entries]}')
        src_root = dirs[0]
        version = (src_root / 'VERSION').read_text(encoding='utf-8').strip()
        if verbose:
            print(f'upstream VERSION: {version!r}')
        if version != '1.3.0':
            raise RuntimeError(f'unexpected upstream VERSION {version!r}, expected 1.3.0; refusing to sync')
        if TARGET.exists():
            shutil.rmtree(TARGET)
        shutil.copytree(src_root, TARGET, ignore=_ignore)
        top_level = sorted(p.name for p in TARGET.iterdir())
        file_count = sum(1 for p in TARGET.rglob('*') if p.is_file())
        if verbose:
            print(f'synced design-system/ from {src_root.name}')
            print(f'top-level entries: {top_level}')
            print(f'file count: {file_count}')
        return TARGET
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)


if __name__ == '__main__':
    sync_design_system(verbose=True)
