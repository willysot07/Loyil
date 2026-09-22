import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';

const root = resolve('dist');
const htmlPath = join(root, 'index.html');
const mime = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

function dataUri(relativePath) {
  const clean = relativePath.replace(/^\.\//, '');
  const absolute = join(root, clean);
  const type = mime[extname(absolute).toLowerCase()] || 'application/octet-stream';
  return `data:${type};base64,${readFileSync(absolute).toString('base64')}`;
}

let html = readFileSync(htmlPath, 'utf8');
let css = readFileSync(join(root, 'styles.css'), 'utf8');
const js = readFileSync(join(root, 'script.js'), 'utf8');

css = css.replace(/url\((['"]?)(\.\/assets\/[^)'"\s]+)\1\)/g, (_match, _quote, asset) => `url("${dataUri(asset)}")`);
html = html.replace(/<link rel="stylesheet" href="\.\/styles\.css">/, `<style>${css}</style>`);
html = html.replace(/<script src="\.\/script\.js"><\/script>/, `<script>${js}</script>`);
html = html.replace(/((?:src|href)=")\.\/(assets\/[^"\s]+)(")/g, (_match, before, asset, after) => `${before}${dataUri(asset)}${after}`);

writeFileSync(join(root, 'LOYIL_standalone.html'), html);
