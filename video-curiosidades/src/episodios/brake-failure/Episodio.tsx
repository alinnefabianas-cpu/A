// Episódio (EN): o que fazer se o freio falhar na estrada.
// Fontes: AAA, NHTSA, Bridgestone/Firestone driver safety, guias de autoescola (DMV handbooks).
// Passos recomendados: tirar o pé do acelerador e ligar o pisca-alerta; bombear o pedal (pode recuperar pressão);
// reduzir a marcha (freio-motor); puxar o freio de mão devagar (puxar de vez pode travar as rodas e rodar o carro);
// procurar subida ou rampa de escape; em último caso, raspar o carro no guard-rail para perder velocidade.
// ESTILO RICKS CLIPS v2: cortes a cada palavra-chave, zoom-soco em cada corte, ícones animados, close no rosto com
// emoção (olhos vermelhos, gelo), tremores, velocímetro na tela; legenda pequena e branca; sem placas.
import React from 'react';
import {AbsoluteFill, Loop, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {Personagem, CONTORNO} from '../../Personagem';
import {Sfx} from '../../Video';
import {DefEpisodio, PropsCena} from '../../Episodio';
import {VozJson, montarCenas} from '../../roteiro';
import {clamp} from '../comum';
import voz from './voz.json';

export const FALAS = [
	'If your brakes ever fail on the highway, your first instinct will make it worse.',
	"You'll stomp the pedal, freeze up, and yank the wheel. At seventy miles an hour, that's how you lose control.",
	'So first, take your foot off the gas, and turn on your hazard lights.',
	"Then pump the brake pedal, hard and fast. Sometimes that's enough to bring the pressure back.",
	'Nothing? Shift into a lower gear. The engine will start slowing you down on its own.',
	'Now pull the emergency brake. But slowly. Yank it, and you could spin out.',
	"Steer toward anything uphill. And if you see a runaway truck ramp, take it. That's exactly what it's for.",
	'Still too fast? As a last resort, scrape the side of the car along the guardrail. The friction will slow you down.',
	"You'll lose some paint. But you'll keep your life.",
	'And now you know more than most drivers on the road.',
];

// ---------- fundo 3D ----------
const CLIPE: Record<string, number> = {A: 6, B: 4, C: 4, D: 4, G: 5, H: 4};
const LOOP = new Set(['A', 'D', 'H']);
const MOTORISTA = {roupa: 'passageiro' as const, cor: '#3f6fb0', cabelo: '#3a2a1a'};

const Video3D: React.FC<{shot: string; dur: number; vel?: number; desfoque?: number; inicio?: number}> = ({shot, dur, vel = 1, desfoque = 0, inicio = 0}) => {
	const src = staticFile(`road3d/${shot}.mp4`);
	const estilo: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', filter: desfoque ? `blur(${desfoque}px) brightness(0.85)` : undefined};
	if (LOOP.has(shot)) {
		const per = Math.round((CLIPE[shot] * 30) / vel);
		return <Loop durationInFrames={per}><OffthreadVideo src={src} muted playbackRate={vel} startFrom={Math.round(inicio * 30)} style={estilo} /></Loop>;
	}
	const rate = Math.min(vel, (CLIPE[shot] - inicio) / ((dur + 20) / 30));
	return <OffthreadVideo src={src} muted playbackRate={Math.max(0.35, rate)} startFrom={Math.round(inicio * 30)} style={estilo} />;
};

// troca de fundo em cada corte (lista de [frame, shot, opções])
type Corte = {t: number; shot: string; vel?: number; desfoque?: number; inicio?: number};
const Fundos: React.FC<{cortes: Corte[]; dur: number}> = ({cortes, dur}) => (
	<>
		{cortes.map((c, i) => {
			const ini = Math.max(0, c.t), fim = i < cortes.length - 1 ? Math.max(ini + 1, cortes[i + 1].t) : dur + 30;
			return (
				<Sequence key={i} from={ini} durationInFrames={fim - ini} layout="none">
					<AbsoluteFill><Video3D shot={c.shot} dur={fim - ini} vel={c.vel} desfoque={c.desfoque} inicio={c.inicio} /></AbsoluteFill>
				</Sequence>
			);
		})}
	</>
);

// zoom-soco + tremor + inclinação, aplicado a tudo (fundo e desenhos)
const Quadro: React.FC<{socos: number[]; tremor?: number; giro?: number; children: React.ReactNode}> = ({socos, tremor = 0, giro = 0, children}) => {
	const f = useCurrentFrame();
	const ult = socos.filter((t) => f >= t).pop();
	const s = ult === undefined ? 1 : 1 + 0.12 * Math.exp(-(f - ult) / 4);
	const dx = tremor ? Math.sin(f * 2.3) * tremor : 0, dy = tremor ? Math.cos(f * 3.1) * tremor : 0;
	return <AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px) scale(${s}) rotate(${giro}deg)`}}>{children}</AbsoluteFill>;
};

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
	<AbsoluteFill><svg viewBox="0 0 1080 1920" width="100%" height="100%">{children}</svg></AbsoluteFill>
);

const fase = (f: number, ts: number[]) => ts.filter((t) => f >= t).length; // 0 antes do 1º corte
const popK = (f: number, t: number) => interpolate(f, [t, t + 5, t + 9], [0, 1.18, 1], clamp);

// ---------- elementos ----------
const Painel: React.FC<{giro?: number; mph?: number; alerta?: boolean; pisca?: boolean}> = ({giro = 0, mph, alerta, pisca}) => {
	const f = useCurrentFrame();
	const g = giro + Math.sin(f / 37) * 2;
	const on = Math.floor(f / 8) % 2 === 0;
	return (
		<g>
			<path d="M0 0 H1080 V70 Q540 110 0 70Z" fill="#1e2228" />
			<path d="M0 0 L130 0 L40 1500 L0 1500Z" fill="#1e2228" />
			<path d="M1080 0 L950 0 L1040 1500 L1080 1500Z" fill="#1e2228" />
			<path d="M0 1480 Q540 1400 1080 1480 L1080 1920 L0 1920Z" fill="#2b3038" stroke={CONTORNO} strokeWidth={8} />
			{alerta && <g transform="translate(200, 1500)"><circle r={36} fill={on ? '#e8262f' : '#5a1a1a'} stroke={CONTORNO} strokeWidth={5} /><text y={14} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={44} fill="#fff">!</text></g>}
			{pisca && <g transform="translate(880, 1500)"><path d="M0 -36 L36 28 L-36 28Z" fill={on ? '#ff8a00' : '#4a2a00'} stroke={CONTORNO} strokeWidth={5} /></g>}
			{mph !== undefined && <text x={540} y={1460} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={46} fill="#9fe8ff">{Math.round(mph)} MPH</text>}
			<g transform={`translate(540, 1760) rotate(${g})`}>
				<circle r={330} fill="none" stroke="#14161a" strokeWidth={62} />
				<path d="M-300 30 L-90 60 L90 60 L300 30" stroke="#14161a" strokeWidth={56} fill="none" />
				<circle r={110} fill="#22262c" stroke={CONTORNO} strokeWidth={8} />
				{[-1, 1].map((s) => (
					<g key={s} transform={`translate(${s * 300}, -150)`}>
						<path d={`M${s * 40} 160 Q${s * 80} 260 ${s * 60} 420`} stroke="#3f6fb0" strokeWidth={70} fill="none" strokeLinecap="round" />
						<circle r={58} fill="#fff" stroke={CONTORNO} strokeWidth={9} />
					</g>
				))}
			</g>
		</g>
	);
};

const Velocimetro: React.FC<{x: number; y: number; s: number; mph: number}> = ({x, y, s, mph}) => {
	const a = interpolate(mph, [0, 120], [-120, 120], clamp);
	return (
		<g transform={`translate(${x}, ${y}) scale(${s})`}>
			<circle r={170} fill="#111" stroke="#fff" strokeWidth={10} />
			<path d="M-147 85 A170 170 0 1 1 147 85" fill="none" stroke="#333" strokeWidth={22} transform="scale(0.8)" />
			<path d="M85 -147 A170 170 0 0 1 147 85" fill="none" stroke="#e8262f" strokeWidth={22} transform="scale(0.8)" />
			{Array.from({length: 13}).map((_, i) => <line key={i} x1={0} y1={-150} x2={0} y2={-125} stroke="#fff" strokeWidth={6} transform={`rotate(${-120 + i * 20})`} />)}
			<g transform={`rotate(${a})`}><path d="M-9 10 L0 -140 L9 10Z" fill="#ff3b30" /></g>
			<circle r={20} fill="#fff" />
			<text y={95} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={64} fill="#fff">{Math.round(mph)}</text>
			<text y={130} textAnchor="middle" fontFamily="Nunito" fontWeight={800} fontSize={28} fill="#aaa">MPH</text>
		</g>
	);
};

const Pedal: React.FC<{x: number; y: number; s: number; aperto: number; freio?: boolean; xis?: boolean}> = ({x, y, s, aperto, freio = true, xis}) => (
	<g transform={`translate(${x}, ${y}) scale(${s})`}>
		<rect x={-20} y={-260} width={40} height={200} fill="#555" stroke={CONTORNO} strokeWidth={8} transform={`rotate(${aperto * 18}, 0, -260)`} />
		<g transform={`translate(0, ${aperto * 40}) rotate(${aperto * 18})`}>
			<rect x={freio ? -110 : -55} y={-80} width={freio ? 220 : 110} height={freio ? 130 : 190} rx={22} fill="#2a2a2a" stroke={CONTORNO} strokeWidth={9} />
			{[0, 1, 2].map((i) => <rect key={i} x={freio ? -85 : -35} y={-55 + i * 35} width={freio ? 170 : 70} height={14} rx={6} fill="#444" />)}
		</g>
		<text y={130} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={50} fill="#fff" stroke="#000" strokeWidth={8} paintOrder="stroke">{freio ? 'BRAKE' : 'GAS'}</text>
		{xis && <g stroke="#e8262f" strokeWidth={30} strokeLinecap="round"><line x1={-150} y1={-150} x2={150} y2={110} /><line x1={150} y1={-150} x2={-150} y2={110} /></g>}
	</g>
);

const Cambio: React.FC<{x: number; y: number; s: number; marcha: number}> = ({x, y, s, marcha}) => {
	const pos: Record<number, [number, number]> = {1: [-100, -110], 2: [-100, 110], 3: [0, -110], 4: [0, 110], 5: [100, -110]};
	const [px, py] = pos[marcha];
	return (
		<g transform={`translate(${x}, ${y}) scale(${s})`}>
			<rect x={-180} y={-200} width={360} height={400} rx={40} fill="#222" stroke={CONTORNO} strokeWidth={10} />
			<path d="M-100 -110 V110 M0 -110 V110 M100 -110 V0 M-100 0 H100" stroke="#555" strokeWidth={26} strokeLinecap="round" fill="none" />
			{Object.entries(pos).map(([k, [qx, qy]]) => <text key={k} x={qx} y={qy + (qy < 0 ? -40 : 70)} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={44} fill={Number(k) === marcha ? '#5aff7a' : '#888'}>{k}</text>)}
			<circle cx={px} cy={py} r={58} fill="#111" stroke="#fff" strokeWidth={8} />
		</g>
	);
};

const FreioMao: React.FC<{x: number; y: number; s: number; puxa: number}> = ({x, y, s, puxa}) => (
	<g transform={`translate(${x}, ${y}) scale(${s})`}>
		<rect x={-140} y={20} width={280} height={90} rx={30} fill="#222" stroke={CONTORNO} strokeWidth={9} />
		<g transform={`rotate(${-puxa * 38}, -100, 40)`}>
			<rect x={-110} y={0} width={360} height={70} rx={35} fill="#333" stroke={CONTORNO} strokeWidth={9} />
			<rect x={170} y={8} width={70} height={54} rx={20} fill="#777" stroke={CONTORNO} strokeWidth={6} />
		</g>
	</g>
);

const Carrinho: React.FC<{x: number; y: number; s: number; giro: number; arranhado?: boolean}> = ({x, y, s, giro, arranhado}) => (
	<g transform={`translate(${x}, ${y}) scale(${s}) rotate(${giro})`}>
		<rect x={-90} y={-170} width={180} height={340} rx={50} fill="#e8392f" stroke={CONTORNO} strokeWidth={10} />
		<rect x={-70} y={-110} width={140} height={80} rx={16} fill="#9fd8ff" stroke={CONTORNO} strokeWidth={6} />
		<rect x={-70} y={60} width={140} height={60} rx={14} fill="#9fd8ff" stroke={CONTORNO} strokeWidth={6} />
		{[-1, 1].map((sx) => [-1, 1].map((sy) => <rect key={`${sx}${sy}`} x={sx * 100 - 18} y={sy * 110 - 34} width={36} height={68} rx={10} fill="#222" />))}
		{arranhado && [0, 1, 2, 3].map((i) => <line key={i} x1={86} y1={-120 + i * 70} x2={70} y2={-80 + i * 70} stroke="#ddd" strokeWidth={8} strokeLinecap="round" />)}
	</g>
);

const Faiscas: React.FC<{x: number; y: number; forca: number}> = ({x, y, forca}) => {
	const f = useCurrentFrame();
	return (
		<g>
			{Array.from({length: Math.round(28 * forca)}).map((_, i) => {
				const v = (i * 97 + f * 31) % 100 / 100;
				const ang = -2.4 + ((i * 53) % 100) / 100 * 1.6;
				const d = 60 + v * 380;
				return <line key={i} x1={x + Math.cos(ang) * d * 0.7} y1={y + Math.sin(ang) * d * 0.7} x2={x + Math.cos(ang) * d} y2={y + Math.sin(ang) * d} stroke={i % 3 ? '#ffd23f' : '#fff6c0'} strokeWidth={7 - v * 4} strokeLinecap="round" opacity={1 - v} />;
			})}
			<circle cx={x} cy={y} r={60 + Math.sin(f) * 10} fill="#fff3a0" opacity={0.6 * forca} />
		</g>
	);
};

const LinhasVelocidade: React.FC<{forca?: number}> = ({forca = 1}) => {
	const f = useCurrentFrame();
	return (
		<g opacity={0.55 * forca}>
			{Array.from({length: 22}).map((_, i) => {
				const ang = (i / 22) * Math.PI * 2;
				const r0 = 560 + ((f * 37 + i * 71) % 200);
				return <line key={i} x1={540 + Math.cos(ang) * r0} y1={900 + Math.sin(ang) * r0 * 1.3} x2={540 + Math.cos(ang) * (r0 + 260)} y2={900 + Math.sin(ang) * (r0 + 260) * 1.3} stroke="#fff" strokeWidth={6} strokeLinecap="round" />;
			})}
		</g>
	);
};

// close no rosto, com emoções extras: olhos vermelhos brilhando, gelo, suor, coração
type Emo = 'raiva' | 'gelo' | 'medo' | 'feliz' | 'esperanca' | 'bravo';
const Close: React.FC<{emo: Emo}> = ({emo}) => {
	const f = useCurrentFrame();
	const s = 2.2, x = 540, y = 900 + 560 * s;
	const exp = {raiva: 'bravo', gelo: 'assustado', medo: 'assustado', feliz: 'feliz', esperanca: 'pidao', bravo: 'bravo'}[emo] as 'bravo';
	return (
		<g>
			<defs><filter id="brilho" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter></defs>
			<Personagem x={x} y={y} escala={s} {...MOTORISTA} expressao={exp} semPernas bracoD={emo === 'feliz' ? 150 : 0} bracoE={emo === 'feliz' ? 150 : 0} cotoveloD={-30} cotoveloE={-30} />
			{emo === 'raiva' && [-1, 1].map((k) => (
				<g key={k}>
					<circle cx={x + k * 48 * s} cy={900 - 20 * s} r={30 * s} fill="#ff1a1a" filter="url(#brilho)" opacity={0.8 + 0.2 * Math.sin(f / 2)} />
					<circle cx={x + k * 48 * s} cy={900 - 20 * s} r={11 * s} fill="#ff4d4d" />
				</g>
			))}
			{emo === 'gelo' && (
				<g>
					<rect width={1080} height={1920} fill="#7fd0ff" opacity={0.28} />
					{Array.from({length: 10}).map((_, i) => <path key={i} d="M0 -26 L0 26 M-22 -13 L22 13 M-22 13 L22 -13" stroke="#fff" strokeWidth={6} strokeLinecap="round" transform={`translate(${(i * 211) % 1000 + 40}, ${(i * 337 + f * 3) % 1100 + 200})`} />)}
				</g>
			)}
			{(emo === 'medo' || emo === 'gelo') && <path d={`M${x + 140 * s} ${900 - 40 * s + ((f % 20) / 20) * 60} q16 28 0 40 q-16 -12 0 -40`} fill="#8fd0ff" stroke={CONTORNO} strokeWidth={5} />}
			{emo === 'feliz' && <path d="M540 480 C540 440 480 420 470 470 C460 520 540 560 540 580 C540 560 620 520 610 470 C600 420 540 440 540 480Z" fill="#ff4d6d" stroke={CONTORNO} strokeWidth={7} transform={`translate(540 520) scale(${1 + 0.08 * Math.sin(f / 3)}) translate(-540 -520)`} />}
			{emo === 'bravo' && <text x={x + 200} y={700} fontFamily="Nunito" fontWeight={900} fontSize={170} fill="#ffd23f" stroke={CONTORNO} strokeWidth={12} paintOrder="stroke">?</text>}
		</g>
	);
};

const XGrande: React.FC<{k: number}> = ({k}) => (
	<g transform={`translate(540, 820) scale(${k})`} stroke="#e8262f" strokeWidth={40} strokeLinecap="round">
		<line x1={-170} y1={-170} x2={170} y2={170} /><line x1={170} y1={-170} x2={-170} y2={170} />
	</g>
);

const Check: React.FC<{k: number}> = ({k}) => (
	<g transform={`translate(540, 820) scale(${k})`}>
		<circle r={170} fill="#5aff7a" stroke={CONTORNO} strokeWidth={12} />
		<path d="M-80 0 L-20 60 L90 -60" stroke="#fff" strokeWidth={36} fill="none" strokeLinecap="round" strokeLinejoin="round" />
	</g>
);

// ---------- cenas ----------
// 0 — "Se o freio falhar... seu instinto vai piorar"
const C0: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tFal = m('fail'), tIns = m('instinct');
	const ph = fase(f, [tFal, tIns]);
	return (
		<>
			<Quadro socos={[tFal, tIns]} tremor={ph >= 1 ? 6 : 0}>
				<Fundos dur={dur} cortes={[{t: 0, shot: 'A', vel: 1.6}, {t: tIns, shot: 'B', desfoque: 10}]} />
				<Svg>
					{ph < 2 && <><LinhasVelocidade /><Painel mph={72} alerta={ph >= 1} /></>}
					{ph === 1 && <Pedal x={540} y={820} s={1.3} aperto={0} xis />}
					{ph === 1 && <rect width={1080} height={1920} fill="#ff0000" opacity={0.12 + 0.1 * Math.sin(f / 2)} />}
					{ph === 2 && <Close emo="raiva" />}
				</Svg>
			</Quadro>
			<Sfx src="aviao" em={0} vol={0.15} />
			<Sfx src="alarme" em={tFal} vol={0.25} />
			<Sfx src="boom" em={tIns} vol={0.35} />
		</>
	);
};

// 1 — pisa fundo, congela, puxa o volante; a 70 mph perde o controle
const C1: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tPisa = m('stomp'), tGela = m('freeze'), tPuxa = m('yank'), t70 = m('seventy'), tCont = m('control');
	const ph = fase(f, [tGela, tPuxa, t70, tCont]);
	const aperto = interpolate(f, [tPisa - 2, tPisa + 3], [0, 1], clamp);
	const giro = ph === 2 ? interpolate(f, [tPuxa, tPuxa + 5], [0, -45], clamp) : 0;
	return (
		<>
			<Quadro socos={[tPisa, tGela, tPuxa, t70, tCont]} tremor={f >= tPisa && ph === 0 ? 10 : ph === 4 ? 8 : 0} giro={ph === 2 ? giro / 8 : 0}>
				<Fundos dur={dur} cortes={[{t: 0, shot: 'A', vel: 1.6}, {t: tGela, shot: 'B', desfoque: 10}, {t: tPuxa, shot: 'A', vel: 1.6, inicio: 2}, {t: t70, shot: 'D', vel: 1.8}, {t: tCont, shot: 'B', desfoque: 6, inicio: 1}]} />
				<Svg>
					{ph === 0 && <><Painel mph={72} alerta /><Pedal x={540} y={820} s={1.3} aperto={aperto} /></>}
					{ph === 1 && <Close emo="gelo" />}
					{ph === 2 && <><LinhasVelocidade /><Painel mph={72} alerta giro={giro} /></>}
					{ph === 3 && <><LinhasVelocidade forca={1.4} /><Velocimetro x={540} y={820} s={popK(f, t70) * 1.6} mph={interpolate(f, [t70, t70 + 12], [40, 70], clamp)} /></>}
					{ph === 4 && <Carrinho x={540} y={820} s={1.4} giro={(f - tCont) * 24} />}
				</Svg>
			</Quadro>
			<Sfx src="boom" em={tPisa} vol={0.4} />
			<Sfx src="whoosh" em={tGela} vol={0.3} />
			<Sfx src="whoosh" em={tPuxa} vol={0.45} />
			<Sfx src="pop" em={t70} vol={0.35} />
			<Sfx src="uhoh" em={tCont} vol={0.35} />
		</>
	);
};

// 2 — tire o pé do acelerador e ligue o pisca-alerta
const C2: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tPe = m('foot'), tAl = m('hazard');
	const ph = fase(f, [tPe, tAl]);
	const sobe = interpolate(f, [tPe, tPe + 8], [1, 0], clamp);
	const on = Math.floor(f / 8) % 2 === 0;
	return (
		<>
			<Quadro socos={[tPe, tAl]}>
				<Fundos dur={dur} cortes={[{t: 0, shot: 'A', vel: 1.4, inicio: 1}, {t: tAl, shot: 'A', vel: 1.3, inicio: 4}]} />
				<Svg>
					<Painel mph={68} alerta pisca={ph >= 2} />
					{ph === 1 && <><Pedal x={540} y={800} s={1.3} aperto={sobe} freio={false} /><path d="M540 560 v-140 m-50 50 l50 -50 l50 50" stroke="#5aff7a" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(0, ${-sobe * 30})`} /></>}
					{ph === 2 && (
						<g>
							<g transform={`translate(540, 800) scale(${popK(f, tAl) * 1.4})`}>
								<rect x={-150} y={-150} width={300} height={300} rx={50} fill="#222" stroke={CONTORNO} strokeWidth={12} />
								<path d="M0 -95 L95 70 L-95 70Z" fill="none" stroke={on ? '#ff3b30' : '#5a1a1a'} strokeWidth={30} strokeLinejoin="round" />
							</g>
							{on && <rect width={1080} height={1920} fill="none" stroke="#ff8a00" strokeWidth={60} opacity={0.7} />}
						</g>
					)}
				</Svg>
			</Quadro>
			<Sfx src="pop" em={tPe} vol={0.35} />
			{[0, 1, 2, 3, 4].map((i) => <Sfx key={i} src="buzz" em={tAl + i * 16} vol={0.12} />)}
		</>
	);
};

