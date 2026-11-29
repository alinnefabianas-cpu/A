// Desenhos extras do vídeo "Why do cats sleep so much?" (estilo caderno rabiscado).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {COR, FONTE, pop, prog} from './tema';

const tr = {stroke: COR.tinta, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
type P = {x: number; y: number; t: number; s?: number};
const usePop = (t: number, s = 1) => pop(useCurrentFrame(), t) * s;

const Rotulo: React.FC<{x: number; y: number; txt: string; tam?: number; cor?: string}> = ({x, y, txt, tam = 48, cor = COR.tinta}) => (
	<text x={x} y={y} textAnchor="middle" fontFamily={FONTE.mao} fontWeight={700} fontSize={tam} fill={cor}>
		{txt}
	</text>
);

/** "Z z z" subindo em loop. */
export const Zzz: React.FC<P> = ({x, y, t, s = 1}) => {
	const f = useCurrentFrame();
	const k = usePop(t, s);
	if (k <= 0) return null;
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`}>
			{[0, 1, 2].map((i) => {
				const c = ((f - t) / 60 + i / 3) % 1;
				const tam = 40 + c * 50;
				return (
					<text key={i} x={c * 70} y={-c * 160} fontFamily={FONTE.mao} fontWeight={700} fontSize={tam} fill={COR.tinta} opacity={Math.min(1, (1 - c) * 2.5)}>
						Z
					</text>
				);
			})}
		</g>
	);
};

/** Sol com raios girando devagar. */
export const Sol: React.FC<P> = ({x, y, t, s = 1}) => {
	const f = useCurrentFrame();
	const k = usePop(t, s);
	if (k <= 0) return null;
	return (
		<g transform={`translate(${x} ${y}) scale(${k}) rotate(${f * 0.4})`}>
			{Array.from({length: 10}, (_, i) => {
				const a = (i / 10) * Math.PI * 2;
				return <path key={i} d={`M ${Math.cos(a) * 75} ${Math.sin(a) * 75} L ${Math.cos(a) * 110} ${Math.sin(a) * 110}`} {...tr} stroke="#e8a400" />;
			})}
			<circle r={58} {...tr} stroke="#e8a400" fill={COR.marca} />
		</g>
	);
};

/** Mancha de sol no chão (faixa amarela inclinada). */
export const FaixaSol: React.FC<P & {w: number}> = ({x, y, t, w}) => {
	const f = useCurrentFrame();
	const k = prog(f, t, t + 15);
	if (k <= 0) return null;
	return <path d={`M ${x} ${y - 20} L ${x + w} ${y - 20} L ${x + w - 120} ${y + 60} L ${x - 120} ${y + 60} Z`} fill={COR.marca} opacity={0.6 * k} />;
};

/** Cama com travesseiro. */
export const Cama: React.FC<P> = ({x, y, t, s = 1}) => {
	const k = usePop(t, s);
	if (k <= 0) return null;
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`}>
			<path d="M -260 0 L -260 -190 M 260 0 L 260 -110 M -260 -60 L 260 -60 L 260 -120 L -260 -120 Z" {...tr} fill="#fffdf6" />
			<path d="M -250 -120 Q -200 -175 -130 -150 Q -110 -125 -150 -120 Z" {...tr} fill={COR.azulClaro} />
			<path d="M -60 -120 Q 80 -150 260 -120" {...tr} />
		</g>
	);
};

/** Termômetro com texto ao lado. */
export const Termometro: React.FC<P & {txt?: string; nivel?: number}> = ({x, y, t, s = 1, txt, nivel = 0.75}) => {
	const f = useCurrentFrame();
	const k = usePop(t, s);
	if (k <= 0) return null;
	const n = prog(f, t + 8, t + 30) * nivel;
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`}>
			<path d="M -22 -40 L -22 -260 Q 0 -290 22 -260 L 22 -40" {...tr} fill="#fffdf6" />
			<rect x={-10} y={-40 - 220 * n} width={20} height={220 * n} fill={COR.vermelho} />
			<circle cy={-10} r={40} {...tr} fill={COR.vermelho} />
			{[0, 1, 2, 3].map((i) => (
				<path key={i} d={`M 22 ${-80 - i * 50} L 42 ${-80 - i * 50}`} {...tr} strokeWidth={5} />
			))}
			{txt && <Rotulo x={0} y={90} txt={txt} tam={50} cor={COR.vermelho} />}
		</g>
	);
};

/** Prateleira alta presa na parede. */
export const Estante: React.FC<P & {w?: number}> = ({x, y, t, w = 360}) => {
	const f = useCurrentFrame();
	const k = prog(f, t, t + 12);
	if (k <= 0) return null;
	return (
		<g opacity={k}>
			<path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y} L ${x + w / 2} ${y + 26} L ${x - w / 2} ${y + 26} Z`} {...tr} fill="#e8c89a" />
			<path d={`M ${x - w / 3} ${y + 26} L ${x - w / 3} ${y + 90} L ${x - w / 3 + 50} ${y + 26} M ${x + w / 3} ${y + 26} L ${x + w / 3} ${y + 90} L ${x + w / 3 - 50} ${y + 26}`} {...tr} />
		</g>
	);
};

