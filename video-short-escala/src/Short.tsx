import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, Pao, Sentado} from './Gatinho';
import {Icone, type IconeTipo} from './Kawaii';
import {BLOCOS, DURACAO_TOTAL, em, type Bloco} from './roteiro';

const FONTE = 'Fredoka';
const fonteCss = `@font-face{font-family:Fredoka;src:url(${staticFile('fontes/Fredoka.woff2')}) format('woff2');font-weight:700;}`;

const FUNDOS: Record<string, [string, string, string]> = {
	gancho: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
	calor: ['#FFF3D1', '#FFE09A', '#F28C28'],
	alto: ['#E3F8E8', '#BDEBC8', '#2FA35B'],
	atencao: ['#FFE6E0', '#FFC4B8', '#F0513F'],
	confianca: ['#E2F0FF', '#BFDDFF', '#3D8BFD'],
	dono: ['#F1E6FF', '#DCC6FF', '#8A5CF6'],
	fim: ['#FFE3EC', '#FFC9DA', '#FF6F91'],
};
const NUM: Record<string, string> = {calor: '#1', alto: '#2', atencao: '#3', confianca: '#4', dono: '#5'};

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


/** Humano kawaii (origem = pés). `cara` muda a expressão. */
const Humano: React.FC<{f: number; cara?: 'feliz' | 'surpresa' | 'apaixonado'; abraco?: boolean}> = ({f, cara = 'feliz', abraco}) => {
	const L = {stroke: C.linha, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
	const resp = Math.sin(f * 0.08) * 4;
	return (
		<g>
			<path d="M -190 0 Q -200 -380 -120 -470 Q 0 -520 120 -470 Q 200 -380 190 0 Z" fill="#8FC9FF" {...L} />
			<path d="M -60 -480 Q 0 -440 60 -480" fill="none" {...L} strokeWidth={7} />
			{(() => {
				const d = abraco ? 'M -170 -380 Q -60 -230 40 -270 M 170 -380 Q 60 -230 -40 -270' : 'M -175 -380 Q -230 -200 -190 -90 M 175 -380 Q 230 -200 190 -90';
				return (
					<g>
						<path d={d} fill="none" stroke={C.linha} strokeWidth={88} strokeLinecap="round" />
						<path d={d} fill="none" stroke="#8FC9FF" strokeWidth={70} strokeLinecap="round" />
					</g>
				);
			})()}
			<g transform={`translate(0 ${-640 + resp})`}>
				<circle r={140} fill="#FFE1CC" {...L} />
				<path d="M -140 -20 Q -150 -150 0 -155 Q 150 -150 140 -20 Q 100 -100 0 -95 Q -100 -100 -140 -20 Z" fill="#7A4A2E" {...L} />
				{cara === 'surpresa' ? (
					<>
						<circle cx={-48} cy={10} r={14} fill={C.linha} />
						<circle cx={48} cy={10} r={14} fill={C.linha} />
						<ellipse cx={0} cy={70} rx={18} ry={22} fill="#E56B7E" {...L} strokeWidth={6} />
					</>
				) : cara === 'apaixonado' ? (
					<>
						<path transform="translate(-48 10) scale(0.45)" d="M0 30 C -60 -10 -40 -60 0 -30 C 40 -60 60 -10 0 30 Z" fill="#FF5C8A" stroke={C.linha} strokeWidth={8} />
						<path transform="translate(48 10) scale(0.45)" d="M0 30 C -60 -10 -40 -60 0 -30 C 40 -60 60 -10 0 30 Z" fill="#FF5C8A" stroke={C.linha} strokeWidth={8} />
						<path d="M -30 60 Q 0 90 30 60" fill="none" {...L} strokeWidth={7} />
					</>
				) : (
					<>
						<path d="M -64 14 Q -48 -2 -32 14 M 32 14 Q 48 -2 64 14" fill="none" {...L} strokeWidth={7} />
						<path d="M -30 60 Q 0 88 30 60" fill="none" {...L} strokeWidth={7} />
					</>
				)}
				<ellipse cx={-85} cy={50} rx={22} ry={12} fill="#FF8FA3" opacity={0.6} />
				<ellipse cx={85} cy={50} rx={22} ry={12} fill="#FF8FA3" opacity={0.6} />
			</g>
		</g>
	);
};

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
	const H = 1230; // pés do humano
	const humanoEl = (cara?: 'feliz' | 'surpresa' | 'apaixonado', abraco?: boolean) => (
		<g transform={`translate(540 ${H + 40}) scale(${1.05 * entra})`}>
			<Humano f={f} cara={cara} abraco={abraco} />
		</g>
	);
	const balao = (x: number, y: number, k: number, txt: string, rot = -6) =>
		k > 0 ? (
			<g transform={`translate(${x} ${y + Math.sin(f * 0.1) * 8}) rotate(${rot}) scale(${k})`}>
				<Icone tipo="balao" f={f} txt={txt} cor={forte} />
			</g>
		) : null;
	const cheiro = (x: number, y: number, k: number) =>
		k > 0 ? (
			<g>
				{[0, 1, 2, 3, 4].map((i) => (
					<path key={i} transform={`translate(${x - 160 + i * 80} ${y - ((f * 2.2 + i * 37) % 200)}) scale(${k})`} d="M 0 0 q 22 -22 0 -44 q -22 -22 0 -44" stroke="#B58CFF" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.85} />
				))}
			</g>
		) : null;
	switch (b.cena) {
		case 'gancho':
			gato = (
				<g>
					{humanoEl('surpresa')}
					<g transform={`translate(${540 + 150} ${H + 40 - 1.05 * 480}) scale(${0.42 * spring({frame: f - 8, fps, config: {damping: 9}})})`}>
						<Sentado f={f} piscar={piscar} />
					</g>
				</g>
			);
			extra = (
				<g>
					<Texto x={540} y={250} tam={96} cor="#fff" borda={forte} s={spring({frame: f, fps, config: {damping: 9}})}>WHY DOES YOUR CAT</Texto>
					<Texto x={540} y={370} tam={120} cor="#FFD23F" s={spring({frame: f - 6, fps, config: {damping: 9}})} rot={-3}>CLIMB ON YOU?</Texto>
					<g transform={`translate(190 720) scale(${q('climb')})`}><Icone tipo="interrogacao" f={f} cor={forte} /></g>
					<g transform={`translate(900 680) scale(${q('shocking')})`}><Texto x={0} y={0} tam={150} cor="#FF5A5A" borda="#fff">!!</Texto></g>
				</g>
			);
			break;
		case 'calor':
			gato = (
				<g>
					{humanoEl('feliz')}
					<g transform={`translate(560 ${H - 230}) scale(${0.42 * entra})`}>
						<Pao f={f} olhos="fechados" />
					</g>
				</g>
			);
			extra = (
				<g>
					{[0, 1, 2].map((i) => {
						const k = q('warm', i * 4);
						return k > 0 ? <path key={i} transform={`translate(${430 + i * 110} ${860 - ((f * 1.5 + i * 30) % 90)}) scale(${k})`} d="M 0 0 q 15 -20 0 -40 q -15 -20 0 -40" stroke="#FF8A5C" strokeWidth={10} strokeLinecap="round" fill="none" /> : null;
					})}
					<g transform={`translate(900 860) scale(${q('heater') * 1.1})`}><Icone tipo="termometro" f={f} /></g>
				</g>
			);
			break;
		case 'alto':
			gato = (
				<g>
					{humanoEl('feliz')}
					<g transform={`translate(${540 + 150} ${H + 40 - 1.05 * 480}) scale(${0.42 * entra})`}>
						<Sentado f={f} olhos={f > em(b, 'everything') ? 'arregalados' : 'abertos'} cabRot={-10} />
					</g>
				</g>
			);
			extra = (
				<g>
					<g transform={`translate(880 450) scale(${q('lookout') * 0.6})`}><Icone tipo="olho" f={f} cor="#7BC67E" /></g>
					{q('everything') > 0 && [0, 1, 2].map((i) => <path key={i} d={`M 760 640 L ${980 - i * 20} ${560 + i * 70}`} stroke="#FFD23F" strokeWidth={10} strokeLinecap="round" strokeDasharray="20 18" opacity={q('everything')} />)}
				</g>
			);
			break;
		case 'atencao': {
			const grito = Math.floor(f / 7) % 2 === 0;
			gato = (
				<g>
					{humanoEl(f > em(b, 'Now') ? 'surpresa' : 'feliz')}
					<g transform={`translate(560 ${H - 140}) scale(${0.5 * entra})`}>
						<Sentado f={f} olhos="arregalados" boca={grito ? 'aberta' : 'w'} />
					</g>
				</g>
			);
			extra = (
				<g>
					{balao(250, 700, q('pet'), 'PET ME!', -8)}
					{balao(840, 640, q('play'), 'PLAY!', 8)}
					{balao(820, 900, q('feed'), 'FEED ME!', -4)}
				</g>
			);
			break;
		}
		case 'confianca':
			gato = (
				<g>
					{humanoEl('apaixonado', true)}
					<g transform={`translate(540 ${H - 260}) scale(${0.42 * entra})`}>
						<Pao f={f} olhos="fechados" />
					</g>
				</g>
			);
			extra = (
				<g>
					<g transform="translate(700 800)"><Icone tipo="zzz" f={f} cor={forte} /></g>
					{coracoes('safe', [[220, 760, 1.1], [880, 720, 1.2], [860, 960, 0.8]])}
				</g>
			);
			break;
		case 'dono': {
			const kM = q('mine');
			gato = (
				<g>
					{humanoEl(kM > 0.5 ? 'surpresa' : 'feliz')}
					<g transform={`translate(560 ${H - 140}) scale(${0.5 * entra})`}>
						<Sentado f={f} olhos="feliz" amassar cabRot={Math.sin(f * 0.2) * 8} />
					</g>
				</g>
			);
			extra = (
				<g>
					{cheiro(560, 900, q('scent'))}
					{q('glands') > 0 && (
						<g transform={`translate(830 1020) scale(${q('glands')})`}>
							<rect x={-150} y={-60} width={300} height={100} rx={50} fill="#fff" stroke={C.linha} strokeWidth={8} />
							<Texto x={0} y={8} tam={46} cor="#8A5CF6" borda="#fff">cheeks + paws</Texto>
						</g>
					)}
					{kM > 0 && (
						<g transform={`translate(540 600) rotate(-12) scale(${kM * 1.2})`}>
							<rect x={-200} y={-90} width={400} height={160} rx={30} fill="#FF5A5A" stroke={C.linha} strokeWidth={10} />
							<Texto x={0} y={30} tam={110} cor="#fff" borda="#FF5A5A">MINE!</Texto>
						</g>
					)}
				</g>
			);
			break;
		}
		case 'fim': {
			gato = (
				<g>
					{humanoEl('apaixonado', true)}
					<g transform={`translate(540 ${H - 200}) scale(${0.45 * entra})`}>
						<Sentado f={f} piscar={piscar} olhos={f > em(b, 'comments') ? 'feliz' : 'abertos'} />
					</g>
				</g>
			);
			extra = (
				<g>
					<Texto x={540} y={250} tam={100} cor="#fff" borda={forte} s={entra}>{"YOU'VE BEEN"}</Texto>
					<Texto x={540} y={380} tam={140} cor="#FFD23F" s={spring({frame: f - em(b, 'claimed'), fps, config: {damping: 8}})} rot={-4}>CLAIMED!</Texto>
					{coracoes('congratulations', [[180, 700, 1.2], [900, 680, 1.4], [880, 960, 0.9]])}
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