// 3 — bombeie o freio, forte e rápido; às vezes a pressão volta
const C3: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tBomb = m('pump'), tPres = m('pressure');
	const ph = fase(f, [tBomb, tPres]);
	const bomba = ph === 1 ? Math.abs(Math.sin((f - tBomb) / 2.2)) : 0;
	const n = ph === 1 ? Math.min(5, 1 + Math.floor((f - tBomb) / 7)) : 0;
	const pressao = interpolate(f, [tPres, tPres + 25], [-110, 70], {...clamp, easing: Easing.out(Easing.back(1.5))});
	return (
		<>
			<Quadro socos={[tBomb, tPres]} tremor={ph === 1 ? 4 : 0}>
				<Fundos dur={dur} cortes={[{t: 0, shot: 'A', vel: 1.4, inicio: 3}, {t: tPres, shot: 'B', desfoque: 10, inicio: 2}]} />
				<Svg>
					{ph < 2 && <Painel mph={66} alerta />}
					{ph === 1 && <><Pedal x={540} y={780} s={1.3} aperto={bomba} /><text x={800} y={600} fontFamily="Nunito" fontWeight={900} fontSize={120} fill="#fff" stroke="#000" strokeWidth={12} paintOrder="stroke">x{n}</text></>}
					{ph === 2 && (
						<g>
							<Close emo="esperanca" />
							<g transform={`translate(830, 460) scale(${popK(f, tPres) * 0.9})`}>
								<circle r={150} fill="#111" stroke="#fff" strokeWidth={10} />
								<path d="M-130 75 A150 150 0 0 1 0 -150" fill="none" stroke="#e8262f" strokeWidth={20} transform="scale(0.8)" />
								<path d="M0 -150 A150 150 0 0 1 130 75" fill="none" stroke="#5aff7a" strokeWidth={20} transform="scale(0.8)" />
								<g transform={`rotate(${pressao})`}><path d="M-8 10 L0 -120 L8 10Z" fill="#fff" /></g>
								<circle r={16} fill="#fff" />
							</g>
						</g>
					)}
				</Svg>
			</Quadro>
			{[0, 1, 2, 3, 4].map((i) => <Sfx key={i} src="pop" em={tBomb + i * 7} vol={0.28} />)}
			<Sfx src="ding" em={tPres + 10} vol={0.35} />
		</>
	);
};