/** Notebook aberto. */
export const Laptop: React.FC<P> = ({x, y, t, s = 1}) => {
	const k = usePop(t, s);
	if (k <= 0) return null;
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`}>
			<path d="M -130 -20 L -110 -190 L 110 -190 L 130 -20 Z" {...tr} fill={COR.azulClaro} />
			<path d="M -180 -20 L 180 -20 L 160 10 L -160 10 Z" {...tr} fill="#fffdf6" />
		</g>
	);
};

/** Caixa de papelão com um gato dormindo dentro (só orelhas e olhos fechados aparecem). */
export const CaixaGato: React.FC<P & {vazia?: boolean}> = ({x, y, t, s = 1, vazia}) => {
	const f = useCurrentFrame();
	const k = usePop(t, s);
	if (k <= 0) return null;
	const r = 1 + Math.sin(f * 0.1) * 0.02;
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`}>
			{!vazia && (
				<g transform={`scale(1 ${r})`}>
					<path d="M -90 -150 L -80 -235 L -30 -190 M 30 -190 L 80 -235 L 90 -150" {...tr} fill="#fffdf6" />
					<ellipse cx={0} cy={-150} rx={100} ry={60} {...tr} fill="#fffdf6" />
					<path d="M -55 -165 q 15 12 30 0 M 25 -165 q 15 12 30 0" {...tr} strokeWidth={5} />
				</g>
			)}
			<path d="M -170 -160 L 170 -160 L 170 0 L -170 0 Z" {...tr} fill="#e8c89a" />
			<path d="M -170 -160 L -225 -225 M 170 -160 L 225 -225" {...tr} />
			<path d="M -45 -80 L 45 -80" {...tr} strokeWidth={4} />
		</g>
	);
};

/** Gráfico de pizza com uma fração destacada. */
export const Pizza: React.FC<P & {fracao: number; txt?: string}> = ({x, y, t, s = 1, fracao, txt}) => {
	const f = useCurrentFrame();
	const k = usePop(t, s);
	if (k <= 0) return null;
	const fr = prog(f, t + 6, t + 36) * fracao;
	const a = fr * Math.PI * 2 - Math.PI / 2;
	const R = 150;
	const grande = fr > 0.5 ? 1 : 0;
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`}>
			<circle r={R} {...tr} fill="#fffdf6" />
			{fr > 0.001 && <path d={`M 0 0 L 0 ${-R} A ${R} ${R} 0 ${grande} 1 ${Math.cos(a) * R} ${Math.sin(a) * R} Z`} {...tr} fill={COR.azulClaro} />}
			{txt && <Rotulo x={0} y={R + 75} txt={txt} tam={56} cor={COR.vermelho} />}
		</g>
	);
};

/** Hipnograma: degraus de sono leve / profundo ao longo do tempo. */
export const Hipno: React.FC<P & {w: number}> = ({x, y, t, w}) => {
	const f = useCurrentFrame();
	const k = prog(f, t, t + 50);
	if (k <= 0) return null;
	const seq = [0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
	const dx = w / seq.length;
	let d = `M ${x} ${y}`;
	seq.forEach((v, i) => {
		const yy = y + v * 150;
		d += ` L ${x + i * dx} ${yy} L ${x + (i + 1) * dx} ${yy}`;
	});
	return (
		<g>
			<path d={`M ${x} ${y - 70} L ${x} ${y + 200} L ${x + w + 20} ${y + 200}`} {...tr} strokeWidth={5} stroke={COR.grafite} />
			<text x={x - 20} y={y + 12} textAnchor="end" fontFamily={FONTE.mao} fontWeight={700} fontSize={44} fill={COR.grafite}>
				light
			</text>
			<text x={x - 20} y={y + 162} textAnchor="end" fontFamily={FONTE.mao} fontWeight={700} fontSize={44} fill={COR.grafite}>
				deep
			</text>
			<clipPath id="hip">
				<rect x={x - 10} y={y - 80} width={(w + 20) * k} height={300} />
			</clipPath>
			<path d={d} {...tr} clipPath="url(#hip)" />
		</g>
	);
};

/** Leão simples (juba + cara), dormindo ou não. */
export const Leao: React.FC<P & {dorme?: boolean}> = ({x, y, t, s = 1, dorme}) => {
	const k = usePop(t, s);
	if (k <= 0) return null;
	const juba = Array.from({length: 14}, (_, i) => {
		const a = (i / 14) * Math.PI * 2;
		return `${i ? 'L' : 'M'} ${Math.cos(a) * (i % 2 ? 125 : 150)} ${Math.sin(a) * (i % 2 ? 125 : 150) - 150}`;
	}).join(' ');
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`}>
			<ellipse cx={0} cy={-40} rx={170} ry={70} {...tr} fill="#f2c46b" />
			<path d={juba + ' Z'} {...tr} fill="#c9792e" />
			<circle cy={-150} r={90} {...tr} fill="#f2c46b" />
			{dorme ? <path d="M -50 -165 q 18 14 36 0 M 14 -165 q 18 14 36 0" {...tr} strokeWidth={6} /> : <path d="M -32 -170 l 0 10 M 32 -170 l 0 10" {...tr} strokeWidth={12} />}
			<path d="M -16 -128 L 16 -128 L 0 -110 Z M 0 -110 q -14 18 -30 8 M 0 -110 q 14 18 30 8" {...tr} strokeWidth={5} />
		</g>
	);
};

