function normalizeBasePath(value: string | undefined): string {
  const trimmed = (value ?? '').trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

/**
 * The base path the site is served from (e.g. `/polen-docs` on GitHub Pages).
 * Empty when the site is served from the root domain.
 */
export const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
