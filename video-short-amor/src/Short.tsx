import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Joaninha, RatoBrinquedo, Sentado} from './Gatinho';
import {BLOCOS, DURACAO_TOTAL, em, type Bloco} from './roteiro';

const FONTE = 'Fredoka';
const fonteCss = `@font-face{font-family:Fredoka;src:url(${staticFile('fontes/Fredoka.woff2')}) format('woff2');font-weight:700;}`;

const FUNDOS: Record<string, [string, string, string]> = {
	gancho: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
	piscada: ['#E2F0FF', '#BFDDFF', '#3D8BFD'],
	cabecada: ['#F1E6FF', '#DCC6FF', '#8A5CF6'],
	amassar: ['#FFF3D1', '#FFE09A', '#F28C28'],
	rabo: ['#E3F8E8', '#BDEBC8', '#2FA35B'],
	presente: ['#FFE6E0', '#FFC4B8', '#F0513F'],
	fim: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
};
const NUM: Record<string, string> = {piscada: '1/5', cabecada: '2/5', amassar: '3/5', rabo: '4/5', presente: '5/5'};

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
	switch (b.cena) {
		case 'gancho': {
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.25 * entra})`}>
					<Sentado f={f} piscar={piscar} />
				</g>
			);
			extra = (
				<g>
					<Texto x={540} y={330} tam={96} cor="#fff" borda={forte} s={spring({frame: f, fps, config: {damping: 9}})}>5 SECRET WAYS</Texto>
					<Texto x={540} y={445} tam={96} cor="#fff" borda={forte} s={spring({frame: f - 6, fps, config: {damping: 9}})}>YOUR CAT SAYS</Texto>
					<Texto x={540} y={575} tam={124} cor="#FFD23F" s={spring({frame: f - 12, fps, config: {damping: 9}})} rot={-3}>I LOVE YOU</Texto>
					{coracoes('secret', [[190, 820, 1.2], [890, 780, 1.5], [860, 1010, 0.9]])}
				</g>
			);
			break;
		}
		case 'piscada': {
			const t0 = em(b, 'slowly');
			const c = f < t0 ? -1 : (f - t0) % 60;
			const pl = c < 0 ? piscar : c < 16 ? Math.sin((c / 16) * Math.PI / 2) : c < 28 ? 1 : c < 44 ? Math.cos(((c - 28) / 16) * Math.PI / 2) : 0;
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.25 * entra})`}>
					<Sentado f={f} piscar={pl} />
				</g>
			);
			extra = <g>{coracoes('trust', [[220, 760, 1.1], [860, 720, 1.4], [900, 960, 0.9], [170, 980, 0.8]])}</g>;
			break;
		}
		case 'cabecada': {
			const k = interpolate(f, [8, 26], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
			const esfrega = Math.sin(f * 0.22);
			gato = (
				<g transform={`translate(470 ${chao + 40}) scale(${1.2 * entra})`}>
					<Sentado f={f} olhos="feliz" cabX={k * (55 + esfrega * 25)} cabRot={k * (16 + esfrega * 8)} />
				</g>
			);
			extra = (
				<g>
					<g transform={`translate(${interpolate(k, [0, 1], [1300, 815])} 860)`}>
						<rect x={0} y={-48} width={400} height={96} fill="#FFDCC4" />
						<path d="M 0 -48 L 400 -48 M 0 48 L 400 48" stroke={C.linha} strokeWidth={10} />
						<path d="M 10 -60 Q -110 -70 -120 0 Q -110 60 10 58 Z" fill="#FFDCC4" stroke={C.linha} strokeWidth={9} strokeLinejoin="round" />
					</g>
					{[0, 1, 2, 3].map((i) => {
						const a = q('scent', i * 4);
						return a <= 0 ? null : (
							<path key={i} transform={`translate(${700 + i * 55} ${640 - ((f * 2 + i * 40) % 160)}) scale(${a})`} d="M 0 0 q 20 -20 0 -40 q -20 -20 0 -40" stroke="#B58CFF" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.8} />
						);
					})}
					{coracoes('family', [[200, 760, 1.2], [300, 600, 0.8], [880, 1060, 0.9]])}
				</g>
			);
			break;
		}
		case 'amassar':
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.25 * entra})`}>
					<ellipse cx={0} cy={10} rx={300} ry={55} fill="#FFB3C7" stroke={C.linha} strokeWidth={9} />
					<path d="M -260 10 q 20 -16 40 0 q 20 -16 40 0 M 180 12 q 20 -16 40 0" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
					<Sentado f={f} olhos="feliz" amassar />
				</g>
			);
			extra = (
				<g>
					{[0, 1].map((i) => (
						<Texto key={i} x={i ? 880 : 200} y={820 - ((f * 1.5 + i * 60) % 120)} tam={64} cor="#fff" borda={forte} rot={i ? 12 : -12} s={entra}>
							purr
						</Texto>
					))}
					{coracoes('safe', [[540, 640, 1.3], [880, 980, 0.9], [200, 1000, 0.9]])}
				</g>
			);
			break;
		case 'rabo': {
			const anel = q('hook');
			gato = (
				<g transform={`translate(470 ${chao + 40}) scale(${1.2 * entra})`}>
					<Sentado f={f} rabo="alto" />
				</g>
			);
			extra = (
				<g>
					{anel > 0 && <circle cx={470 + 180 * 1.2} cy={chao + 40 - 470 * 1.2} r={95 * anel} fill="none" stroke="#FF5C8A" strokeWidth={10} strokeDasharray="22 16" transform={`rotate(${f * 2} ${470 + 180 * 1.2} ${chao + 40 - 470 * 1.2})`} />}
					{q('hello') > 0 && (
						<g transform={`translate(270 700) scale(${q('hello')}) rotate(-8)`}>
							<path d="M -170 -70 Q -170 -120 -110 -120 L 110 -120 Q 170 -120 170 -70 L 170 10 Q 170 60 110 60 L 0 60 L -40 120 L -50 60 L -110 60 Q -170 60 -170 10 Z" fill="#fff" stroke={C.linha} strokeWidth={9} strokeLinejoin="round" />
							<Texto x={0} y={-10} tam={80} cor={forte} borda="#fff">HELLO!</Texto>
						</g>
					)}
				</g>
			);
			break;
		}
		case 'presente':
			gato = (
				<g transform={`translate(600 ${chao + 40}) scale(${1.2 * entra})`}>
					<Sentado f={f} olhos={f > em(b, 'favorite') ? 'feliz' : 'abertos'} piscar={piscar} />
				</g>
			);
			extra = (
				<g>
					<g transform={`translate(270 ${chao + 30}) scale(${q('toy') * 1.2})`}>
						<RatoBrinquedo />
					</g>
					<g transform={`translate(330 ${chao - 160 + Math.sin(f * 0.2) * 10}) rotate(${Math.sin(f * 0.3) * 10}) scale(${q('bug') * 1.1})`}>
						<Joaninha />
					</g>
					{[0, 1, 2].map((i) => {
						const a = q('toy', i * 4);
						return a <= 0 ? null : <path key={i} transform={`translate(${180 + i * 110} ${1060 - i * 40}) rotate(${f * 2}) scale(${a * (0.5 + 0.2 * Math.sin(f * 0.2 + i))})`} d="M0 -30 Q5 -5 30 0 Q5 5 0 30 Q-5 5 -30 0 Q-5 -5 0 -30Z" fill="#FFD23F" stroke={C.linha} strokeWidth={5} />;
					})}
					{coracoes('favorite', [[860, 700, 1.3], [720, 600, 0.8]])}
				</g>
			);
			break;
		case 'fim': {
			const fala = f < b.fala && Math.floor(f / 5) % 2 === 0;
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.25 * entra})`}>
					<Sentado f={f} piscar={piscar} olhos={f > em(b, 'comments') ? 'feliz' : 'abertos'} boca={fala ? 'aberta' : 'w'} />
				</g>
			);
			const mini = [
				<Sentado key={0} f={f} olhos="fechados" />,
				<Sentado key={1} f={f} olhos="feliz" cabX={50} cabRot={18} />,
				<Sentado key={2} f={f} olhos="feliz" amassar />,
				<Sentado key={3} f={f} rabo="alto" />,
				<g key={4}>
					<Sentado f={f} />
					<g transform="translate(-150 0)">
						<RatoBrinquedo s={0.9} />
					</g>
				</g>,
			];
			extra = (
				<g>
					<Texto x={540} y={300} tam={100} cor="#fff" borda={forte} s={entra}>WHICH ONE DOES</Texto>
					<Texto x={540} y={420} tam={120} cor="#FFD23F" s={spring({frame: f - 6, fps, config: {damping: 9}})} rot={-3}>YOUR CAT DO?</Texto>
					{mini.map((el, i) => {
						const x = 130 + i * 205;
						const k = spring({frame: f - 10 - i * 5, fps, config: {damping: 9}});
						return (
							<g key={i} transform={`translate(${x} 640)`}>
								<circle cy={-50} r={95 * k} fill="#fff" stroke={C.linha} strokeWidth={7} />
								<g transform={`translate(0 25) scale(${0.21 * k})`}>{el}</g>
								<Texto x={0} y={90} tam={54} cor={forte} borda="#fff" s={k}>{String(i + 1)}</Texto>
							</g>
						);
					})}
					{coracoes('comments', [[250, 900, 1.1], [840, 860, 1.4]])}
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
