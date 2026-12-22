import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource-variable/bricolage-grotesque/index.css';

export const C = {off: '#F6F1E7', azul: '#1F4BD8', noite: '#0E2470', suave: '#6A7BB5'};
const F = '"Bricolage Grotesque Variable", sans-serif';
const FPS = 30;
const f = (s: number) => Math.round(s * FPS);

// Trechos do vídeo editado (segundos) e o que cada um demonstra.
// O bruto-sync.mp4 usa a mesma linha do tempo, então os dois lados falam juntos.
type Trecho = {de: number; ate: number; antes: string; depois: string; grande?: boolean};
const TRECHOS: Trecho[] = [
  {de: 0, ate: 3.6, antes: 'Direto da câmera', depois: 'Título que prende na abertura'},
  {de: 11.45, ate: 14.1, antes: '1:45', depois: '1:17', grande: true},
  {de: 14.25, ate: 17.4, antes: 'Só a explicação', depois: 'A ideia vira imagem'},
  {de: 18.25, ate: 22.9, antes: 'Só a fala', depois: 'Palavras‑chave na tela'},
  {de: 31.8, ate: 35.4, antes: 'O mesmo plano', depois: 'Cenas que organizam'},
  {de: 46.6, ate: 49.8, antes: 'Sem apoio visual', depois: 'Ilustrações animadas'},
];
const SOM = {bruto: [86.8, 89.5], editado: [63.9, 66.3]};
const CORTINA = {de: 69.55, ate: 73.1};
const FIM = f(3.4);

let acc = 0;
const LISTA = TRECHOS.map((t) => { const ini = acc; const dur = f(t.ate - t.de); acc += dur; return {...t, ini, dur}; });
const SOM_INI = acc;
const SOM_A = f(SOM.bruto[1] - SOM.bruto[0]);
const SOM_B = f(SOM.editado[1] - SOM.editado[0]);
const CORT_INI = SOM_INI + SOM_A + SOM_B;
const CORT_DUR = f(CORTINA.ate - CORTINA.de);
const FIM_INI = CORT_INI + CORT_DUR;
export const TOTAL = FIM_INI + FIM;

