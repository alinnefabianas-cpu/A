import { createGameServer } from './app.ts';

const port = Number(process.env.PORT ?? 3001);
const server = createGameServer();

server.http.listen(port, () => {
  console.log(`🃏 Zero Filtro rodando em http://localhost:${port}`);
});

const shutdown = async () => {
  await server.close();
  process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
