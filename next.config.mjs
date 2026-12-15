/** Static export so the site can be hosted anywhere (GitHub Pages, Netlify, Vercel...).
 *  Set NEXT_PUBLIC_BASE_PATH (e.g. "/cat-mock-tests") when serving from a sub-path. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export default {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};
