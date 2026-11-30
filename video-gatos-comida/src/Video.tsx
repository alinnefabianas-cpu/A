import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Barriga, ComPelagem, LINHA, Lado, Pao, Pulo, Sentado} from './Gatinho';
import {FONTE, Icone, Texto} from './Kawaii';
import {BLOCOS, DURACAO_TOTAL, em, type Bloco} from './roteiro';
import {CAPITULOS, VIS, type Card, type G, type Ic} from './visuais';

export const fonteCss = `@font-face{font-family:Fredoka;src:url(${staticFile('fontes/Fredoka.woff2')}) format('woff2');font-weight:700;}`;

// fundo de cada capítulo: [centro, borda, cor forte]
const FUNDOS: [string, string, string][] = [
	['#FFE8EF', '#FFC9DA', '#FF6F91'],
	['#FFF1F5', '#FFD3E2', '#F06292'],
	['#EAF4FF', '#C4E0FF', '#3D8BFD'],
	['#F2EBFF', '#D9C8FF', '#8A5CF6'],
	['#E6F8EC', '#BDEBC8', '#2FA35B'],
	['#FFF5D9', '#FFE19E', '#F28C28'],
	['#E5F7FA', '#B8E6EE', '#1FA2B8'],
	['#FFEDE6', '#FFC9B8', '#F0603F'],
	['#EEF0FF', '#C9CEFF', '#5562E8'],
	['#FFE8EF', '#FFC9DA', '#FF6F91'],
];

const Decor: React.FC<{cor: string; f: number}> = ({cor, f}) => (
	<g>
		{Array.from({length: 16}, (_, i) => {
			const x = ((i * 157) % 1900) + 10;
			const y = 1080 - (((f * (0.5 + (i % 4) * 0.25) + i * 170) % 1300) - 110);
			const r = 12 + (i % 5) * 8;
			return i % 3 === 0 ? (
				<path key={i} transform={`translate(${x} ${y}) rotate(${f * 0.6 + i * 30}) scale(${r / 30})`} d="M0 -30 Q5 -5 30 0 Q5 5 0 30 Q-5 5 -30 0 Q-5 -5 0 -30Z" fill="#fff" opacity={0.7} />
			) : (
				<circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#fff' : cor} opacity={i % 2 ? 0.5 : 0.15} />
			);
		})}
	</g>
);

const quando = (b: Bloco, w?: string) => (w ? em(b, w) : -999);

const Gato: React.FC<{b: Bloco; g: G; novo: boolean}> = ({b, g, novo}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = g.w ? em(b, g.w) : novo ? 4 : -999;
	const k = t > -999 ? spring({frame: f - t, fps, config: {damping: 10, mass: 0.8}}) : 1;
	if (k <= 0.001) return null;
	let p: G = {...g};
	for (const m of g.muda ?? []) if (f >= em(b, m.w)) p = {...p, ...m};
	const piscar = (f + (g.x ?? 0)) % 120 > 113 ? Math.sin((((f + (g.x ?? 0)) % 120) - 113) / 7 * Math.PI) : 0;
	const cab = {olhos: p.olhos, corOlho: p.corOlho, orelhasDobradas: p.orelhasDobradas, boca: p.boca, piscar};
	let el: React.ReactNode;
	switch (p.pose ?? 'sentado') {
		case 'pao':
			el = <Pao f={f} {...cab} />;
			break;
		case 'lado':
			el = <Lado f={f} {...cab} />;
			break;
		case 'barriga':
			el = <Barriga f={f} {...cab} />;
			break;
		case 'pulo':
			el = <Pulo f={f} {...cab} virado={p.virado} />;
			break;
		default:
			el = <Sentado f={f} {...cab} rabo={p.rabo} amassar={p.amassar} cambaleia={p.cambaleia} lambe={p.lambe} cabX={p.cabX} cabRot={p.cabRot} filhote={p.filhote} />;
	}
	const s = (p.s ?? 1) * k;
	return (
		<g transform={`translate(${p.x ?? 520} ${p.y ?? 900}) scale(${s})`}>
			<ellipse cx={0} cy={6} rx={230} ry={34} fill="#000" opacity={0.07} />
			<ComPelagem p={p.pel}>{el}</ComPelagem>
		</g>
	);
};

