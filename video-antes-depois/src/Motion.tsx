import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource-variable/bricolage-grotesque/standard.css';

// 120 bpm a 30 qps: 1 batida = 15 quadros. Cada cena começa numa batida (ver scripts/trilha.py).
const O = '#F6F1E7', A = '#1F4BD8', N = '#0E2470';
const B = 15;
const FF = '"Bricolage Grotesque Variable", sans-serif';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const out = Easing.bezier(0.16, 1, 0.3, 1);
const io = Easing.bezier(0.76, 0, 0.18, 1);
const mv = (fr: number, a: number, b: number, x: number, y: number, e = out) => interpolate(fr, [a, b], [x, y], {...cl, easing: e});
const mola = (fr: number, d = 0, damping = 11) => spring({frame: fr - d, fps: 30, config: {damping, stiffness: 190, mass: 0.7}});
const tx = (size: number, cor: string, wght = 800, wdth = 100): React.CSSProperties => ({
  fontFamily: FF, fontSize: size, color: cor, lineHeight: 1, letterSpacing: '-0.035em', whiteSpace: 'nowrap',
  fontWeight: wght, fontStretch: `${wdth}%`,
});
const Meio: React.FC<{children: React.ReactNode; y?: number}> = ({children, y = 0}) => (
  <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `translateY(${y}px)`}}>{children}</AbsoluteFill>
);

// 1. contagem: a tela esvazia junto com o tempo
const Contagem: React.FC = () => {
  const fr = useCurrentFrame();
  const p = interpolate(fr, [0, 57], [0, 1], cl);
  const num = (2 * (1 - p)).toFixed(1).replace('.', ',');
  const Camada = ({cor}: {cor: string}) => (
    <Meio y={-40}>
      <div style={tx(150, cor)}>Você tem</div>
      <div style={{...tx(620, cor, 800), fontVariantNumeric: 'tabular-nums', lineHeight: 0.95, transform: `scale(${1 + 0.05 * Math.exp(-(fr % B) / 4)})`}}>{num}</div>
      <div style={tx(150, cor)}>segundos</div>
    </Meio>
  );
  return (
    <AbsoluteFill style={{background: O}}>
      <Camada cor={A} />
      <AbsoluteFill style={{background: A, clipPath: `inset(${p * 100}% 0 0 0)`}}><Camada cor={O} /></AbsoluteFill>
    </AbsoluteFill>
  );
};

const Ficou: React.FC = () => {
  const fr = useCurrentFrame();
  if (fr < 30) return (
    <AbsoluteFill style={{background: O}}><Meio><div style={{...tx(330, A, 800, mv(fr, 0, 12, 75, 100)), transform: `scale(${mola(fr)})`}}>Ficou?</div></Meio></AbsoluteFill>
  );
  const q = fr - 30;
  const s = mv(q, 0, 9, 1.9, 1);
  return (
    <AbsoluteFill style={{background: A}}>
      <Meio><div style={{textAlign: 'center', transform: `scale(${s + q * 0.0012})`}}><div style={tx(225, O)}>Isso é</div><div style={tx(286, O)}>edição.</div></div></Meio>
    </AbsoluteFill>
  );
};

