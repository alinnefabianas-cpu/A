import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Sentado} from './Gatinho';
import {Icone, type IconeTipo} from './Kawaii';
import {BLOCOS, DURACAO_TOTAL, em, type Bloco} from './roteiro';

const FONTE = 'Fredoka';
const fonteCss = `@font-face{font-family:Fredoka;src:url(${staticFile('fontes/Fredoka.woff2')}) format('woff2');font-weight:700;}`;

const FUNDOS: Record<string, [string, string, string]> = {
	gancho: ['#FFF5D9', '#FFE19E', '#F28C28'],
	cebola: ['#F1E6FF', '#DCC6FF', '#8A5CF6'],
	chocolate: ['#FFE6E0', '#FFC4B8', '#B5523B'],
	uva: ['#EDE7FF', '#CFC2FF', '#6B4FD6'],
	massa: ['#FFF3D1', '#FFE09A', '#D98A2B'],
	leite: ['#E2F0FF', '#BFDDFF', '#3D8BFD'],
	fim: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
};
const NUM: Record<string, string> = {cebola: '#1', chocolate: '#2', uva: '#3', massa: '#4', leite: '#5'};

const Texto: React.FC<{x: number; y: number; tam: number; cor?: string; borda?: string; children: React.ReactNode; s?: number; rot?: number}> = ({x, y, tam, cor = '#fff', borda = C.linha, children, s = 1, rot = 0}) => (
	<text
		transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
		textAnchor="middle"
		fontFamily={FONTE}
		fontWeight={700}
		fontSize={tam}
		fill={cor}
		stroke={borda}
		strokeWidth={tam * 0.16}
		strokeLinejoin="round"
		paintOrder="stroke"
	>
		{children}
	</text>
);

/** Bolinhas e estrelinhas flutuando no fundo. */
const Decor: React.FC<{cor: string; f: number}> = ({cor, f}) => (
	<g>
		{Array.from({length: 14}, (_, i) => {
			const x = ((i * 137) % 1000) + 40;
			const y = 1920 - (((f * (0.8 + (i % 4) * 0.3) + i * 260) % 2200) - 140);
			const r = 14 + (i % 5) * 9;
			return i % 3 === 0 ? (
				<path key={i} transform={`translate(${x} ${y}) rotate(${f * 0.8 + i * 30}) scale(${r / 30})`} d="M0 -30 Q5 -5 30 0 Q5 5 0 30 Q-5 5 -30 0 Q-5 -5 0 -30Z" fill="#fff" opacity={0.75} />
			) : (
				<circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#fff' : cor} opacity={i % 2 ? 0.55 : 0.18} />
			);
		})}
	</g>
);

const Zzz: React.FC<{x: number; y: number; f: number; cor: string}> = ({x, y, f, cor}) => (
	<g>
		{[0, 1, 2].map((i) => {
			const c = (f / 55 + i / 3) % 1;
			return (
				<Texto key={i} x={x + c * 90 + Math.sin(c * 6) * 12} y={y - c * 230} tam={48 + c * 50} cor="#fff" borda={cor}>
					<tspan opacity={Math.min(1, (1 - c) * 3)}>z</tspan>
				</Texto>
			);
		})}
	</g>
);

const Coracao: React.FC<{x: number; y: number; s: number; cor?: string}> = ({x, y, s, cor = '#FF5C8A'}) =>
	s <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 30 C -60 -10 -40 -60 0 -30 C 40 -60 60 -10 0 30 Z" fill={cor} stroke={C.linha} strokeWidth={6} strokeLinejoin="round" />;