// 4 — nada? reduza a marcha; o motor segura o carro
const C4: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tNada = m('nothing'), tMarcha = m('shift'), tMotor = m('engine');
	const ph = fase(f, [tMarcha, tMotor]);
	const marcha = f < tMarcha + 6 ? 5 : f < tMarcha + 16 ? 4 : f < tMarcha + 26 ? 3 : 2;
	const mph = interpolate(f, [tMotor, dur], [66, 45], clamp);
	return (
		<>
			<Quadro socos={[tNada, tMarcha, tMotor]} tremor={f >= tMarcha + 6 && f < tMarcha + 30 && (f - tMarcha) % 10 < 3 ? 8 : 0}>
				<Fundos dur={dur} cortes={[{t: 0, shot: 'B', desfoque: 10, inicio: 1}, {t: tMarcha, shot: 'A', vel: 1.2, inicio: 2}, {t: tMotor, shot: 'A', vel: 0.8, inicio: 5}]} />
				<Svg>
					{ph === 0 && <Close emo="bravo" />}
					{ph === 1 && <><Painel mph={66} alerta /><Cambio x={540} y={800} s={popK(f, tMarcha) * 1.3} marcha={marcha} /></>}
					{ph === 2 && <><Painel mph={mph} alerta /><Velocimetro x={830} y={420} s={0.8} mph={mph} /></>}
				</Svg>
			</Quadro>
			<Sfx src="uhoh" em={tNada} vol={0.3} />
			{[6, 16, 26].map((d) => <Sfx key={d} src="pop" em={tMarcha + d} vol={0.4} />)}
		</>
	);
};

