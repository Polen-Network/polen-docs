import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

function normalizeBasePath(value) {
  const trimmed = (value ?? '').trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  basePath: normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH),
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default withMDX(config);