// 2. corte: as muletas são riscadas e somem da frase
const LINHAS: [string, number | null][] = [['então, é…', 15], ['edição', null], ['tipo assim,', 30], ['é ritmo.', null], ['né?', 45]];
const Corte: React.FC = () => {
  const fr = useCurrentFrame();
  const z = mv(fr, 53, 64, 1, 1.42);
  return (
    <AbsoluteFill style={{background: O}}>
      <Meio y={-90}>
        <div style={{transform: `scale(${z + Math.max(0, fr - 64) * 0.0015})`, textAlign: 'center'}}>
          {LINHAS.map(([t, d], i) => {
            const ent = mv(fr, i * 2, i * 2 + 9, 1, 0);
            const risco = d === null ? 0 : mv(fr, d, d + 4, 0, 1);
            const some = d === null ? 0 : mv(fr, d + 5, d + 12, 0, 1, io);
            return (
              <div key={i} style={{height: 184 * (1 - some), overflow: some > 0 ? 'hidden' : 'visible', opacity: 1 - some, transform: `translateX(${ent * (i % 2 ? 900 : -900)}px)`}}>
                <div style={{position: 'relative', display: 'inline-block', padding: '0 14px'}}>
                  <div style={{...tx(166, d === null ? A : N, d === null ? 800 : 400), lineHeight: '184px'}}>{t}</div>
                  <div style={{position: 'absolute', left: 0, top: 92, height: 16, width: `${risco * 100}%`, background: A}} />
                </div>
              </div>
            );
          })}
        </div>
      </Meio>
    </AbsoluteFill>
  );
};

// 3. ritmo: uma palavra por batida
const Ritmo: React.FC = () => {
  const fr = useCurrentFrame();
  const b = Math.min(4, Math.floor(fr / B));
  const q = fr - b * B;
  const claro = b % 2 === 1;
  const bg = claro ? O : A, cor = claro ? A : O;
  const pop = mv(q, 0, 7, 0, 1);
  let c: React.ReactNode = null;
  if (b === 0) c = (<Meio y={-90}><div style={{position: 'absolute', width: 900, height: 900, borderRadius: 900, background: O, transform: `scale(${mola(fr)})`}} /><div style={{...tx(285, A), position: 'absolute'}}>Cada</div></Meio>);
  if (b === 1) c = (<Meio y={-90}>
    {[0, 1].map((k) => <AbsoluteFill key={k} style={{alignItems: 'center', justifyContent: 'center', clipPath: k ? 'inset(50% 0 0 0)' : 'inset(0 0 50% 0)', transform: `translateX(${(k ? 1 : -1) * mv(q, 3, 9, 0, 70)}px)`}}><div style={tx(340, A)}>corte</div></AbsoluteFill>)}
  </Meio>);
  if (b === 2) c = (<Meio y={-90}><div style={{...tx(600, O), transform: `translateY(${interpolate(q, [0, 6, 9, 12], [-1300, 0, -46, 0], cl)}px)`}}>cai</div></Meio>);
  if (b === 3) c = (<Meio y={-90}>{[1, 2, 3].map((k) => <div key={k} style={{position: 'absolute', width: 1300, height: 1300, borderRadius: 1300, border: `26px solid ${A}`, transform: `scale(${Math.max(0, pop * k * 0.36)})`}} />)}<div style={{...tx(300, A), position: 'absolute', background: O, padding: '0 30px 40px', borderRadius: 60}}>na</div></Meio>);
  if (b === 4) {
    const h = q % B;
    c = (<Meio y={-90}><div style={{display: 'flex', alignItems: 'center', gap: 30, position: 'absolute'}}>{Array.from({length: 9}, (_, i) => <div key={i} style={{width: 90, borderRadius: 45, background: '#3D66E6', height: 160 + 900 * Math.abs(Math.sin(i * 1.9 + 1)) * Math.exp(-h / 9)}} />)}</div>
      <div style={{...tx(258, O), position: 'absolute', transform: `scale(${1 + 0.16 * Math.exp(-h / 4)})`}}>batida.</div></Meio>);
  }
  return <AbsoluteFill style={{background: bg}}>{c}</AbsoluteFill>;
};