// 5 — puxe o freio de mão, devagar; de uma vez, o carro roda
const C5: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tFm = m('emergency'), tDev = m('slowly'), tYank = m('yank');
	const ph = fase(f, [tFm, tYank]);
	const puxa = interpolate(f, [tFm, tYank - 2], [0, 0.7], clamp);
	return (
		<>
			<Quadro socos={[tFm, tDev, tYank]} tremor={ph === 2 ? 9 : 0}>
				<Fundos dur={dur} cortes={[{t: 0, shot: 'A', vel: 1.0, inicio: 1}, {t: tYank, shot: 'B', desfoque: 6, inicio: 2}]} />
				<Svg>
					{ph < 2 && <Painel mph={45} alerta />}
					{ph === 1 && (
						<g>
							<FreioMao x={480} y={820} s={popK(f, tFm) * 1.5} puxa={puxa} />
							{f >= tDev && <g><rect x={240} y={560} width={600} height={50} rx={25} fill="#222" stroke="#fff" strokeWidth={6} /><rect x={248} y={568} width={584 * puxa / 0.7} height={34} rx={17} fill="#5aff7a" /></g>}
						</g>
					)}
					{ph === 2 && <><Carrinho x={540} y={820} s={1.4} giro={(f - tYank) * 30} /><XGrande k={popK(f, tYank + 8)} /></>}
				</Svg>
			</Quadro>
			<Sfx src="pop" em={tFm} vol={0.35} />
			<Sfx src="whoosh" em={tYank} vol={0.45} />
			<Sfx src="boom" em={tYank + 8} vol={0.3} />
		</>
	);
};

