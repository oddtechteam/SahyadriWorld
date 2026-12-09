// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vitejs.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'
import type { Plugin } from 'vite';
import type { ViteReactSSGOptions } from 'vite-react-ssg';
import { SITEMAP_PATHS, canonicalUrl } from './src/seo/pages';

const ssgOptions: ViteReactSSGOptions = {
  entry: 'src/main.tsx',
  // /about -> about.html (served as /about via "cleanUrls" in vercel.json)
  dirStyle: 'flat',
  // Also render the catch-all route as 404.html, which Vercel serves for unknown URLs
  includedRoutes: (paths) => [...paths, '/404'],
  // The SSG preloads every font/image the global CSS references, used on the page or not,
  // which wastes bandwidth and logs "preloaded but not used" warnings. Let CSS load them on demand.
  onPageRendered: (_route, html) =>
    html.replace(/<link rel="preload" as="(?:font|image)"[^>]*>/g, ''),
};

// Emits dist/sitemap.xml from the routes in src/seo/pages.ts
const sitemap = (): Plugin => ({
  name: 'sitemap',
  apply: 'build',
  generateBundle() {
    const urls = SITEMAP_PATHS.map((p) => `  <url><loc>${canonicalUrl(p)}</loc></url>`).join('\n');
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    });
  },
});

export default defineConfig({
  plugins: [tailwindcss(), react(), sitemap()],
  build: {
    outDir: 'dist',
  },
  server: {
    open: true,
  },
  // Bundle these for the pre-render step; their Node entry points don't match their browser ESM builds
  ssr: {
    noExternal: ['gsap', 'react-countup', 'countup.js'],
  },
  ssgOptions,
});