// 4. legenda: a trilha fica muda e o texto segura a cena
const PAL: [string, number][][] = [[['Sem', 14], ['som?', 20]], [['A', 34], ['legenda', 37]], [['segura', 48], ['você.', 58]]];
const Legenda: React.FC = () => {
  const fr = useCurrentFrame();
  const x = mv(fr, 5, 12, 0, 1);
  const todos = PAL.flat().map((p) => p[1]);
  const atual = todos.filter((d) => fr >= d).pop();
  return (
    <AbsoluteFill style={{background: O}}>
      <Meio y={-90}>
        <svg width={330} height={300} viewBox="0 0 330 300" style={{transform: `scale(${mola(fr)})`, overflow: 'visible', marginBottom: 90}}>
          <path d="M30 105h65l85-75v240l-85-75H30z" fill={A} stroke={A} strokeWidth={24} strokeLinejoin="round" />
          <g stroke={A} strokeWidth={28} strokeLinecap="round"><path d="M228 105l80 90" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x} opacity={x > 0 ? 1 : 0} /><path d="M308 105l-80 90" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - mv(fr, 9, 16, 0, 1)} opacity={fr > 9 ? 1 : 0} /></g>
        </svg>
        {PAL.map((l, i) => (
          <div key={i} style={{display: 'flex', gap: 14, marginBottom: 14}}>
            {l.map(([t, d]) => {
              const on = d === atual;
              return <div key={t} style={{...tx(150, on ? O : A), background: on ? A : 'transparent', borderRadius: 34, padding: '6px 26px 34px', opacity: fr >= d ? 1 : 0, transform: `translateY(${mv(fr, d, d + 7, 50, 0)}px) rotate(${mv(fr, d, d + 7, i % 2 ? 4 : -4, 0)}deg)`}}>{t}</div>;
            })}
          </div>
        ))}
      </Meio>
    </AbsoluteFill>
  );
};