// 6 — vá para uma subida; rampa de escape de caminhões: é pra isso que ela existe
const C6: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tSub = m('uphill'), tRampa = m('runaway'), tExato = m('exactly');
	const ph = fase(f, [tSub, tRampa, tExato]);
	const mph = interpolate(f, [tRampa, dur], [45, 0], clamp);
	const giro = ph >= 2 ? interpolate(f, [tRampa, tRampa + 15, tRampa + 40], [0, 25, 5], clamp) : 0;
	return (
		<>
			<Quadro socos={[tSub, tRampa, tExato]}>
				<Fundos dur={dur} cortes={[{t: 0, shot: 'A', vel: 1.0, inicio: 3}, {t: tRampa, shot: 'G'}]} />
				<Svg>
					<Painel mph={ph >= 2 ? mph : 45} alerta giro={giro} />
					{ph === 1 && <g transform={`translate(540, 760) scale(${popK(f, tSub) * 1.3})`}><path d="M-200 120 L200 -120" stroke="#5aff7a" strokeWidth={34} strokeLinecap="round" /><path d="M200 -120 l-110 0 M200 -120 l-20 105" stroke="#5aff7a" strokeWidth={34} strokeLinecap="round" /></g>}
					{ph === 3 && <Check k={popK(f, tExato)} />}
				</Svg>
			</Quadro>
			<Sfx src="pop" em={tSub} vol={0.35} />
			<Sfx src="whoosh" em={tRampa} vol={0.4} />
			<Sfx src="ding" em={tExato} vol={0.45} />
		</>
	);
};