const Cartao: React.FC<{b: Bloco; c: Card; x: number; y: number; cor: string}> = ({b, c, x, y, cor}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = quando(b, c.w);
	const k = t > -999 ? spring({frame: f - t, fps, config: {damping: 11, mass: 0.7}}) : 1;
	if (k <= 0.001) return null;
	const tam0 = 52;
	const larg0 = c.txt.length * tam0 * 0.56 + 80;
	const tam = larg0 > 800 ? (tam0 * 800) / larg0 : tam0;
	const larg = Math.min(800, larg0);
	return (
		<g transform={`translate(${x} ${y}) scale(${k}) rotate(${Math.sin(f * 0.05 + y) * 0.6})`}>
			<rect x={0} y={-50} width={larg} height={96} rx={48} fill={c.d ? '#FFE45C' : '#fff'} stroke={LINHA} strokeWidth={7} />
			<circle cx={40} cy={-2} r={16} fill={c.cor ?? cor} />
			<text x={70} y={tam * 0.36} fontFamily={FONTE} fontWeight={700} fontSize={tam} fill={LINHA}>
				{c.txt}
			</text>
		</g>
	);
};

const IconeEl: React.FC<{b: Bloco; ic: Ic; novo: boolean}> = ({b, ic, novo}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = ic.w ? em(b, ic.w) : novo ? 8 : -999;
	const k = t > -999 ? spring({frame: f - t, fps, config: {damping: 8}}) : 1;
	if (k <= 0.001) return null;
	const flut = ['coracao', 'brilho', 'interrogacao', 'balao', 'cerebro', 'olho', 'dente', 'esponja', 'calendario', 'relogio', 'vacina'].includes(ic.tipo) ? Math.sin(f * 0.07 + ic.x) * 10 : 0;
	return (
		<g transform={`translate(${ic.x} ${ic.y + flut}) rotate(${ic.rot ?? 0}) scale(${(ic.s ?? 1) * k})`}>
			<Icone tipo={ic.tipo} f={f} txt={ic.txt} cor={ic.cor} />
		</g>
	);
};

/** Legenda no rodapé: até 7 palavras por vez, palavra falada em amarelo. */
const Legenda: React.FC<{b: Bloco}> = ({b}) => {
	const f = useCurrentFrame();
	if (f > b.fala + 8) return null;
	const grupos: number[][] = [];
	let g: number[] = [];
	b.palavras.forEach((p, i) => {
		g.push(i);
		if (g.length >= 7 || (g.length >= 3 && /[.,?!:]$/.test(p.txt))) {
			grupos.push(g);
			g = [];
		}
	});
	if (g.length) grupos.push(g);
	let atual = grupos[0];
	for (const gr of grupos) if (f >= b.palavras[gr[0]].ini - 2) atual = gr;
	const tam = 50;
	return (
		<text x={960} y={1040} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={tam} stroke={LINHA} strokeWidth={tam * 0.18} strokeLinejoin="round" paintOrder="stroke">
			{atual.map((i, k) => {
				const p = b.palavras[i];
				const falando = f >= p.ini && (k === atual.length - 1 || f < b.palavras[atual[k + 1]].ini);
				const dest = b.destaque.some((d) => p.txt.toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(d.toLowerCase()));
				return (
					<tspan key={i} fill={falando ? '#FFD23F' : dest ? '#FFB3CF' : '#fff'}>
						{(k ? ' ' : '') + p.txt}
					</tspan>
				);
			})}
		</text>
	);
};

const Cabecalho: React.FC<{b: Bloco; novo: boolean; cor: string}> = ({b, novo, cor}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	if (!b.cap) return null;
	const k = novo ? spring({frame: f - 2, fps, config: {damping: 10}}) : 1;
	const titulo = CAPITULOS[b.cap];
	const larg = titulo.length * 30 + 90;
	return (
		<g transform={`translate(70 80) scale(${k})`}>
			<rect x={0} y={0} width={190} height={56} rx={28} fill={cor} stroke={LINHA} strokeWidth={6} />
			<text x={95} y={39} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={32} fill="#fff">
				{`CHAPTER ${b.cap}`}
			</text>
			<rect x={205} y={-6} width={larg} height={68} rx={34} fill="#fff" stroke={LINHA} strokeWidth={6} />
			<text x={205 + larg / 2} y={41} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={46} fill={cor}>
				{titulo}
			</text>
		</g>
	);
};

