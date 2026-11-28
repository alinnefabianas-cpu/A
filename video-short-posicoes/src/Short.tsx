import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Barriga, C, Lado, Pao, Rosca, Sentado} from './Gatinho';
import {BLOCOS, DURACAO_TOTAL, em, type Bloco} from './roteiro';

const FONTE = 'Fredoka';
const fonteCss = `@font-face{font-family:Fredoka;src:url(${staticFile('fontes/Fredoka.woff2')}) format('woff2');font-weight:700;}`;

const FUNDOS: Record<string, [string, string, string]> = {
	gancho: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
	pao: ['#E2F0FF', '#BFDDFF', '#3D8BFD'],
	rosca: ['#FFF3D1', '#FFE09A', '#F28C28'],
	lado: ['#E3F8E8', '#BDEBC8', '#2FA35B'],
	rosto: ['#F1E6FF', '#DCC6FF', '#8A5CF6'],
	barriga: ['#FFE6E0', '#FFC4B8', '#F0513F'],
	fim: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
};
const NUM: Record<string, string> = {pao: '1/5', rosca: '2/5', lado: '3/5', rosto: '4/5', barriga: '5/5'};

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
	switch (b.cena) {
		case 'gancho':
		case 'fim': {
			const fala = b.cena === 'fim' && f < b.fala && Math.floor(f / 5) % 2 === 0;
			gato = (
				<g transform={`translate(540 ${chao + 40}) scale(${1.25 * entra})`}>
					<Sentado f={f} piscar={piscar} olhos={b.cena === 'fim' && f > em(b, 'comments') ? 'feliz' : 'abertos'} boca={fala ? 'aberta' : 'w'} />
				</g>
			);
			if (b.cena === 'gancho') {
				const q = (w: string) => spring({frame: f - em(b, w), fps, config: {damping: 8}});
				extra = (
					<g>
						<Texto x={540} y={330} tam={92} cor="#fff" borda={forte} s={spring({frame: f, fps, config: {damping: 9}})}>WHAT YOUR CAT'S</Texto>
						<Texto x={540} y={450} tam={98} cor="#FFD23F" s={spring({frame: f - 6, fps, config: {damping: 9}})} rot={-3}>SLEEPING POSITION</Texto>
						<Texto x={540} y={560} tam={92} cor="#fff" borda={forte} s={spring({frame: f - 12, fps, config: {damping: 9}})}>REALLY MEANS</Texto>
						<Texto x={200} y={820} tam={130} cor={forte} borda="#fff" s={q('secretly')} rot={-14}>?</Texto>
						<Texto x={880} y={760} tam={110} cor={forte} borda="#fff" s={q('feels')} rot={12}>?</Texto>
						<Coracao x={850} y={1000} s={q('feels') * 1.2} />
					</g>
				);
			} else {
				const mini = [
					{el: <Pao f={f} />, s: 0.3},
					{el: <Rosca f={f} />, s: 0.3},
					{el: <Lado f={f} />, s: 0.22},
					{el: <Pao f={f} pataRosto />, s: 0.3},
					{el: <Barriga f={f} />, s: 0.27},
				];
				extra = (
					<g>
						<Texto x={540} y={300} tam={100} cor="#fff" borda={forte} s={entra}>WHICH ONE IS</Texto>
						<Texto x={540} y={420} tam={120} cor="#FFD23F" s={spring({frame: f - 6, fps, config: {damping: 9}})} rot={-3}>YOUR CAT?</Texto>
						{mini.map((m, i) => {
							const x = 130 + i * 205;
							const k = spring({frame: f - 10 - i * 5, fps, config: {damping: 9}});
							return (
								<g key={i} transform={`translate(${x} 640)`}>
									<circle cy={-50} r={95 * k} fill="#fff" stroke={C.linha} strokeWidth={7} />
									<g transform={`translate(0 0) scale(${m.s * k})`}>{m.el}</g>
									<Texto x={0} y={90} tam={54} cor={forte} borda="#fff" s={k}>{String(i + 1)}</Texto>
								</g>
							);
						})}
						<Coracao x={250} y={900} s={spring({frame: f - em(b, 'comments'), fps, config: {damping: 8}}) * 1.1} />
						<Coracao x={840} y={860} s={spring({frame: f - em(b, 'comments') - 5, fps, config: {damping: 8}}) * 1.4} />
					</g>
				);
			}
			break;
		}
		case 'pao':
		case 'rosto':
			gato = (
				<g transform={`translate(560 ${chao}) scale(${1.25 * entra})`}>
					<Almofada w={560} cor={forte} />
					<Pao f={f} pataRosto={b.cena === 'rosto' && f > em(b, 'paw') - 4} />
				</g>
			);
			extra =
				b.cena === 'rosto' ? (
					<g>
						<g transform={`translate(860 640) rotate(${f * 0.7}) scale(${spring({frame: f - em(b, 'bright'), fps, config: {damping: 8}})})`}>
							{Array.from({length: 10}, (_, i) => (
								<path key={i} d="M 0 -95 L 0 -135" stroke="#FFB800" strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 36})`} />
							))}
							<circle r={78} fill="#FFD23F" stroke={C.linha} strokeWidth={8} />
						</g>
						<Zzz x={330} y={830} f={f} cor={forte} />
					</g>
				) : (
					<g>
						<Zzz x={330} y={830} f={f} cor={forte} />
						<Texto x={830} y={760} tam={80} cor="#fff" borda={forte} s={spring({frame: f - em(b, 'alert'), fps, config: {damping: 8}})} rot={10}>!</Texto>
					</g>
				);
			break;
		case 'rosca': {
			const frio = spring({frame: f - em(b, 'chilly'), fps, config: {damping: 9}});
			gato = (
				<g transform={`translate(540 ${chao}) scale(${1.3 * entra})`}>
					<Almofada w={560} cor={forte} />
					<Rosca f={f} />
				</g>
			);
			extra = (
				<g>
					<Zzz x={720} y={760} f={f} cor={forte} />
					{[0, 1, 2].map((i) => (
						<path key={i} transform={`translate(${170 + i * 110} ${700 + (i % 2) * 70 + Math.sin(f * 0.05 + i) * 15}) scale(${frio}) rotate(${f + i * 20})`} d="M0 -34 L0 34 M-29 -17 L29 17 M-29 17 L29 -17" stroke="#7CC6FF" strokeWidth={10} strokeLinecap="round" />
					))}
					<Coracao x={880} y={1010} s={spring({frame: f - em(b, 'safe'), fps, config: {damping: 8}}) * 1.1} />
				</g>
			);
			break;
		}
		case 'lado':
			gato = (
				<g transform={`translate(520 ${chao}) scale(${1.05 * entra})`}>
					<Almofada w={820} cor={forte} />
					<Lado f={f} />
				</g>
			);
			extra = (
				<g>
					<Zzz x={250} y={890} f={f} cor={forte} />
					<Coracao x={820} y={860} s={spring({frame: f - em(b, 'happy'), fps, config: {damping: 8}}) * 1.2} />
					<Coracao x={930} y={760} s={spring({frame: f - em(b, 'happy') - 6, fps, config: {damping: 8}}) * 0.8} />
				</g>
			);
			break;
		case 'barriga': {
			const t = em(b, 'trap');
			const arm = interpolate(f, [t - 2, t + 4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
			const maoY = interpolate(f, [em(b, 'careful'), t - 2, t + 2, t + 14], [-300, 840, 840, -300], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
			const tremor = arm > 0 && f < t + 14 ? Math.sin(f * 3) * 8 : 0;
			gato = (
				<g transform={`translate(${560 + tremor} ${chao}) scale(${1.2 * entra})`}>
					<Almofada w={640} cor={forte} />
					<Barriga f={f} armadilha={arm} />
				</g>
			);
			extra = (
				<g>
					{arm === 0 && <Coracao x={560} y={820} s={spring({frame: f - em(b, 'trust'), fps, config: {damping: 8}}) * 1.3} />}
					<g transform={`translate(600 ${maoY})`}>
						<path d="M -50 -400 L -50 -60 M 50 -400 L 50 -60" stroke={C.linha} strokeWidth={10} />
						<rect x={-50} y={-400} width={100} height={340} fill="#FFDCC4" />
						<path d="M -70 -80 Q -80 30 0 40 Q 80 30 70 -80 Z" fill="#FFDCC4" stroke={C.linha} strokeWidth={9} strokeLinejoin="round" />
					</g>
					{arm > 0.5 && (
						<g transform={`translate(560 760) scale(${spring({frame: f - t, fps, config: {damping: 7}})})`}>
							<path d="M0 -110 L30 -40 L105 -50 L50 5 L85 80 L0 40 L-85 80 L-50 5 L-105 -50 L-30 -40 Z" fill="#FFD23F" stroke={C.linha} strokeWidth={8} strokeLinejoin="round" />
							<Texto x={0} y={22} tam={64} cor={forte} borda="#fff">GOTCHA!</Texto>
						</g>
					)}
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