// 7 — ainda rápido? último recurso: raspe no guard-rail; o atrito freia
const C7: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tAinda = m('still'), tRaspa = m('scrape'), tAtrito = m('friction');
	const ph = fase(f, [tRaspa, tAtrito]);
	const mph = ph === 0 ? 45 : interpolate(f, [tRaspa, dur], [45, 12], clamp);
	return (
		<>
			<Quadro socos={[tAinda, tRaspa, tAtrito]} tremor={ph >= 1 ? 9 : 0} giro={ph >= 1 ? 2 : 0}>
				<Fundos dur={dur} cortes={[{t: 0, shot: 'B', desfoque: 10, inicio: 2}, {t: tRaspa, shot: 'H'}, {t: tAtrito, shot: 'H', vel: 0.7, inicio: 2}]} />
				<Svg>
					{ph === 0 && <><Close emo="medo" /><Velocimetro x={830} y={430} s={popK(f, tAinda) * 0.8} mph={45 + Math.sin(f / 2) * 2} /></>}
					{ph >= 1 && <><Faiscas x={870} y={1180} forca={ph === 1 ? 1.6 : 1.1} /><Painel mph={mph} alerta giro={6} /></>}
					{ph === 2 && <Velocimetro x={830} y={420} s={0.8} mph={mph} />}
				</Svg>
			</Quadro>
			<Sfx src="uhoh" em={tAinda} vol={0.3} />
			{Array.from({length: 8}).map((_, i) => <Sfx key={i} src="buzz" em={tRaspa + i * 9} vol={0.3} />)}
		</>
	);
};