const Barrinhas: React.FC<{b: Bloco}> = ({b}) => {
	const f = useCurrentFrame();
	const v = VIS[b.n];
	if (!v.barras) return null;
	const {w, x, y, largura, itens} = v.barras;
	const t = quando(b, w);
	return (
		<g>
			{itens.map((it, i) => {
				const k = interpolate(f, [t + i * 12, t + i * 12 + 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
				const yy = y + i * 190;
				return (
					<g key={i}>
						<Texto x={x} y={yy} tam={56} cor={LINHA} borda="#fff" ancora="start">{it.rotulo}</Texto>
						<rect x={x} y={yy + 30} width={Math.max(1, largura * it.valor * k)} height={90} rx={45} fill={it.cor ?? '#FFB3CF'} stroke={LINHA} strokeWidth={7} />
						{k > 0.9 && <Texto x={x + largura * it.valor + 30} y={yy + 95} tam={60} cor="#FF5C8A" borda="#fff" ancora="start">{it.txt ?? ''}</Texto>}
					</g>
				);
			})}
		</g>
	);
};

const Cena: React.FC<{b: Bloco}> = ({b}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const v = VIS[b.n] ?? {};
	const novo = b.n === 0 || !!v.abre;
	const [c1, c2, forte] = FUNDOS[b.cap];
	const raio = interpolate(f, [0, 16], [0, 2300], {extrapolateRight: 'clamp'});
	const op = novo ? 1 : interpolate(f, [0, 9], [0, 1], {extrapolateRight: 'clamp'});
	const colX = v.colX ?? 1080;
	return (
		<AbsoluteFill style={{opacity: op}}>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<defs>
					<radialGradient id={`g${b.n}`} cx="40%" cy="45%" r="80%">
						<stop offset="0%" stopColor={c1} />
						<stop offset="100%" stopColor={c2} />
					</radialGradient>
					<clipPath id={`c${b.n}`}>
						<circle cx={520} cy={700} r={novo && b.n > 0 ? raio : 3000} />
					</clipPath>
				</defs>
				<g clipPath={`url(#c${b.n})`}>
					<rect width={1920} height={1080} fill={`url(#g${b.n})`} />
					<Decor cor={forte} f={f + b.inicio} />
					<path d="M 0 930 Q 480 900 960 930 T 1920 930 L 1920 1080 L 0 1080 Z" fill="#fff" opacity={0.35} />
					<Cabecalho b={b} novo={!!v.abre} cor={forte} />
					{v.titulo && (
						<g transform={`translate(960 150) scale(${spring({frame: f - 3, fps, config: {damping: 9}})}) rotate(-2)`}>
							<Texto x={0} y={0} tam={96} cor="#FFE45C">{v.titulo}</Texto>
						</g>
					)}
					{(v.icones ?? []).filter((i) => ['ninho', 'cobertor', 'caixaAreia', 'balanca'].includes(i.tipo)).map((ic, i) => <IconeEl key={`a${i}`} b={b} ic={ic} novo={novo} />)}
					{(v.gatos ?? []).map((g, i) => <Gato key={i} b={b} g={g} novo={novo} />)}
					{(v.icones ?? []).filter((i) => !['ninho', 'cobertor', 'caixaAreia', 'balanca'].includes(i.tipo)).map((ic, i) => <IconeEl key={i} b={b} ic={ic} novo={novo} />)}
					{(v.cards ?? []).map((c, i) => <Cartao key={i} b={b} c={c} x={colX} y={(v.titulo ? 380 : 330) + i * 120} cor={forte} />)}
					<Barrinhas b={b} />
					<Legenda b={b} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

export const Video: React.FC = () => (
	<AbsoluteFill style={{background: '#FFE8EF'}}>
		<style>{fonteCss}</style>
		<Audio src={staticFile('audio/trilha.wav')} loop volume={(f) => interpolate(f, [0, 20, DURACAO_TOTAL - 60, DURACAO_TOTAL], [0, 0.09, 0.09, 0], {extrapolateRight: 'clamp'})} />
		{BLOCOS.map((b, i) => {
			const novo = b.n === 0 || !!VIS[b.n]?.abre;
			return (
				<Sequence key={b.n} from={b.inicio} durationInFrames={i === BLOCOS.length - 1 ? DURACAO_TOTAL - b.inicio : b.total + 12}>
					<Cena b={b} />
					<Audio src={staticFile(b.arquivo)} />
					{novo && b.n > 0 && <Audio src={staticFile('audio/whoosh.wav')} volume={0.4} />}
					{novo && (
						<Sequence from={6}>
							<Audio src={staticFile('audio/pop.wav')} volume={0.5} />
						</Sequence>
					)}
				</Sequence>
			);
		})}
	</AbsoluteFill>
);
