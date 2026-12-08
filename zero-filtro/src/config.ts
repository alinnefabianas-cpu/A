/** Configuração de build (variáveis VITE_* definidas na hora do build). */

/** Servidor do modo online. Vazio = o próprio site (versão web publicada no Render). */
export const SERVER_URL = (import.meta.env.VITE_SERVER_URL ?? '').replace(/\/+$/, '');

/** Sem servidor: só o modo presencial (versão de teste e app sem servidor configurado). */
export const LOCAL_ONLY = import.meta.env.VITE_STANDALONE === '1';

/** Onde caixas de confirmação do navegador são bloqueadas (página do claude.ai). */
export const NO_DIALOGS = import.meta.env.VITE_NO_DIALOGS === '1';

/** Endereço público usado nos links de convite e no QR code. */
export const PUBLIC_URL = SERVER_URL || location.origin;