// 8 — perde a pintura, mas fica com a vida
const C8: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tTinta = m('paint'), tVida = m('life');
	const ph = fase(f, [tVida]);
	return (
		<>
			<Quadro socos={[tTinta, tVida]}>
				<Fundos dur={dur} cortes={[{t: 0, shot: 'B', desfoque: 8}, {t: tVida, shot: 'B', desfoque: 10, inicio: 2}]} />
				<Svg>
					{ph === 0 && <g transform="rotate(90 540 820)"><Carrinho x={540} y={820} s={popK(f, tTinta - 6) * 1.6} giro={0} arranhado={f >= tTinta} /></g>}
					{ph === 1 && <Close emo="feliz" />}
				</Svg>
			</Quadro>
			<Sfx src="pop" em={tTinta} vol={0.35} />
			<Sfx src="ding" em={tVida} vol={0.45} />
		</>
	);
};

// 9 — agora você sabe mais que a maioria dos motoristas
const C9: React.FC<PropsCena> = ({dur, m}) => {
	const tSabe = m('know');
	return (
		<>
			<Quadro socos={[tSabe]}>
				<Fundos dur={dur} cortes={[{t: 0, shot: 'B'}]} />
				<Svg>
					<Personagem x={600} y={2180} escala={1.15} {...MOTORISTA} expressao="feliz" bracoD={150} bracoE={150} cotoveloD={-30} cotoveloE={-30} />
				</Svg>
			</Quadro>
			<Sfx src="ding" em={tSabe} vol={0.35} />
		</>
	);
};

const ep: DefEpisodio = {
	id: 'BrakeFailure',
	pastaVoz: 'voz-brake-failure',
	cenas: montarCenas(FALAS, voz as unknown as VozJson),
	componentes: [C0, C1, C2, C3, C4, C5, C6, C7, C8, C9],
	destaques: new Set(),
	volumeTrilha: 0.09,
	estiloLegenda: 'limpo',
};
export default ep;
