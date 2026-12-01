// Renderiza um quadro de cada cena (perto do fim da fala) em out/folha/NN.jpg para revisão.
// Uso: node scripts/folha.mjs [n1 n2 ...]   (sem argumentos = todas)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import path from 'node:path';

const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const quadros = JSON.parse(execFileSync('python3', [path.join(raiz, 'scripts/tempos.py')]).toString());
const quais = process.argv.slice(2).map(Number);
const serve = await bundle({entryPoint: path.join(raiz, 'src/index.ts')});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const comp = await selectComposition({serveUrl: serve, id: 'Video', browserExecutable});
mkdirSync(path.join(raiz, 'out/folha'), {recursive: true});
for (const [i, q] of quadros.entries()) {
	if (quais.length && !quais.includes(i)) continue;
	const frame = Math.min(comp.durationInFrames - 1, q);
	await renderStill({composition: comp, serveUrl: serve, frame, output: path.join(raiz, `out/folha/${String(i).padStart(2, '0')}.jpg`), imageFormat: 'jpeg', jpegQuality: 70, scale: 0.5, browserExecutable});
	process.stdout.write(`${i} `);
}
console.log('\nok');