/** Legenda no estilo Shorts: 3 palavras por vez, a palavra falada em amarelo. */
const Legenda: React.FC<{b: Bloco; f: number}> = ({b, f}) => {
	const grupos: number[][] = [];
	let g: number[] = [];
	b.palavras.forEach((p, i) => {
		g.push(i);
		if (g.length >= 3 || /[.,?!:]$/.test(p.txt)) {
			grupos.push(g);
			g = [];
		}
	});
	if (g.length) grupos.push(g);
	let atual = grupos[0];
	for (const gr of grupos) if (f >= b.palavras[gr[0]].ini - 2) atual = gr;
	if (f > b.fala + 6) return null;
	const ini = b.palavras[atual[0]].ini;
	const s = interpolate(f - ini, [-2, 4, 9], [0.7, 1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const txts = atual.map((i) => b.palavras[i].txt.replace(/[.,!:]$/, '').toUpperCase());
	const chars = txts.join(' ').length;
	const tam = Math.min(100, 900 / (chars * 0.62));
	return (
		<g transform={`translate(540 1480) scale(${s})`}>
			<text x={0} y={0} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={tam} stroke={C.linha} strokeWidth={tam * 0.16} strokeLinejoin="round" paintOrder="stroke">
				{atual.map((i, k) => {
					const p = b.palavras[i];
					const falando = f >= p.ini && (k === atual.length - 1 || f < b.palavras[atual[k + 1]].ini);
					const dest = b.destaque.some((d) => txts[k].toLowerCase().startsWith(d.toLowerCase()));
					return (
						<tspan key={i} fill={falando ? '#FFD23F' : dest ? '#FF8FB1' : '#fff'}>
							{(k ? ' ' : '') + txts[k]}
						</tspan>
					);
				})}
			</text>
		</g>
	);
};

/** Etiqueta do título da posição. */
const Titulo: React.FC<{b: Bloco; f: number; cor: string}> = ({b, f, cor}) => {
	const {fps} = useVideoConfig();
	if (!b.titulo) return null;
	const s = spring({frame: f - 4, fps, config: {damping: 9, mass: 0.7}});
	const w = b.titulo.length * 50 + 120;
	return (
		<g transform={`translate(540 360) scale(${s}) rotate(${Math.sin(f * 0.08) * 1.5})`}>
			<rect x={-w / 2} y={-80} width={w} height={130} rx={65} fill="#fff" stroke={C.linha} strokeWidth={9} />
			<Texto x={0} y={12} tam={84} cor={cor} borda="#fff">
				{b.titulo}
			</Texto>
			<g transform={`translate(${w / 2 - 10} -78) rotate(12)`}>
				<circle r={52} fill={cor} stroke={C.linha} strokeWidth={8} />
				<Texto x={0} y={14} tam={40} cor="#fff" borda={cor}>
					{NUM[b.cena]}
				</Texto>
			</g>
		</g>
	);
};

/** Almofada fofinha embaixo do gato. */
const Almofada: React.FC<{w: number; cor: string}> = ({w, cor}) => (
	<g>
		<ellipse cx={0} cy={18} rx={w / 2 + 30} ry={70} fill={cor} opacity={0.35} />
		<path d={`M ${-w / 2} 0 Q ${-w / 2 - 40} 60 ${-w / 2 + 30} 80 L ${w / 2 - 30} 80 Q ${w / 2 + 40} 60 ${w / 2} 0 Q 0 -30 ${-w / 2} 0 Z`} fill="#fff" stroke={C.linha} strokeWidth={9} strokeLinejoin="round" />
	</g>
);

const Cena: React.FC<{b: Bloco}> = ({b}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const [c1, c2, forte] = FUNDOS[b.cena];
	const entra = spring({frame: f, fps, config: {damping: 10, mass: 0.8}});
	const raio = interpolate(f, [0, 14], [0, 1300], {extrapolateRight: 'clamp'});
	const piscar = f % 110 > 104 ? Math.sin(((f % 110) - 104) / 6 * Math.PI) : 0;
	const chao = 1230;
	let gato: React.ReactNode = null;
	let extra: React.ReactNode = null;
	const q = (w: string, atraso = 0) => spring({frame: f - em(b, w) - atraso, fps, config: {damping: 8}});
	const coracoes = (w: string, pos: [number, number, number][]) => pos.map(([x, y, s], i) => <Coracao key={i} x={x} y={y + Math.sin(f * 0.08 + i) * 12} s={q(w, i * 5) * s} />);
	const COMIDA: Record<string, [IconeTipo, string, IconeTipo?]> = {cebola: ['cebola', 'onions', 'alho'], chocolate: ['chocolate', 'chocolate'], uva: ['uva', 'grapes'], massa: ['massa', 'dough'], leite: ['leite', 'milk']};
	switch (b.cena) {
		case 'gancho': {
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.25 * entra})`}>
					<Sentado f={f} piscar={piscar} olhos={f > em(b, 'sick') ? 'arregalados' : 'abertos'} />
				</g>
			);
			const orb: IconeTipo[] = ['cebola', 'chocolate', 'uva', 'massa', 'leite'];
			extra = (
				<g>
					<Texto x={540} y={320} tam={110} cor="#fff" borda={forte} s={spring({frame: f, fps, config: {damping: 9}})}>NEVER FEED</Texto>
					<Texto x={540} y={440} tam={110} cor="#fff" borda={forte} s={spring({frame: f - 6, fps, config: {damping: 9}})}>YOUR CAT</Texto>
					<Texto x={540} y={570} tam={124} cor="#FFD23F" s={spring({frame: f - 12, fps, config: {damping: 9}})} rot={-3}>THESE 5 FOODS!</Texto>
					{orb.map((t, i) => {
						const pos: [number, number][] = [[170, 730], [910, 730], [140, 1010], [945, 1010], [930, 1260]];
						const k = spring({frame: f - 14 - i * 5, fps, config: {damping: 9}});
						return (
							<g key={t} transform={`translate(${pos[i][0]} ${pos[i][1] + Math.sin(f * 0.08 + i) * 12}) scale(${0.5 * k})`}>
								<Icone tipo={t} f={f} />
							</g>
						);
					})}
				</g>
			);
			break;
		}
		case 'fim': {
			const fala = f < b.fala && Math.floor(f / 5) % 2 === 0;
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.25 * entra})`}>
					<Sentado f={f} piscar={piscar} olhos={f > em(b, 'Save') ? 'feliz' : 'abertos'} boca={fala ? 'aberta' : 'w'} />
				</g>
			);
			extra = (
				<g>
					<Texto x={540} y={320} tam={104} cor="#fff" borda={forte} s={entra}>EMERGENCY?</Texto>
					<Texto x={540} y={440} tam={120} cor="#FFD23F" s={spring({frame: f - 6, fps, config: {damping: 9}})} rot={-3}>CALL YOUR VET</Texto>
					<g transform={`translate(935 930) scale(${q('vet') * 0.9})`}>
						<Icone tipo="telefone" f={f} />
					</g>
					<g transform={`translate(230 820) scale(${q('Save') * 0.9})`}>
						<path d="M -70 -110 L 70 -110 L 70 110 L 0 60 L -70 110 Z" fill="#FFD23F" stroke={C.linha} strokeWidth={9} strokeLinejoin="round" />
					</g>
					{coracoes('share', [[300, 620, 1.1], [800, 600, 1.3]])}
				</g>
			);
			break;
		}
		default: {
			const [tipo, w, tipo2] = COMIDA[b.cena];
			const kc = q(w);
			const kx = q(w, 18);
			const tremor = kx > 0.5 && f < em(b, w) + 40 ? Math.sin(f * 2.5) * 6 : 0;
			gato = (
				<g transform={`translate(${300} ${chao + 40}) scale(${1.0 * entra})`}>
					<Sentado f={f} piscar={piscar} olhos={kx > 0.5 ? 'arregalados' : 'abertos'} />
				</g>
			);
			extra = (
				<g>
					<g transform={`translate(${720 + tremor} 860) scale(${kc * 1.6})`}>
						<Icone tipo={tipo} f={f} />
					</g>
					{tipo2 && (
						<g transform={`translate(900 1080) scale(${q(w, 10) * 0.9})`}>
							<Icone tipo={tipo2} f={f} />
						</g>
					)}
					{kx > 0 && (
						<g transform={`translate(760 760) scale(${kx * 2.2}) rotate(${(1 - kx) * 40})`}>
							<Icone tipo="xis" f={f} />
						</g>
					)}
					{kx > 0.6 && (
						<g transform={`translate(800 1120) rotate(-12) scale(${q(w, 24)})`}>
							<rect x={-130} y={-62} width={260} height={110} rx={24} fill="#FF5A5A" stroke={C.linha} strokeWidth={9} />
							<Texto x={0} y={22} tam={78} cor="#fff" borda="#FF5A5A">NO!</Texto>
						</g>
					)}
				</g>
			);
		}
	}
	return (
		<AbsoluteFill>
			<svg viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
				<defs>
					<radialGradient id={`g${b.n}`} cx="50%" cy="45%" r="75%">
						<stop offset="0%" stopColor={c1} />
						<stop offset="100%" stopColor={c2} />
					</radialGradient>
					<clipPath id={`c${b.n}`}>
						<circle cx={540} cy={1000} r={b.n === 0 ? 2000 : raio} />
					</clipPath>
				</defs>
				<g clipPath={`url(#c${b.n})`}>
					<rect width={1080} height={1920} fill={`url(#g${b.n})`} />
					<Decor cor={forte} f={f + b.n * 40} />
					<ellipse cx={540} cy={1250} rx={420} ry={60} fill={forte} opacity={0.12} />
					{gato}
					{extra}
					<Titulo b={b} f={f} cor={forte} />
					<Legenda b={b} f={f} />
				</g>
			</svg>
		</AbsoluteFill>
	);
};

export const Short: React.FC = () => (
	<AbsoluteFill style={{background: '#FFE3EC'}}>
		<style>{fonteCss}</style>
		<Audio src={staticFile('audio/trilha.wav')} volume={(f) => interpolate(f, [0, 15, DURACAO_TOTAL - 40, DURACAO_TOTAL], [0, 0.13, 0.13, 0], {extrapolateRight: 'clamp'})} />
		{BLOCOS.map((b, i) => (
			<Sequence key={b.n} from={b.inicio} durationInFrames={i === BLOCOS.length - 1 ? DURACAO_TOTAL - b.inicio : b.total + 16}>
				<Cena b={b} />
				<Audio src={staticFile(b.arquivo)} />
				{i > 0 && <Audio src={staticFile('audio/whoosh.wav')} volume={0.35} />}
				<Sequence from={5}>
					<Audio src={staticFile('audio/pop.wav')} volume={0.5} />
				</Sequence>
			</Sequence>
		))}
	</AbsoluteFill>
);
