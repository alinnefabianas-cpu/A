import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Sentado} from './Gatinho';
import {Icone, type IconeTipo} from './Kawaii';
import {BLOCOS, DURACAO_TOTAL, em, type Bloco} from './roteiro';

const FONTE = 'Fredoka';
const fonteCss = `@font-face{font-family:Fredoka;src:url(${staticFile('fontes/Fredoka.woff2')}) format('woff2');font-weight:700;}`;

const FUNDOS: Record<string, [string, string, string]> = {
	gancho: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
	feliz: ['#FFF3D1', '#FFE09A', '#F28C28'],
	fome: ['#FFE6E0', '#FFC4B8', '#F0513F'],
	bebe: ['#E2F0FF', '#BFDDFF', '#3D8BFD'],
	calma: ['#F1E6FF', '#DCC6FF', '#8A5CF6'],
	cura: ['#E3F8E8', '#BDEBC8', '#2FA35B'],
	fim: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
};
const NUM: Record<string, string> = {feliz: '#1', fome: '#2', bebe: '#3', calma: '#4', cura: '#5'};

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
	const ondas = (x: number, y: number, s = 1) => (
		<g>
			<g transform={`translate(${x + 150} ${y}) scale(${s})`}><Icone tipo="som" f={f} cor={forte} /></g>
			<g transform={`translate(${x - 150} ${y}) scale(${-s} ${s})`}><Icone tipo="som" f={f} cor={forte} /></g>
		</g>
	);
	const purr = (x: number, y: number, k: number, txt = 'purr~', rot = -8) =>
		k > 0 ? (
			<g transform={`translate(${x} ${y + Math.sin(f * 0.1) * 10}) rotate(${rot}) scale(${k})`}>
				<Icone tipo="balao" f={f} txt={txt} cor={forte} />
			</g>
		) : null;
	switch (b.cena) {
		case 'gancho':
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.2 * entra})`}>
					<Sentado f={f} piscar={piscar} olhos={f > em(b, 'secret') ? 'abertos' : 'feliz'} />
				</g>
			);
			extra = (
				<g>
					<Texto x={540} y={320} tam={110} cor="#fff" borda={forte} s={spring({frame: f, fps, config: {damping: 9}})}>WHY DOES</Texto>
					<Texto x={540} y={440} tam={110} cor="#fff" borda={forte} s={spring({frame: f - 6, fps, config: {damping: 9}})}>YOUR CAT</Texto>
					<Texto x={540} y={570} tam={130} cor="#FFD23F" s={spring({frame: f - 12, fps, config: {damping: 9}})} rot={-3}>PURR?</Texto>
					{ondas(540, 900)}
					<g transform={`translate(880 760) scale(${q('always')})`}><Icone tipo="interrogacao" f={f} cor={forte} /></g>
				</g>
			);
			break;
		case 'feliz':
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.15 * entra})`}>
					<Sentado f={f} olhos="feliz" amassar />
				</g>
			);
			extra = (
				<g>
					{ondas(540, 880)}
					{purr(780, 700, q('purr'))}
					{coracoes('relaxed', [[220, 740, 1.1], [870, 1020, 0.9]])}
				</g>
			);
			break;
		case 'fome': {
			const grito = Math.floor(f / 8) % 2 === 0 && f > em(b, 'cry');
			gato = (
				<g transform={`translate(400 ${chao + 40}) scale(${1.1 * entra})`}>
					<Sentado f={f} olhos="arregalados" boca={grito ? 'aberta' : 'w'} cabRot={-8} />
				</g>
			);
			extra = (
				<g>
					<g transform={`translate(820 ${chao + 10}) scale(${q('feed') * 1.1})`}><Icone tipo="tigela" f={f} /></g>
					{purr(780, 640, q('cry'), 'purr-MEOW!', 6)}
					{q('baby') > 0 && (
						<g transform={`translate(800 980) scale(${q('baby') * 0.9})`}>
							<circle r={70} fill="#FFE1D2" stroke={C.linha} strokeWidth={8} />
							<path d="M -22 -6 q 8 -8 16 0 M 6 -6 q 8 -8 16 0" stroke={C.linha} strokeWidth={6} fill="none" strokeLinecap="round" />
							<ellipse cx={0} cy={26} rx={18} ry={14} fill="#E56B7E" stroke={C.linha} strokeWidth={5} />
							<path d="M -40 -60 Q 0 -90 40 -60" stroke={C.linha} strokeWidth={6} fill="none" strokeLinecap="round" />
						</g>
					)}
				</g>
			);
			break;
		}
		case 'bebe':
			gato = (
				<g>
					<g transform={`translate(330 ${chao + 40}) scale(${1.05 * entra})`}>
						<Sentado f={f} olhos="feliz" cabRot={12} cabX={20} />
					</g>
					<g transform={`translate(780 ${chao + 40}) scale(${0.55 * spring({frame: f - em(b, 'Kittens'), fps, config: {damping: 9}})})`}>
						<Sentado f={f + 30} olhos="fechados" />
					</g>
				</g>
			);
			extra = (
				<g>
					{purr(820, 850, q('days'), 'purr!', 8)}
					{coracoes('okay', [[560, 720, 1.2], [930, 760, 0.8]])}
				</g>
			);
			break;
		case 'calma':
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.15 * entra})`}>
					<Sentado f={f} olhos="fechados" cabRot={-6} />
					<g transform="translate(48 -10)">
						<rect x={-52} y={-26} width={104} height={46} rx={14} fill="#FFE1EC" stroke={C.linha} strokeWidth={7} transform="rotate(-12)" />
						<path d="M -18 -4 L 18 -4 M 0 -20 L 0 12" stroke="#FF8FB1" strokeWidth={7} strokeLinecap="round" transform="rotate(-12)" />
					</g>
				</g>
			);
			extra = (
				<g>
					<g transform={`translate(230 720) scale(${q('stressed') * 0.9})`}><Icone tipo="gotas" f={f} /></g>
					{ondas(540, 900, 0.9)}
					{purr(820, 680, q('calm'), 'purr...', 6)}
				</g>
			);
			break;
		case 'cura': {
			const kw = q('twenty');
			gato = (
				<g transform={`translate(330 ${chao + 40}) scale(${1.0 * entra})`}>
					<Sentado f={f} olhos="feliz" />
				</g>
			);
			extra = (
				<g>
					{kw > 0 && (
						<g transform={`translate(780 700) scale(${kw})`}>
							<rect x={-210} y={-120} width={420} height={240} rx={40} fill="#fff" stroke={C.linha} strokeWidth={9} />
							<path d={Array.from({length: 40}, (_, i) => `${i ? 'L' : 'M'} ${-180 + i * 9} ${Math.sin(i * 0.9 + f * 0.4) * 40 - 15}`).join(' ')} stroke={forte} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
							<Texto x={0} y={90} tam={52} cor={forte} borda="#fff">25-150 Hz</Texto>
						</g>
					)}
					<g transform={`translate(800 1090) scale(${q('bones') * 0.9}) rotate(-12)`}><Icone tipo="osso" f={f} /></g>
					{[0, 1, 2].map((i) => <g key={i} transform={`translate(${660 + i * 140} ${980 - (i % 2) * 60}) scale(${q('heal', i * 4) * 0.45})`}><Icone tipo="brilho" f={f} /></g>)}
				</g>
			);
			break;
		}
		case 'fim': {
			const fala = f < b.fala && Math.floor(f / 5) % 2 === 0;
			gato = (
				<g transform={`translate(540 ${chao + 60}) scale(${1.0 * entra})`}>
					<Sentado f={f} piscar={piscar} olhos={f > em(b, 'comments') ? 'feliz' : 'abertos'} boca={fala ? 'aberta' : 'w'} />
				</g>
			);
			const lista = ['1. happy', '2. feed me!', '3. baby talk', '4. self-care', '5. healing?'];
			extra = (
				<g>
					<Texto x={540} y={250} tam={96} cor="#fff" borda={forte} s={entra}>LOOK FOR CLUES!</Texto>
					<g transform={`translate(540 500) scale(${spring({frame: f - 6, fps, config: {damping: 9}})}) rotate(-2)`}>
						<rect x={-300} y={-210} width={600} height={400} rx={40} fill="#fff" stroke={C.linha} strokeWidth={9} />
						{lista.map((t, i) => <Texto key={i} x={0} y={-140 + i * 72} tam={58} cor={forte} borda="#fff">{t}</Texto>)}
					</g>
					{coracoes('comments', [[170, 860, 1.1], [910, 840, 1.3]])}
				</g>
			);
			break;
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
