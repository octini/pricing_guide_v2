import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Single global entry: src/styles/theme.css (imported once per Layout).
// Optional deploy base:
//   DS_SITE=https://octini.github.io DS_BASE=/trio-and-punch npm run build
// With DS_BASE unset, `site` stays unset and `base` is `/`, so local dev,
// smoke checks, and browser baselines are unchanged. Under a subpath base,
// the build hook prefixes root-relative links/assets and the web manifest
// because Astro does not prefix hand-written href="/..." attributes.
const rawSite = process.env.DS_SITE?.trim() || undefined;
const rawBase = process.env.DS_BASE?.trim() || '/';
const basePrefix = rawBase === '/' ? '' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;
const basePath = basePrefix ? `${basePrefix}/` : '/';
const siteOrigin = rawSite ? rawSite.replace(/\/+$/, '') : undefined;

function prefixValue(value) {
  if (!value || !basePrefix) return value;
  if (value.startsWith('//') || value.startsWith('#') || value.startsWith('?')) return value;
  if (value.startsWith('/')) {
    if (value === basePrefix || value.startsWith(basePath)) return value;
    return `${basePrefix}${value}`;
  }
  if (siteOrigin && (value === siteOrigin || value.startsWith(`${siteOrigin}/`))) {
    if (value.startsWith(`${siteOrigin}${basePath}`)) return value;
    const rest = value.slice(siteOrigin.length).replace(/^\/+/, '');
    return `${siteOrigin}${basePath}${rest}`;
  }
  return value;
}

function prefixSrcset(value) {
  if (!value || !basePrefix) return value;
  return value
    .split(',')
    .map((candidate) => {
      const trimmed = candidate.trim();
      if (!trimmed) return candidate;
      const [url, ...descriptors] = trimmed.split(/\s+/);
      return [prefixValue(url), ...descriptors].join(' ');
    })
    .join(', ');
}

function rewriteHtml(html) {
  let out = html.replace(
    /(\b(?:href|src|action|poster|content)=")([^"]*)(")/g,
    (_match, open, value, close) => `${open}${prefixValue(value)}${close}`,
  );
  out = out.replace(
    /(\bsrcset=")([^"]*)(")/g,
    (_match, open, value, close) => `${open}${prefixSrcset(value)}${close}`,
  );
  return out;
}

function rewriteManifest(text) {
  const manifest = JSON.parse(text);
  for (const key of ['start_url', 'scope']) {
    if (typeof manifest[key] === 'string') manifest[key] = prefixValue(manifest[key]);
  }
  if (Array.isArray(manifest.icons)) {
    for (const icon of manifest.icons) {
      if (icon && typeof icon.src === 'string') icon.src = prefixValue(icon.src);
    }
  }
  return `${JSON.stringify(manifest, null, 2)}\n`;
}

const pageBaseIntegration = {
  name: 'ds-deploy-base',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      if (!basePrefix) return;
      const outDir = fileURLToPath(dir);
      let htmlCount = 0;
      const walk = (folder) => {
        for (const entry of readdirSync(folder, { withFileTypes: true })) {
          const full = join(folder, entry.name);
          if (entry.isDirectory()) walk(full);
          else if (entry.isFile() && entry.name.endsWith('.html')) {
            const before = readFileSync(full, 'utf8');
            const after = rewriteHtml(before);
            if (after !== before) writeFileSync(full, after);
            htmlCount += 1;
          }
        }
      };
      walk(outDir);
      try {
        const manifestFile = join(outDir, 'site.webmanifest');
        const before = readFileSync(manifestFile, 'utf8');
        const after = rewriteManifest(before);
        if (after !== before) writeFileSync(manifestFile, after);
      } catch {
        // No manifest in this build; nothing to rewrite.
      }
      logger.info(`ds-deploy-base: prefixed ${htmlCount} HTML files and site.webmanifest for ${basePath}`);
    },
  },
};

export default defineConfig({
  site: rawSite,
  base: basePrefix || '/',
  // Build output goes to ./build: ./dist holds generated tokens.css
  // (imported by theme.css) and the default outDir would wipe it.
  outDir: './build',
  integrations: [pageBaseIntegration],
  vite: {
    plugins: [tailwindcss()],
  },
});