const PW = 492, PH = 875, PY = 500, LX = 24, RX = 564;
const suave = Easing.bezier(0.22, 1, 0.36, 1);
const io = Easing.bezier(0.7, 0, 0.2, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const bordas = (dur: number, v = 1) => (fr: number) => interpolate(fr, [0, 2, dur - 2, dur], [0, v, v, 0], clamp);

const cobre: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', display: 'block'};
const V: React.FC<{src: string; de: number; vel?: number}> = ({src, de, vel = 1}) => (
  <OffthreadVideo src={staticFile(src)} startFrom={f(de)} playbackRate={vel} muted style={cobre} />
);

const Painel: React.FC<{lado: 'e' | 'd'; children: React.ReactNode; apagado?: number}> = ({lado, children, apagado = 0}) => (
  <div style={{position: 'absolute', left: lado === 'e' ? LX : RX, top: PY, width: PW, height: PH, borderRadius: 28, overflow: 'hidden', opacity: 1 - apagado * 0.62}}>
    {children}
  </div>
);

const Metades: React.FC = () => (
  <>
    <AbsoluteFill style={{background: C.off}} />
    <div style={{position: 'absolute', left: 540, top: 0, width: 540, height: 1920, background: C.azul}} />
  </>
);

const Cabecalho: React.FC = () => {
  const st = (x: number, cor: string): React.CSSProperties => ({position: 'absolute', left: x, width: PW, top: 328, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 124, lineHeight: 1.1, letterSpacing: '-0.035em', color: cor});
  return (<><div style={st(LX, C.azul)}>Antes</div><div style={st(RX, C.off)}>Depois</div></>);
};

const Legenda: React.FC<{lado: 'e' | 'd'; txt: string; grande?: boolean; sub?: string}> = ({lado, txt, grande, sub}) => {
  const fr = useCurrentFrame();
  const p = interpolate(fr, [lado === 'e' ? 0 : 3, lado === 'e' ? 12 : 15], [0, 1], {...clamp, easing: suave});
  return (
    <div style={{position: 'absolute', left: lado === 'e' ? LX : RX, width: PW, top: PY + PH + 32, textAlign: 'center', fontFamily: F, color: lado === 'e' ? C.noite : C.off, opacity: p, transform: `translateY(${(1 - p) * 26}px)`}}>
      <div style={{fontWeight: 700, fontSize: grande ? 132 : 54, lineHeight: grande ? 1 : 1.12, letterSpacing: grande ? '-0.03em' : '-0.02em', fontVariantNumeric: 'tabular-nums', textWrap: 'balance', padding: '0 12px'} as React.CSSProperties}>{txt}</div>
      {sub ? <div style={{fontWeight: 500, fontSize: 42, lineHeight: 1.2, marginTop: 8}}>{sub}</div> : null}
    </div>
  );
};

const LadoALado: React.FC<{t: (typeof LISTA)[number]; primeiro: boolean}> = ({t, primeiro}) => {
  const fr = useCurrentFrame();
  const z = primeiro ? 1 : interpolate(fr, [0, 14], [1.07, 1], {...clamp, easing: suave});
  return (
    <>
      <Painel lado="e"><V src="bruto-sync.mp4" de={t.de} /></Painel>
      <Painel lado="d"><div style={{width: '100%', height: '100%', transform: `scale(${z})`}}><V src="editado.mp4" de={t.de} /></div></Painel>
      <Legenda lado="e" txt={t.antes} grande={t.grande} sub={t.grande ? 'de gravação' : undefined} />
      <Legenda lado="d" txt={t.depois} grande={t.grande} sub={t.grande ? 'no ritmo certo' : undefined} />
      <Audio src={staticFile('editado.mp4')} startFrom={f(t.de)} volume={bordas(t.dur)} />
    </>
  );
};

// Barras que se mexem no lado que está tocando
const Onda: React.FC<{lado: 'e' | 'd'; ativo: boolean}> = ({lado, ativo}) => {
  const fr = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: lado === 'e' ? LX : RX, width: PW, top: PY + PH + 116, height: 96, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 9}}>
      {Array.from({length: 17}, (_, i) => {
        const env = Math.sin(((i + 1) / 18) * Math.PI);
        const amp = lado === 'e' ? 0.32 : 1;
        const h = ativo ? 10 + 86 * amp * env * (0.35 + 0.65 * Math.abs(Math.sin(fr * 0.33 + i * 1.7) * Math.cos(fr * 0.17 + i))) : 10;
        return <div key={i} style={{width: 11, height: h, borderRadius: 6, background: lado === 'e' ? C.azul : C.off}} />;
      })}
    </div>
  );
};

const Som: React.FC = () => {
  const fr = useCurrentFrame();
  const p = interpolate(fr, [SOM_A - 4, SOM_A + 4], [0, 1], clamp);
  const entra = interpolate(fr, [0, 6], [0, 1], clamp);
  return (
    <>
      <Painel lado="e" apagado={p}>
        <Sequence durationInFrames={SOM_A} layout="none"><V src="bruto.mp4" de={SOM.bruto[0]} /></Sequence>
        <Sequence from={SOM_A} layout="none"><V src="bruto-sync.mp4" de={SOM.editado[0]} /></Sequence>
      </Painel>
      <Painel lado="d" apagado={(1 - p) * entra}>
        <Sequence durationInFrames={SOM_A} layout="none"><V src="editado.mp4" de={SOM.editado[0]} vel={SOM_B / SOM_A} /></Sequence>
        <Sequence from={SOM_A} layout="none"><V src="editado.mp4" de={SOM.editado[0]} /></Sequence>
      </Painel>
      <Legenda lado="e" txt="Som original" />
      <Legenda lado="d" txt="Som tratado" />
      <Onda lado="e" ativo={fr < SOM_A} />
      <Onda lado="d" ativo={fr >= SOM_A} />
      <Sequence durationInFrames={SOM_A} layout="none"><Audio src={staticFile('bruto.mp4')} startFrom={f(SOM.bruto[0])} volume={bordas(SOM_A)} /></Sequence>
      <Sequence from={SOM_A} layout="none"><Audio src={staticFile('editado.mp4')} startFrom={f(SOM.editado[0])} volume={bordas(SOM_B)} /></Sequence>
    </>
  );
};

