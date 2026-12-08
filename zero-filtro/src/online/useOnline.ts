import { useCallback, useEffect, useRef, useState } from 'react';
import { io, type Socket } from 'socket.io-client';
import type { PublicView } from '../../shared/types.ts';
import { LOCAL_ONLY, SERVER_URL } from '../config.ts';
import { registerTexts } from '../components/ui.tsx';

const SESSION_KEY = 'zf-session';

export interface Session {
  code: string;
  playerId: string;
  token: string;
}

export const loadSession = (): Session | null => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null');
  } catch {
    return null;
  }
};
const saveSession = (s: Session | null) => {
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    /* indisponível */
  }
};

let socketSingleton: Socket | null = null;
function getSocket() {
  socketSingleton ??= io(SERVER_URL || undefined, {
    autoConnect: !LOCAL_ONLY,
    transports: ['websocket', 'polling'], reconnection: true, reconnectionDelay: 500, reconnectionDelayMax: 3000 });
  return socketSingleton;
}

export type ConnStatus = 'connecting' | 'online' | 'offline';

/**
 * Conexão em tempo real com o servidor. Guarda a sessão no aparelho para
 * reconectar automaticamente (recarregar página, sinal caiu, tela bloqueou).
 */
export function useOnline(onError: (msg: string) => void) {
  const socket = useRef(getSocket()).current;
  const [view, setView] = useState<PublicView | null>(null);
  const [status, setStatus] = useState<ConnStatus>(socket.connected ? 'online' : 'connecting');
  const [session, setSession] = useState<Session | null>(loadSession);
  const [kicked, setKicked] = useState<string | null>(null);
  const sessionRef = useRef(session);
  sessionRef.current = session;
  const errRef = useRef(onError);
  errRef.current = onError;

  const rejoin = useCallback(() => {
    const s = sessionRef.current;
    if (!s) return;
    socket.emit('room:rejoin', s, (r: { ok: boolean; error?: string }) => {
      if (!r.ok) {
        saveSession(null);
        setSession(null);
        setView(null);
        errRef.current(r.error ?? 'Não foi possível voltar para a sala.');
      }
    });
  }, [socket]);

  useEffect(() => {
    const onConnect = () => {
      setStatus('online');
      rejoin();
    };
    const onDisconnect = () => setStatus('offline');
    const onState = (v: PublicView) => {
      registerTexts(v.texts);
      setView(v);
    };
    const onKicked = ({ reason }: { reason: string }) => {
      saveSession(null);
      setSession(null);
      setView(null);
      setKicked(reason);
    };
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('connect_error', onDisconnect);
    socket.on('state', onState);
    socket.on('kicked', onKicked);
    if (socket.connected) rejoin();
    // celular voltou do bloqueio de tela: força reconexão rápida
    const onVisible = () => {
      if (document.visibilityState === 'visible' && !socket.connected) socket.connect();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('connect_error', onDisconnect);
      socket.off('state', onState);
      socket.off('kicked', onKicked);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [socket, rejoin]);

  const call = useCallback(
    <T extends object = object>(event: string, payload: unknown = {}): Promise<({ ok: true } & T) | null> =>
      new Promise((resolve) => {
        if (!socket.connected) {
          errRef.current('Sem conexão. Tentando reconectar…');
          return resolve(null);
        }
        socket.timeout(8000).emit(event, payload, (err: unknown, r: any) => {
          if (err) {
            errRef.current('O servidor demorou para responder.');
            return resolve(null);
          }
          if (!r?.ok) {
            errRef.current(r?.error ?? 'Algo deu errado.');
            return resolve(null);
          }
          resolve(r);
        });
      }),
    [socket],
  );

  const enter = useCallback(
    async (kind: 'create' | 'join', data: { name: string; avatar: number; code?: string }) => {
      const r = await call<Session>(kind === 'create' ? 'room:create' : 'room:join', data);
      if (r) {
        const s = { code: r.code, playerId: r.playerId, token: r.token };
        saveSession(s);
        setSession(s);
        setKicked(null);
      }
      return !!r;
    },
    [call],
  );

  const leave = useCallback(async () => {
    await call('room:leave');
    saveSession(null);
    setSession(null);
    setView(null);
  }, [call]);

  return { view: session ? view : null, status, session, kicked, clearKicked: () => setKicked(null), call, enter, leave };
}