// 5. cor: a mesma cena, sem e com tratamento
const Paisagem: React.FC<{p: string[]; fr: number}> = ({p, fr}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
    <rect width={1080} height={1920} fill={p[0]} />
    <circle cx={700} cy={1085 - fr * 0.9} r={215} fill={p[1]} />
    <path d="M-100 1130Q200 820 520 1080T1200 960V1920H-100z" fill={p[2]} transform={`translate(${-fr * 0.5} 0)`} />
    <path d="M-100 1330Q320 1060 640 1290T1300 1190V1920H-100z" fill={p[3]} transform={`translate(${-fr} 0)`} />
    <path d="M-100 1500Q260 1330 660 1480T1300 1420V1920H-100z" fill={p[4]} transform={`translate(${-fr * 0.3} 0)`} />
  </svg>
);
const Cor: React.FC = () => {
  const fr = useCurrentFrame();
  const x = interpolate(fr, [0, 26, 40, 52, 66], [1080, 1080, 330, 330, -90], {...cl, easing: io});
  const T = ({cor, b}: {cor: string; b: string}) => (<div style={{position: 'absolute', top: 290, width: 1080, textAlign: 'center'}}><div style={tx(170, cor)}>A cor muda</div><div style={tx(290, cor)}>{b}</div></div>);
  return (
    <AbsoluteFill>
      <Paisagem fr={fr} p={['#C9C7C2', '#DAD8D3', '#B3B1AD', '#9C9A97', '#858381']} /><T cor="#6F6D6B" b="tudo." />
      <AbsoluteFill style={{clipPath: `inset(0 0 0 ${Math.max(0, x)}px)`}}><Paisagem fr={fr} p={[O, A, '#8FA8F2', '#4A6FE6', N]} /><T cor={A} b="tudo." /></AbsoluteFill>
      <div style={{position: 'absolute', left: x - 7, top: 0, width: 14, height: 1920, background: '#fff'}} />
      <div style={{position: 'absolute', left: x - 60, top: 1100, width: 120, height: 120, borderRadius: 60, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width={70} height={40} viewBox="0 0 70 40" fill="none" stroke={A} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L6 20l14 14M50 6l14 14-14 14" /></svg>
      </div>
    </AbsoluteFill>
  );
};

// 6. motion: letras elásticas e a curva de animação
const Movimento: React.FC = () => {
  const fr = useCurrentFrame();
  const desenha = mv(fr, 14, 34, 0, 1, io);
  const u = mv(fr, 30, 58, 0, 1, Easing.inOut(Easing.cubic));
  const P = [[110, 420], [470, 420], [390, 40], [750, 40]];
  const bz = (k: number) => (1 - u) ** 3 * P[0][k] + 3 * (1 - u) ** 2 * u * P[1][k] + 3 * (1 - u) * u * u * P[2][k] + u ** 3 * P[3][k];
  const alca = mv(fr, 22, 32, 0, 1);
  return (
    <AbsoluteFill style={{background: A}}>
      <Meio y={-110}>
        <div style={{display: 'flex'}}>
          {'Motion'.split('').map((l, i) => {
            const m = mola(fr, 2 + i * 3, 8);
            return <div key={i} style={{...tx(280, O, 500 + 300 * Math.abs(Math.sin(fr * 0.12 - i * 0.6)), 100), transform: `translateY(${(1 - m) * 700 + Math.sin(fr * 0.2 - i * 0.7) * 16}px) rotate(${(1 - m) * (i % 2 ? 50 : -50)}deg)`}}>{l}</div>;
          })}
        </div>
        <svg width={860} height={460} viewBox="0 0 860 460" style={{overflow: 'visible', margin: '70px 0 60px'}} fill="none">
          <path d="M110 420C470 420 390 40 750 40" stroke={O} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - desenha} opacity={desenha > 0 ? 1 : 0} />
          <g opacity={alca} stroke={O} strokeWidth={6}><path d={`M110 420h${360 * alca}M750 40h${-360 * alca}`} /><circle cx={110 + 360 * alca} cy={420} r={17} fill={A} /><circle cx={750 - 360 * alca} cy={40} r={17} fill={A} /></g>
          <g transform={`translate(${bz(0)} ${bz(1)}) rotate(${u * 270}) scale(${mola(fr, 24)})`}><rect x={-52} y={-52} width={104} height={104} rx={52 - 40 * u} fill={O} /></g>
        </svg>
        <div style={{...tx(130, O), opacity: mv(fr, 44, 50, 0, 1), transform: `translateY(${mv(fr, 44, 54, 60, 0)}px)`}}>dá vida à ideia.</div>
      </Meio>
    </AbsoluteFill>
  );
};

const NOMES = ['Corte', 'Ritmo', 'Legenda', 'Cor', 'Motion'];
const Resumo: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: O, justifyContent: 'center', paddingBottom: 100}}>
      {NOMES.map((n, i) => {
        const d = i * 8, p = mv(fr, d, d + 8, 0, 1);
        return <div key={n} style={{height: 262, opacity: fr >= d ? 1 : 0, background: i % 2 ? A : O, transform: `translateX(${(1 - p) * (i % 2 ? 1080 : -1080)}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{...tx(236, i % 2 ? O : A), paddingBottom: 34}}>{n}</div></div>;
      })}
    </AbsoluteFill>
  );
};

const Fim: React.FC = () => {
  const fr = useCurrentFrame();
  const L = ({d, t}: {d: number; t: string}) => (<div style={{overflow: 'hidden', paddingBottom: 40, marginBottom: -30}}><div style={{...tx(174, O), transform: `translateY(${mv(fr, d, d + 12, 125, 0)}%)`}}>{t}</div></div>);
  const m = mola(fr, 60, 12);
  return (
    <AbsoluteFill style={{background: A}}>
      <Meio y={-60}>
        <div><L d={2} t="Você grava." /><L d={30} t="Eu edito." /></div>
        <div style={{marginTop: 100, background: O, borderRadius: 90, padding: '30px 50px 44px', transform: `scale(${m * (1 + 0.025 * Math.sin(Math.max(0, fr - 75) * 0.21))})`}}><div style={tx(98, A)}>@gabilimaeditora</div></div>
        <div style={{...tx(68, O, 600), letterSpacing: '-0.02em', marginTop: 48, opacity: mv(fr, 72, 80, 0, 1), transform: `translateY(${mv(fr, 72, 84, 40, 0)}px)`}}>Me chama no direct</div>
      </Meio>
    </AbsoluteFill>
  );
};

// linha do tempo: o clipe da cena atual abre e mostra o nome
const Timeline: React.FC = () => {
  const fr = useCurrentFrame() - 120;
  const ent = mv(fr, 0, 12, 260, 0);
  const cena = Math.min(4, Math.floor(fr / 90));
  const b = Math.min(4, Math.floor((fr - 90) / B));
  const azul = cena === 4 || (cena === 1 && b % 2 === 0);
  const fundo = azul ? O : cena === 3 ? '#FFFFFF' : A;
  const dentro = azul || cena === 3 ? A : O;
  const pesos = NOMES.map((_, i) => interpolate(fr, [i * 90 - 3, i * 90 + 6, (i + 1) * 90 - 3, (i + 1) * 90 + 6], [1, 4, 4, i === 4 ? 4 : 1], cl));
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 1490, height: 104, display: 'flex', gap: 12, transform: `translateY(${ent}px)`, opacity: mv(fr, 0, 6, 0, 1)}}>
      {NOMES.map((n, i) => {
        const on = i === cena;
        return (
          <div key={n} style={{flex: pesos[i], position: 'relative', borderRadius: 24, overflow: 'hidden', border: `6px solid ${fundo}`, background: i < cena ? fundo : 'transparent'}}>
            {on ? <><div style={{position: 'absolute', inset: 0, background: fundo}} /><div style={{...tx(56, dentro, 700), letterSpacing: '-0.02em', position: 'absolute', left: 28, top: 13}}>{n}</div>
              <div style={{position: 'absolute', top: 0, bottom: 0, left: 0, width: `${((fr - i * 90) / 90) * 100}%`, background: dentro, opacity: 0.24}} /></> : null}
          </div>
        );
      })}
    </div>
  );
};

// cada cena entra recortando a anterior, de uma direção diferente
const CENAS: {C: React.FC; de: number; ate: number; via?: 'e' | 'd' | 'b' | 'o'}[] = [
  {C: Contagem, de: 0, ate: 60}, {C: Ficou, de: 60, ate: 120}, {C: Corte, de: 120, ate: 210, via: 'b'}, {C: Ritmo, de: 210, ate: 300, via: 'e'},
  {C: Legenda, de: 300, ate: 390, via: 'o'}, {C: Cor, de: 390, ate: 480, via: 'd'}, {C: Movimento, de: 480, ate: 570, via: 'b'},
  {C: Resumo, de: 570, ate: 630}, {C: Fim, de: 630, ate: 780, via: 'o'},
];
const Entrada: React.FC<{via?: string; children: React.ReactNode}> = ({via, children}) => {
  const p = mv(useCurrentFrame(), -1, 7, 100, 0);
  const c = !via || p <= 0 ? undefined : via === 'o' ? `circle(${(100 - p) * 1.1}% at 50% 48%)` : via === 'b' ? `inset(${p}% 0 0 0)` : via === 'e' ? `inset(0 ${p}% 0 0)` : `inset(0 0 0 ${p}%)`;
  return <AbsoluteFill style={{clipPath: c}}>{children}</AbsoluteFill>;
};

export const MOTION_TOTAL = 780;
export const Motion: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: O}}>
      {CENAS.map(({C, de, ate, via}, i) => (
        <Sequence key={de} from={de} durationInFrames={ate - de + (CENAS[i + 1]?.via ? 8 : 0)}><Entrada via={via}><C /></Entrada></Sequence>
      ))}
      {fr >= 120 && fr < 570 ? <Timeline /> : null}
      <Audio src={staticFile('trilha.wav')} />
    </AbsoluteFill>
  );
};
