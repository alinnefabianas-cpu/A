// Monta o jogo para o app de iPhone e copia para o projeto do Xcode (pasta ios/).
//
//   VITE_SERVER_URL=https://seu-jogo.onrender.com npm run build:ios
//
// Com VITE_SERVER_URL, o app tem os dois modos (presencial e online, usando esse servidor).
// Sem ele, o app sai só com o modo presencial.
import { execSync } from 'node:child_process';

const server = (process.env.VITE_SERVER_URL ?? '').trim().replace(/\/+$/, '');
if (server && !/^https:\/\//.test(server)) {
  console.error('VITE_SERVER_URL precisa começar com https:// (a Apple bloqueia http sem criptografia).');
  process.exit(1);
}
const env = { ...process.env, VITE_SERVER_URL: server };
if (!server) {
  env.VITE_STANDALONE = '1';
  console.warn('\n⚠️  Sem VITE_SERVER_URL: o app vai sair só com o modo presencial.\n');
} else {
  console.log(`\nModo online usando o servidor ${server}\n`);
}
execSync('npx vite build --outDir dist/app', { stdio: 'inherit', env });
execSync('npx cap sync ios', { stdio: 'inherit', env });
console.log('\n✅ Pronto. Abra o projeto no Xcode com: npx cap open ios\n');
