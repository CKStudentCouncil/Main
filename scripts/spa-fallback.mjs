// GitHub Pages has no SPA rewrites: serving index.html as 404.html lets
// deep links such as /news/abc load the app, which then routes client-side.
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';

const dist = 'dist/spa';
if (!existsSync(`${dist}/index.html`)) {
  console.error('spa-fallback: dist/spa/index.html not found; run quasar build first');
  process.exit(1);
}
copyFileSync(`${dist}/index.html`, `${dist}/404.html`);
// Jekyll would hide files that start with "_".
writeFileSync(`${dist}/.nojekyll`, '');
console.log('spa-fallback: wrote 404.html and .nojekyll');
