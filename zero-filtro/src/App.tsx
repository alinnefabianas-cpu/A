import { useCallback, useEffect, useState } from 'react';
import type { GameState } from '../shared/types.ts';
import { STANDALONE, Sheet, Toast } from './components/ui.tsx';
import { useOnline } from './online/useOnline.ts';
import { Home, ModeSelect } from './screens/Home.tsx';
import { LocalGame, LocalSetup, clearLocalGame, loadLocalGame } from './screens/Local.tsx';
import { OnlineEntry, OnlineGame } from './screens/Online.tsx';

type Screen = 'home' | 'mode' | 'online' | 'local-setup' | 'local';

const codeFromUrl = () => (new URLSearchParams(location.search).get('sala') ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);

export function App() {
  const [toast, setToast] = useState<string | null>(null);
  const notify = useCallback((m: string) => setToast(m), []);
  const online = useOnline(notify);
  const [urlCode] = useState(codeFromUrl);
  const [screen, setScreen] = useState<Screen>(() => (urlCode || online.session ? 'online' : 'home'));
  const [onlineInfo, setOnlineInfo] = useState(false);
  const [localGame, setLocalGame] = useState<GameState | null>(loadLocalGame);

  // mantém a URL com o código da sala (recarregar a página volta para a sala)
  useEffect(() => {
    const code = online.view?.code;
    const url = code ? `/?sala=${code}` : '/';
    if (STANDALONE) return;
    if (screen === 'online' && code && location.search !== `?sala=${code}`) history.replaceState(null, '', url);
    if (screen !== 'online' && location.search) history.replaceState(null, '', '/');
  }, [online.view?.code, screen]);

  // avisos do servidor (ex.: "Fulano saiu")
  useEffect(() => {
    if (online.view?.notice) setToast(online.view.notice);
  }, [online.view?.notice]);

  useEffect(() => {
    if (online.kicked) {
      setToast(online.kicked);
      online.clearKicked();
      setScreen('home');
    }
  }, [online.kicked, online]);

  const resume = [];
  if (online.session) resume.push({ label: `Voltar para a sala ${online.session.code}`, action: () => setScreen('online') });
  if (localGame) resume.push({ label: 'Continuar partida presencial', action: () => setScreen('local') });

  let content: React.ReactNode;
  switch (screen) {
    case 'home':
      content = <Home onPlay={() => setScreen('mode')} resume={resume} />;
      break;
    case 'mode':
      content = <ModeSelect onBack={() => setScreen('home')} onLocal={() => setScreen(localGame ? 'local' : 'local-setup')} onOnline={() => (STANDALONE ? setOnlineInfo(true) : setScreen('online'))} />;
      break;
    case 'online':
      if (online.session && online.view) {
        content = (
          <OnlineGame
            view={online.view}
            status={online.status}
            call={online.call}
            onLeave={async () => {
              await online.leave();
              setScreen('home');
            }}
          />
        );
      } else if (online.session) {
        content = (
          <main className="grid min-h-[100svh] place-items-center">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-white/10 border-t-acid" />
              <p className="mt-4 text-sm text-paper/60">Entrando na sala {online.session.code}…</p>
            </div>
          </main>
        );
      } else {
        content = <OnlineEntry initialCode={urlCode} status={online.status} onBack={() => setScreen('mode')} onEnter={online.enter} />;
      }
      break;
    case 'local-setup':
      content = (
        <LocalSetup
          onBack={() => setScreen('mode')}
          onStart={(s) => {
            setLocalGame(s);
            setScreen('local');
          }}
        />
      );
      break;
    case 'local':
      content = localGame ? (
        <LocalGame
          key={localGame.createdAt}
          initial={localGame}
          toast={notify}
          onExit={() => {
            setLocalGame(loadLocalGame());
            setScreen('home');
          }}
          onNewSetup={() => {
            clearLocalGame();
            setLocalGame(null);
            setScreen('local-setup');
          }}
        />
      ) : null;
      break;
  }

  return (
    <>
      {content}
      <Toast message={toast} onDone={() => setToast(null)} />
      <Sheet open={onlineInfo} onClose={() => setOnlineInfo(false)} title="Modo online">
        <p className="text-sm leading-relaxed text-paper/80">
          Esta é a versão de teste, que roda só no navegador. O modo online precisa do servidor do jogo publicado (por exemplo, no Render) para os celulares
          conversarem entre si. Enquanto isso, teste tudo no modo <b className="text-acid">Mesmo celular</b>.
        </p>
      </Sheet>
    </>
  );
}
