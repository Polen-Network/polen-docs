import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Polen Docs';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'Polen-Network',
  repo: 'polen-docs',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  // next.config's basePath is applied by Next.js metadata resolution through metadataBase.
  return { segments, url: getImageUrl(segments, page.locale) };
}
