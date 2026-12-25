const EXTERNAL_OR_SPECIAL_URL_RE = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

function getNormalizedBaseUrl(): string {
  const base = import.meta.env.BASE_URL;
  return base.endsWith('/') ? base : `${base}/`;
}

/**
 * Resolves a public-directory asset path against Vite's configured `BASE_URL`
 * (e.g., `/SILICON/media/...` on GitHub Pages project hosting) while preserving
 * external HTTP(S), protocol-relative, data:, and blob: URLs untouched.
 */
export function resolvePublicUrl(path: string): string {
  if (!path || EXTERNAL_OR_SPECIAL_URL_RE.test(path)) {
    return path;
  }
  const cleanPath = path.replace(/^\/+/, '');
  return `${getNormalizedBaseUrl()}${cleanPath}`;
}

/**
 * Resolves an internal app navigation link against Vite's configured `BASE_URL`
 * so root links navigate to `/SILICON/` rather than domain root `/`.
 */
export function resolveAppUrl(suffix = ''): string {
  const base = getNormalizedBaseUrl();
  if (!suffix || suffix === '/') {
    return base;
  }
  const cleanSuffix = suffix.replace(/^\/+/, '');
  return `${base}${cleanSuffix}`;
}
