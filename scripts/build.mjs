// Compiles Tailwind to www/css/app.css and copies the xlsx library into www/vendor.
import { spawnSync } from 'node:child_process';
import { mkdirSync, copyFileSync, existsSync } from 'node:fs';

const bin = process.platform === 'win32' ? 'node_modules/.bin/tailwindcss.cmd' : 'node_modules/.bin/tailwindcss';
if (!existsSync(bin)) { console.error('Run "npm install" first.'); process.exit(1); }
mkdirSync('www/css', { recursive: true });
mkdirSync('www/vendor', { recursive: true });
const r = spawnSync(bin, ['-c', 'tailwind.config.cjs', '-i', 'scripts/tailwind.input.css', '-o', 'www/css/app.css', '--minify'], { stdio: 'inherit' });
if (r.status !== 0) process.exit(r.status || 1);
copyFileSync('node_modules/xlsx/dist/xlsx.full.min.js', 'www/vendor/xlsx.full.min.js');
console.log('Build done.');
