import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Sentado} from './Gatinho';
import {Icone, type IconeTipo} from './Kawaii';
import {BLOCOS, DURACAO_TOTAL, em, type Bloco} from './roteiro';

const FONTE = 'Fredoka';
const fonteCss = `@font-face{font-family:Fredoka;src:url(${staticFile('fontes/Fredoka.woff2')}) format('woff2');font-weight:700;}`;

const FUNDOS: Record<string, [string, string, string]> = {
	gancho: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
	a1: ['#E2F0FF', '#BFDDFF', '#3D8BFD'],
	a2: ['#E3F8E8', '#BDEBC8', '#2FA35B'],
	a5: ['#FFF3D1', '#FFE09A', '#F28C28'],
	a10: ['#F1E6FF', '#DCC6FF', '#8A5CF6'],
	a15: ['#FFE6E0', '#FFC4B8', '#F0513F'],
	a20: ['#FFF5D9', '#FFE19E', '#D9A400'],
	fim: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
};
const NUM: Record<string, string> = {a1: '1/6', a2: '2/6', a5: '3/6', a10: '4/6', a15: '5/6', a20: '6/6'};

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
	const IDADES: Record<string, {gato: number; humano: number; w: string; esc: number; acess?: 'chapeu' | 'oculos' | 'coroa'; frase: string}> = {
		a1: {gato: 1, humano: 15, w: 'fifteen', esc: 0.85, acess: 'chapeu', frase: 'TEENAGER!'},
		a2: {gato: 2, humano: 24, w: 'twenty', esc: 1, frase: 'YOUNG ADULT'},
		a5: {gato: 5, humano: 36, w: 'thirty', esc: 1.05, frase: '+4 PER YEAR'},
		a10: {gato: 10, humano: 56, w: 'fifties', esc: 1.05, acess: 'oculos', frase: 'WISE & COMFY'},
		a15: {gato: 15, humano: 76, w: 'seventy', esc: 1.05, acess: 'oculos', frase: 'EXTRA CUDDLES'},
		a20: {gato: 20, humano: 96, w: 'ninety', esc: 1.05, acess: 'coroa', frase: 'A LEGEND!'},
	};
	const acessorio = (a?: 'chapeu' | 'oculos' | 'coroa') => {
		const y = -305 + Math.sin(f * 0.15) * 3;
		const rot = Math.sin(f * 0.05) * 4;
		if (!a) return null;
		return (
			<g transform={`translate(0 ${y}) rotate(${rot})`}>
				{a === 'chapeu' && (
					<g transform="translate(40 -150) rotate(18)">
						<path d="M -60 0 L 0 -150 L 60 0 Z" fill="#7FB7FF" stroke={C.linha} strokeWidth={9} strokeLinejoin="round" />
						<path d="M -38 -50 L 30 -35 M -20 -100 L 18 -92" stroke="#FFD23F" strokeWidth={12} strokeLinecap="round" />
						<circle cy={-152} r={18} fill="#FF8FB1" stroke={C.linha} strokeWidth={6} />
					</g>
				)}
				{a === 'oculos' && (
					<g transform="translate(0 -4)">
						<circle cx={-62} r={44} fill="#fff" fillOpacity={0.15} stroke={C.linha} strokeWidth={9} />
						<circle cx={62} r={44} fill="#fff" fillOpacity={0.15} stroke={C.linha} strokeWidth={9} />
						<path d="M -18 0 Q 0 -14 18 0" stroke={C.linha} strokeWidth={8} fill="none" />
					</g>
				)}
				{a === 'coroa' && (
					<g transform="translate(0 -150)">
						<path d="M -90 0 L -100 -90 L -50 -40 L 0 -110 L 50 -40 L 100 -90 L 90 0 Z" fill="#FFD23F" stroke={C.linha} strokeWidth={9} strokeLinejoin="round" />
						<circle cx={0} cy={-40} r={12} fill="#FF5C8A" />
					</g>
				)}
			</g>
		);
	};
	switch (b.cena) {
		case 'gancho': {
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.2 * entra})`}>
					<Sentado f={f} piscar={piscar} olhos={f > em(b, 'seven') ? 'arregalados' : 'abertos'} />
				</g>
			);
			const kx = q('seven', 8);
			extra = (
				<g>
					<Texto x={540} y={320} tam={104} cor="#fff" borda={forte} s={spring({frame: f, fps, config: {damping: 9}})}>HOW OLD IS</Texto>
					<Texto x={540} y={435} tam={104} cor="#fff" borda={forte} s={spring({frame: f - 6, fps, config: {damping: 9}})}>YOUR CAT IN</Texto>
					<Texto x={540} y={565} tam={120} cor="#FFD23F" s={spring({frame: f - 12, fps, config: {damping: 9}})} rot={-3}>HUMAN YEARS?</Texto>
					<g transform={`translate(860 820) scale(${q('seven')}) rotate(10)`}>
						<Texto x={0} y={0} tam={130} cor="#fff" borda={forte}>x7?</Texto>
						{kx > 0 && <g transform={`translate(0 -40) scale(${kx * 1.6})`}><Icone tipo="xis" f={f} /></g>}
					</g>
					<g transform={`translate(200 820) scale(${q('human') * 0.8})`}><Icone tipo="calendario" f={f} txt="?" /></g>
				</g>
			);
			break;
		}
		case 'fim': {
			const fala = f < b.fala && Math.floor(f / 5) % 2 === 0;
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.1 * entra})`}>
					<Sentado f={f} piscar={piscar} olhos={f > em(b, 'comments') ? 'feliz' : 'abertos'} boca={fala ? 'aberta' : 'w'} />
				</g>
			);
			const linhasT = ['1 = 15', '2 = 24', 'then +4/year'];
			extra = (
				<g>
					<Texto x={540} y={300} tam={96} cor="#fff" borda={forte} s={entra}>CHEAT SHEET</Texto>
					<g transform={`translate(540 520) scale(${spring({frame: f - 6, fps, config: {damping: 9}})}) rotate(-2)`}>
						<rect x={-330} y={-150} width={660} height={300} rx={40} fill="#fff" stroke={C.linha} strokeWidth={9} />
						{linhasT.map((t, i) => (
							<Texto key={i} x={0} y={-60 + i * 95} tam={76} cor={i === 2 ? '#FF5C8A' : forte} borda="#fff">{t}</Texto>
						))}
					</g>
					{coracoes('comments', [[180, 820, 1.1], [900, 800, 1.3]])}
				</g>
			);
			break;
		}
		default: {
			const I = IDADES[b.cena];
			const t = em(b, I.w);
			const conta = Math.round(interpolate(f, [t - 4, t + 16], [0, I.humano], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
			const kh = q(I.w, -4);
			const kf = q(I.w, 22);
			gato = (
				<g transform={`translate(330 ${chao + 40}) scale(${I.esc * entra})`}>
					<Sentado f={f} piscar={piscar} olhos={I.gato >= 15 ? 'feliz' : 'abertos'} />
					{acessorio(I.acess)}
				</g>
			);
			extra = (
				<g>
					<g transform={`translate(790 720) scale(${spring({frame: f - 6, fps, config: {damping: 9}})})`}>
						<circle r={150} fill="#fff" stroke={C.linha} strokeWidth={9} />
						<Texto x={0} y={-48} tam={50} cor={forte} borda="#fff">CAT</Texto>
						<Texto x={0} y={60} tam={140} cor={forte} borda="#fff">{String(I.gato)}</Texto>
					</g>
					{kh > 0 && (
						<g transform={`translate(790 1050) scale(${kh})`}>
							<circle r={150} fill="#FFD23F" stroke={C.linha} strokeWidth={9} />
							<Texto x={0} y={-48} tam={50} cor="#fff" borda={forte}>HUMAN</Texto>
							<Texto x={0} y={60} tam={140} cor="#fff" borda={forte}>{String(conta)}</Texto>
							<Texto x={-200} y={-150} tam={110} cor={forte} borda="#fff">=</Texto>
						</g>
					)}
					{kf > 0 && (
						<g transform={`translate(330 590) rotate(-6) scale(${kf})`}>
							<Texto x={0} y={0} tam={74} cor="#FFD23F">{I.frase}</Texto>
						</g>
					)}
					{I.gato === 1 && <g transform={`translate(560 1300) scale(${q('teenager') * 0.6})`}><Icone tipo="bolo" f={f} txt="1" /></g>}
					{I.gato === 15 && coracoes('cuddles', [[150, 800, 1], [560, 760, 0.8]])}
					{I.gato === 20 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${130 + i * 200} ${780 - (i % 2) * 70}) scale(${q('legend', i * 4) * 0.7})`}><Icone tipo="brilho" f={f} /></g>)}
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