// Os dois painéis crescem até virar um quadro só, com a divisória correndo
const Cortina: React.FC = () => {
  const fr = useCurrentFrame();
  const g = interpolate(fr, [0, 16], [0, 1], {...clamp, easing: io});
  const x = interpolate(fr, [16, 42, 80, 96], [540, 930, 120, 0], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const caixa = (x0: number): React.CSSProperties => ({position: 'absolute', left: x0 * (1 - g), top: PY * (1 - g), width: PW + (1080 - PW) * g, height: PH + (1920 - PH) * g, borderRadius: 28 * (1 - g), overflow: 'hidden'});
  const rot = (lado: 'e' | 'd'): React.CSSProperties => ({position: 'absolute', top: 1500, [lado === 'e' ? 'left' : 'right']: 48, padding: '14px 34px 18px', borderRadius: 60, fontFamily: F, fontWeight: 700, fontSize: 56, lineHeight: 1.1, letterSpacing: '-0.02em', background: lado === 'e' ? C.off : C.azul, color: lado === 'e' ? C.azul : C.off, opacity: interpolate(fr, [12, 18], [0, 1], clamp)});
  return (
    <>
      <AbsoluteFill style={{clipPath: `inset(0 ${1080 - x}px 0 0)`}}>
        <div style={caixa(LX)}><V src="bruto-sync.mp4" de={CORTINA.de} /></div>
        <div style={rot('e')}>Antes</div>
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: `inset(0 0 0 ${x}px)`}}>
        <div style={caixa(RX)}><V src="editado.mp4" de={CORTINA.de} /></div>
        <div style={rot('d')}>Depois</div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: x - 5, top: 0, width: 10, height: 1920, background: C.off, opacity: interpolate(fr, [8, 16, 92, 96], [0, 1, 1, 0], clamp)}} />
      <Audio src={staticFile('editado.mp4')} startFrom={f(CORTINA.de)} volume={bordas(CORT_DUR)} />
    </>
  );
};

const Linha: React.FC<{d: number; children: React.ReactNode; style?: React.CSSProperties}> = ({d, children, style}) => {
  const fr = useCurrentFrame();
  const y = interpolate(fr, [d, d + 16], [110, 0], {...clamp, easing: suave});
  return <div style={{overflow: 'hidden', paddingBottom: 14, marginBottom: -14, ...style}}><div style={{transform: `translateY(${y}%)`}}>{children}</div></div>;
};

const Final: React.FC = () => {
  const fr = useCurrentFrame();
  const sobe = interpolate(fr, [0, 14], [1920, 0], {...clamp, easing: io});
  const bt = interpolate(fr, [26, 40], [0, 1], {...clamp, easing: suave});
  return (
    <AbsoluteFill style={{background: C.azul, transform: `translateY(${sobe}px)`, fontFamily: F, color: C.off, justifyContent: 'center', padding: '0 84px 120px'}}>
      <div style={{fontWeight: 800, fontSize: 158, lineHeight: 1, letterSpacing: '-0.04em'}}>
        <Linha d={8}>O próximo</Linha><Linha d={11}>“depois”</Linha><Linha d={14}>pode ser</Linha><Linha d={17}>o seu.</Linha>
      </div>
      <div style={{marginTop: 72, alignSelf: 'flex-start', background: C.off, color: C.azul, borderRadius: 80, padding: '28px 50px 38px', fontWeight: 800, fontSize: 92, lineHeight: 1.1, letterSpacing: '-0.02em', opacity: bt, transform: `translateY(${(1 - bt) * 30}px)`}}>@gabilimaeditora</div>
      <div style={{marginTop: 34, fontWeight: 600, fontSize: 58, lineHeight: 1.1, letterSpacing: '-0.02em', opacity: bt}}>Me chama no direct</div>
    </AbsoluteFill>
  );
};

export const AntesDepois: React.FC = () => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.off}}>
      {fr < FIM_INI ? <><Metades /><Cabecalho /></> : null}
      {LISTA.map((t, i) => <Sequence key={i} from={t.ini} durationInFrames={t.dur}><LadoALado t={t} primeiro={i === 0} /></Sequence>)}
      <Sequence from={SOM_INI} durationInFrames={SOM_A + SOM_B}><Som /></Sequence>
      <Sequence from={CORT_INI} durationInFrames={CORT_DUR + 14}><Cortina /></Sequence>
      <Sequence from={FIM_INI} durationInFrames={FIM}><Final /></Sequence>
      {[CORT_INI, FIM_INI].map((q) => <Sequence key={q} from={q - 3} layout="none"><Audio src={staticFile('whoosh.wav')} volume={0.5} /></Sequence>)}
      <Sequence from={FIM_INI + 8} layout="none"><Audio src={staticFile('toque.wav')} volume={0.7} /></Sequence>
    </AbsoluteFill>
  );
};
