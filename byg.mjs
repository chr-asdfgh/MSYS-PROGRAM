// npm run byg        → egen udgave i "færdig/" (med app/lokal, hvis mappen findes)
// npm run offentlig  → udgave til deling i "offentlig/", altid uden app/lokal
import fs from 'node:fs';
import path from 'node:path';
import { packager } from '@electron/packager';

const pub = process.argv.includes('--offentlig');
const [out] = await packager({
  dir: '.',
  out: pub ? 'offentlig' : 'færdig',
  name: 'MSYS Trainer',
  platform: 'win32',
  arch: 'x64',
  icon: 'ikon/msys.ico',
  overwrite: true,
  asar: true,
  prune: true,
  // only what the program needs: main.js, package.json, ikon/msys.ico and app/
  ignore: (p) => p !== '' && (!/^\/(main\.js|package\.json|ikon|app)(\/|$)/.test(p) || p === '/ikon/logo.png' || (pub && /^\/app\/lokal(\/|$)/.test(p))),
  win32metadata: { ProductName: 'MSYS Trainer', FileDescription: 'MSYS Trainer' },
});
fs.copyFileSync('LÆS MIG.txt', path.join(out, 'LÆS MIG.txt'));
console.log('Færdig:', out);
