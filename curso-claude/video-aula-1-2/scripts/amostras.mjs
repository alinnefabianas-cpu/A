// Gera quadros de amostra (out/amostras/NNNN.png) para conferir o visual.
// Uso: node scripts/amostras.mjs 148,444,657
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';

const frames = (process.argv[2] ?? '0').split(',').map(Number);
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: 'Aula', browserExecutable});
for (const frame of frames) {
	await renderStill({serveUrl, composition, frame, output: `out/amostras/${String(frame).padStart(4, '0')}.png`, browserExecutable, scale: 0.5});
	console.log('✔', frame);
}