/** Planta de catnip: caule com pares de folhas em forma de coração. `murcha` = amassada. */
export const Planta: React.FC<P & {flores?: boolean; amassada?: boolean}> = ({x, y, t, s = 1, flores = true, amassada}) => {
	const f = useCurrentFrame();
	const k = usePop(t, s);
	if (k <= 0) return null;
	const bal = Math.sin(f * 0.06) * 3;
	const folha = (fx: number, fy: number, lado: number, i: number) => (
		<path key={i} transform={`translate(${fx} ${fy}) scale(${lado} 1) rotate(${amassada ? 40 : -20})`} d="M 0 0 C 20 -30 60 -40 80 -20 C 90 0 60 20 0 0 Z M 18 -6 L 30 -14 M 38 -6 L 52 -16 M 58 -4 L 70 -12" {...tr} fill={amassada ? '#8fbf6a' : '#a8dd84'} strokeWidth={5} />
	);
	return (
		<g transform={`translate(${x} ${y}) scale(${k}) rotate(${bal})`}>
			<path d="M 0 0 L 0 -300" {...tr} />
			{[0, 1, 2, 3].map((i) => (
				<g key={i}>
					{folha(0, -60 - i * 65, 1, i * 2)}
					{folha(0, -60 - i * 65, -1, i * 2 + 1)}
				</g>
			))}
			{flores && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-14 + (i % 3) * 14} cy={-305 - Math.floor(i / 3) * 18 - (i % 2) * 6} r={9} fill={i % 2 ? '#d9c2ff' : '#fff'} stroke={COR.tinta} strokeWidth={4} />)}
			{amassada && <path d="M -90 10 L 90 10" {...tr} strokeWidth={5} />}
		</g>
	);
};

/** Mosquito voando (zigue-zague). */
export const Mosquito: React.FC<P & {x2?: boolean}> = ({x, y, t, s = 1}) => {
	const f = useCurrentFrame();
	const k = usePop(t, s);
	if (k <= 0) return null;
	const dx = Math.sin(f * 0.13) * 40;
	const dy = Math.sin(f * 0.21) * 25;
	const asa = Math.sin(f * 2.4) * 25;
	return (
		<g transform={`translate(${x + dx} ${y + dy}) scale(${k})`}>
			<path d={`M 0 -10 Q -30 ${-50 - asa} -10 -60 M 8 -10 Q 40 ${-50 + asa} 20 -62`} {...tr} strokeWidth={4} fill={COR.azulClaro} />
			<ellipse cx={0} cy={0} rx={30} ry={10} {...tr} fill={COR.grafite} strokeWidth={4} />
			<circle cx={-34} cy={-2} r={9} {...tr} fill={COR.grafite} strokeWidth={4} />
			<path d="M -42 0 L -70 6 M -10 8 L -22 34 M 4 8 L 0 36 M 18 8 L 30 32" {...tr} strokeWidth={3} />
		</g>
	);
};

/** Xícara de chá fumegante. */
export const Xicara: React.FC<P> = ({x, y, t, s = 1}) => {
	const f = useCurrentFrame();
	const k = usePop(t, s);
	if (k <= 0) return null;
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`}>
			{[0, 1, 2].map((i) => (
				<path key={i} d={`M ${-30 + i * 30} -110 q 14 -20 0 -40 q -14 -20 0 -40`} {...tr} strokeWidth={5} stroke={COR.cinza} opacity={0.5 + 0.5 * Math.sin(f * 0.1 + i)} />
			))}
			<path d="M -80 -90 L 80 -90 Q 75 0 0 0 Q -75 0 -80 -90 Z" {...tr} fill="#fffdf6" />
			<path d="M 76 -70 Q 125 -70 115 -35 Q 105 -10 66 -25" {...tr} />
			<ellipse cx={0} cy={-90} rx={80} ry={14} {...tr} fill="#c6e3a0" />
			<path d="M -110 8 L 110 8" {...tr} />
		</g>
	);
};

/** Gravetos de silver vine (matatabi). */
export const Gravetos: React.FC<P> = ({x, y, t, s = 1}) => {
	const k = usePop(t, s);
	if (k <= 0) return null;
	return (
		<g transform={`translate(${x} ${y}) scale(${k})`}>
			{[-30, 0, 25].map((r, i) => (
				<g key={i} transform={`rotate(${r}) translate(${i * 12 - 12} 0)`}>
					<rect x={-14} y={-200} width={28} height={200} rx={12} {...tr} fill="#c9a06b" />
					<path d="M -14 -140 L 14 -132 M -14 -70 L 14 -62" {...tr} strokeWidth={4} />
				</g>
			))}
		</g>
	);
};
