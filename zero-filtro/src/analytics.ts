/**
 * Estatísticas anônimas para o painel (/painel): acessos e partidas presenciais.
 * Não envia nomes. O identificador do aparelho é aleatório e muda todo dia,
 * então serve só para contar visitantes únicos do dia.
 */
import { Capacitor } from '@capacitor/core';
import { LOCAL_ONLY, SERVER_URL } from './config.ts';

export const API_BASE = SERVER_URL; // vazio = o próprio site

function dailyVisitor() {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const saved = JSON.parse(localStorage.getItem('zf-v') ?? 'null') as { d: string; id: string } | null;
    if (saved?.d === today) return saved.id;
    const id = Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 16);
    localStorage.setItem('zf-v', JSON.stringify({ d: today, id }));
    return id;
  } catch {
    return undefined;
  }
}

export function track(type: 'visit' | 'game_start' | 'game_finish', mode?: 'local') {
  if (LOCAL_ONLY) return;
  const body = JSON.stringify({ type, mode, visitor: dailyVisitor(), platform: Capacitor.isNativePlatform() ? 'ios' : 'web' });
  // text/plain evita a requisição prévia de CORS no app de iPhone
  fetch(`${API_BASE}/api/event`, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
}

export async function postJson<T = { ok: boolean; error?: string }>(path: string, data: unknown): Promise<T> {
  const r = await fetch(`${API_BASE}${path}`, { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'text/plain' } });
  return (await r.json().catch(() => ({ ok: false, error: 'Servidor indisponível.' }))) as T;
}
