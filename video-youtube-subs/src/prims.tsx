import React from 'react';
import {interpolate, spring, staticFile} from 'remotion';

// ---------- tema ----------
export const C = {
	fundo: '#0D0F16',
	fundo2: '#181B27',
	card: '#1D2130',
	card2: '#262B3D',
	linha: '#33394F',
	texto: '#F4F5FA',
	cinza: '#8C93A8',
	vermelho: '#FF3D4E',
	amarelo: '#FFD23F',
	verde: '#2EE59D',
	azul: '#4DA3FF',
	roxo: '#A979FF',
	laranja: '#FF8A3D',
	rosa: '#FF5FA8',
	ciano: '#3DDCFF',
};
export const cor = (c?: string) => (c && c in C ? C[c as keyof typeof C] : c ?? C.vermelho);
export const TIT = 'Anton';
export const CORPO = 'InterX';
export const fontesCss = `
@font-face{font-family:Anton;src:url(${staticFile('fontes/Anton.woff2')}) format('woff2');}
@font-face{font-family:InterX;src:url(${staticFile('fontes/Inter-Bold.otf')}) format('opentype');font-weight:700;}
@font-face{font-family:InterX;src:url(${staticFile('fontes/Inter-Black.otf')}) format('opentype');font-weight:900;}`;

// ---------- animação ----------
export const FPS = 30;
/** 0→1 com mola, começando no frame t. */
export const ap = (f: number, t: number, damping = 13, mass = 0.7) => (f < t ? 0 : spring({frame: f - t, fps: FPS, config: {damping, mass}}));
/** 0→1 linear entre t e t+d. */
export const lin = (f: number, t: number, d = 15) => interpolate(f, [t, t + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const ease = (x: number) => 1 - Math.pow(1 - x, 3);

// ---------- texto ----------
type TxtP = {x?: number; y?: number; tam?: number; c?: string; anc?: 'start' | 'middle' | 'end'; f?: string; peso?: number; borda?: string; children: React.ReactNode; op?: number; esp?: number};
export const Txt: React.FC<TxtP> = ({x = 0, y = 0, tam = 48, c = C.texto, anc = 'middle', f = CORPO, peso = 900, borda, children, op = 1, esp}) => (
	<text x={x} y={y} fontFamily={f} fontWeight={peso} fontSize={tam} fill={cor(c)} textAnchor={anc} opacity={op} letterSpacing={esp}
		{...(borda ? {stroke: borda, strokeWidth: tam * 0.14, strokeLinejoin: 'round' as const, paintOrder: 'stroke'} : {})}>
		{children}
	</text>
);
/** Largura aproximada do texto (para caixas). */
export const largura = (s: string, tam: number, f = CORPO) => s.length * tam * (f === TIT ? 0.47 : 0.6);

/** Quebra um texto em linhas de até n caracteres. */
export const quebrar = (s: string, n: number) => {
	const out: string[] = [];
	let l = '';
	for (const p of s.split(' ')) {
		if ((l + ' ' + p).trim().length > n && l) {
			out.push(l);
			l = p;
		} else l = (l + ' ' + p).trim();
	}
	if (l) out.push(l);
	return out;
};

// ---------- ícones (centrados em 0,0, ~200px) ----------
export type IcNome = 'olho' | 'alvo' | 'like' | 'balao' | 'compartilhar' | 'estrela' | 'lampada' | 'ferramenta' | 'interrogacao' | 'risada' | 'checklist' | 'grafico' | 'presente' | 'relogio' | 'raio' | 'ima' | 'calendario' | 'play' | 'check' | 'xis' | 'sino' | 'tesoura' | 'pessoa' | 'fogo' | 'coracao' | 'lupa';
export const Icone: React.FC<{n: IcNome | string; c?: string; f?: number}> = ({n, c = C.vermelho, f = 0}) => {
	const k = cor(c);
	const sw = 14;
	const base = {fill: 'none', stroke: k, strokeWidth: sw, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
	switch (n) {
		case 'olho': {
			const pis = f % 90 > 84 ? 0.15 : 1;
			return (
				<g>
					<path d="M-100 0 Q0 -95 100 0 Q0 95 -100 0Z" {...base} transform={`scale(1 ${pis})`} />
					<circle r={34} fill={k} transform={`translate(${Math.sin(f * 0.05) * 14} 0) scale(1 ${pis})`} />
				</g>
			);
		}
		case 'alvo':
			return (
				<g>
					{[95, 62, 30].map((r, i) => <circle key={r} r={r} fill={i % 2 ? C.texto : k} />)}
					<path d="M30 -30 L110 -110 M110 -110 L110 -70 M110 -110 L70 -110" {...base} stroke={C.amarelo} />
				</g>
			);
		case 'like':
			return <path d="M-80 -10 H-40 V90 H-80Z M-30 -10 L10 -90 Q40 -90 35 -50 L28 -20 H80 Q100 -20 95 5 L80 75 Q75 90 55 90 H-30Z" fill={k} />;
		case 'balao':
			return (
				<g>
					<path d="M-95 -75 H95 Q110 -75 110 -60 V40 Q110 55 95 55 H-20 L-60 95 V55 H-95 Q-110 55 -110 40 V-60 Q-110 -75 -95 -75Z" fill={k} />
					{[-45, 0, 45].map((x) => <circle key={x} cx={x} cy={-10} r={13} fill={C.fundo} />)}
				</g>
			);
		case 'compartilhar':
			return <path d="M10 -90 L100 -10 L10 70 V25 Q-60 20 -100 85 Q-90 -30 10 -45Z" fill={k} />;
		case 'estrela':
			return <path d="M0 -100 L29 -40 L95 -31 L47 15 L59 81 L0 50 L-59 81 L-47 15 L-95 -31 L-29 -40Z" fill={k} />;
		case 'lampada': {
			const brilho = 0.6 + Math.sin(f * 0.2) * 0.4;
			return (
				<g>
					{[0, 1, 2, 3, 4, 5, 6].map((i) => {
						const a = (-90 + (i - 3) * 30) * (Math.PI / 180);
						return <line key={i} x1={Math.cos(a) * 120} y1={Math.sin(a) * 120 - 20} x2={Math.cos(a) * 150} y2={Math.sin(a) * 150 - 20} stroke={C.amarelo} strokeWidth={10} strokeLinecap="round" opacity={brilho} />;
					})}
					<path d="M-38 50 Q-38 20 -60 -5 Q-85 -40 -70 -75 Q-45 -115 0 -115 Q45 -115 70 -75 Q85 -40 60 -5 Q38 20 38 50Z" fill={C.amarelo} />
					<rect x={-38} y={58} width={76} height={18} rx={6} fill={C.cinza} />
					<rect x={-30} y={82} width={60} height={16} rx={6} fill={C.cinza} />
				</g>
			);
		}
		case 'ferramenta':
			return <path d="M60 -95 A55 55 0 0 0 0 -25 L-85 60 Q-95 75 -80 90 Q-65 100 -55 88 L30 5 A55 55 0 0 0 100 -55 L70 -30 L45 -40 L40 -65Z" fill={k} />;
		case 'interrogacao':
			return (
				<g>
					<circle r={105} fill={k} />
					<path d="M-35 -30 Q-35 -70 0 -70 Q38 -70 38 -35 Q38 -10 10 2 Q0 8 0 30" fill="none" stroke={C.texto} strokeWidth={22} strokeLinecap="round" />
					<circle cy={65} r={14} fill={C.texto} />
				</g>
			);
		case 'risada':
			return (
				<g>
					<circle r={105} fill={C.amarelo} />
					<path d="M-55 -30 L-25 -15 L-55 0 M55 -30 L25 -15 L55 0" fill="none" stroke={C.fundo} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
					<path d="M-60 20 Q0 20 60 20 Q50 85 0 85 Q-50 85 -60 20Z" fill={C.fundo} />
				</g>
			);
		case 'checklist':
			return (
				<g>
					<rect x={-85} y={-105} width={170} height={210} rx={20} fill={C.card2} stroke={k} strokeWidth={10} />
					{[-55, 0, 55].map((y) => (
						<g key={y}>
							<path d={`M-55 ${y} l12 12 l22 -24`} {...base} strokeWidth={10} stroke={C.verde} />
							<line x1={0} y1={y} x2={55} y2={y} stroke={C.cinza} strokeWidth={10} strokeLinecap="round" />
						</g>
					))}
				</g>
			);
		case 'grafico':
			return (
				<g>
					{[0, 1, 2, 3].map((i) => <rect key={i} x={-95 + i * 50} y={60 - (i + 1) * 38} width={36} height={(i + 1) * 38} rx={6} fill={i === 3 ? k : C.card2} />)}
					<path d="M-90 20 L-40 -10 L10 0 L90 -90 M90 -90 H55 M90 -90 V-55" {...base} stroke={C.verde} />
				</g>
			);
		case 'presente':
			return (
				<g>
					<rect x={-90} y={-30} width={180} height={120} rx={10} fill={k} />
					<rect x={-100} y={-60} width={200} height={40} rx={8} fill={k} />
					<rect x={-15} y={-60} width={30} height={150} fill={C.amarelo} />
					<path d="M0 -60 Q-60 -120 -60 -80 Q-55 -60 0 -60 Q55 -60 60 -80 Q60 -120 0 -60Z" fill="none" stroke={C.amarelo} strokeWidth={12} />
				</g>
			);
		case 'relogio':
			return (
				<g>
					<circle r={100} fill={C.card2} stroke={k} strokeWidth={14} />
					<line x1={0} y1={0} x2={0} y2={-60} stroke={C.texto} strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 6})`} />
					<line x1={0} y1={0} x2={40} y2={0} stroke={C.texto} strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 0.5})`} />
					<circle r={10} fill={k} />
				</g>
			);
		case 'raio':
			return <path d="M25 -110 L-70 15 H-5 L-30 110 L70 -20 H5Z" fill={C.amarelo} />;
		case 'ima':
			return (
				<g transform="rotate(-30)">
					<path d="M-80 -60 V20 A80 80 0 0 0 80 20 V-60 H40 V20 A40 40 0 0 1 -40 20 V-60Z" fill={k} />
					<rect x={-80} y={-95} width={40} height={35} fill={C.texto} />
					<rect x={40} y={-95} width={40} height={35} fill={C.texto} />
				</g>
			);
		case 'calendario':
			return (
				<g>
					<rect x={-95} y={-80} width={190} height={175} rx={18} fill={C.card2} />
					<rect x={-95} y={-80} width={190} height={50} rx={18} fill={k} />
					<rect x={-95} y={-50} width={190} height={20} fill={k} />
					{[-60, 60].map((x) => <rect key={x} x={x - 8} y={-105} width={16} height={45} rx={8} fill={C.texto} />)}
					<path d="M-40 30 l28 28 l55 -60" {...base} stroke={C.verde} />
				</g>
			);
		case 'play':
			return (
				<g>
					<rect x={-110} y={-78} width={220} height={156} rx={42} fill={k} />
					<path d="M-28 -40 L45 0 L-28 40Z" fill={C.texto} />
				</g>
			);
		case 'check':
			return (
				<g>
					<circle r={95} fill={C.verde} />
					<path d="M-45 0 L-12 33 L50 -35" fill="none" stroke={C.fundo} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
				</g>
			);
		case 'xis':
			return (
				<g>
					<circle r={95} fill={C.vermelho} />
					<path d="M-38 -38 L38 38 M38 -38 L-38 38" stroke={C.texto} strokeWidth={24} strokeLinecap="round" />
				</g>
			);
		case 'sino':
			return (
				<g transform={`rotate(${Math.sin(f * 0.5) * 12})`}>
					<path d="M-75 50 Q-60 30 -60 -10 Q-60 -80 0 -85 Q60 -80 60 -10 Q60 30 75 50Z" fill={k} />
					<circle cy={75} r={22} fill={k} />
				</g>
			);
		case 'tesoura':
			return (
				<g>
					<circle cx={-55} cy={55} r={35} {...base} />
					<circle cx={55} cy={55} r={35} {...base} />
					<path d="M-30 30 L70 -100 M30 30 L-70 -100" {...base} stroke={C.texto} />
				</g>
			);
		case 'pessoa':
			return (
				<g>
					<circle cy={-45} r={42} fill={k} />
					<path d="M-75 95 Q-75 10 0 10 Q75 10 75 95Z" fill={k} />
				</g>
			);
		case 'fogo':
			return <path d="M0 -110 Q70 -40 60 30 Q55 100 0 100 Q-60 100 -65 35 Q-65 -10 -30 -40 Q-25 0 0 10 Q-15 -60 0 -110Z" fill={C.laranja} />;
		case 'coracao':
			return <path d="M0 95 C-40 60 -110 20 -110 -35 C-110 -80 -60 -100 -30 -85 C-15 -78 -5 -65 0 -55 C5 -65 15 -78 30 -85 C60 -100 110 -80 110 -35 C110 20 40 60 0 95Z" fill={k} transform={`scale(${1 + Math.max(0, Math.sin(f * 0.25)) * 0.06})`} />;
		case 'lupa':
			return (
				<g>
					<circle cx={-20} cy={-20} r={65} fill="none" stroke={k} strokeWidth={22} />
					<line x1={28} y1={28} x2={90} y2={90} stroke={k} strokeWidth={28} strokeLinecap="round" />
				</g>
			);
		default:
			return <circle r={90} fill={k} />;
	}
};

// ---------- thumbnails falsas ----------
export type Expr = 'surpresa' | 'curioso' | 'medo' | 'feliz' | 'neutro';
export const Rosto: React.FC<{e?: Expr; s?: number; pele?: string; f?: number}> = ({e = 'surpresa', s = 1, pele = '#F2B48C', f = 0}) => {
	const olhoR = e === 'surpresa' || e === 'medo' ? 13 : 9;
	const boca: Record<Expr, React.ReactNode> = {
		surpresa: <ellipse cx={0} cy={38} rx={18} ry={24} fill="#3A1F1A" />,
		curioso: <path d="M-22 40 Q5 30 25 44" fill="none" stroke="#3A1F1A" strokeWidth={7} strokeLinecap="round" />,
		medo: <path d="M-25 48 Q-12 30 0 44 Q12 30 25 48" fill="none" stroke="#3A1F1A" strokeWidth={7} strokeLinecap="round" />,
		feliz: <path d="M-30 30 Q0 65 30 30Z" fill="#3A1F1A" />,
		neutro: <line x1={-20} y1={40} x2={20} y2={40} stroke="#3A1F1A" strokeWidth={7} strokeLinecap="round" />,
	};
	const sob = e === 'curioso' ? 'M-48 -30 L-18 -22 M18 -36 L48 -30' : e === 'medo' ? 'M-48 -26 L-18 -36 M18 -36 L48 -26' : 'M-48 -38 L-18 -40 M18 -40 L48 -38';
	return (
		<g transform={`scale(${s}) translate(0 ${Math.sin(f * 0.15) * 2})`}>
			<path d="M-85 140 Q-85 80 0 80 Q85 80 85 140Z" fill="#2B2F45" />
			<ellipse cx={0} cy={0} rx={70} ry={82} fill={pele} />
			<path d="M-72 -20 Q-75 -95 0 -92 Q75 -95 72 -20 Q60 -60 0 -62 Q-55 -60 -72 -20Z" fill="#3B2A22" />
			<circle cx={-28} cy={-6} r={olhoR} fill="#fff" />
			<circle cx={28} cy={-6} r={olhoR} fill="#fff" />
			<circle cx={-28 + (e === 'curioso' ? 4 : 0)} cy={-6} r={6} fill="#1C1C1C" />
			<circle cx={28 + (e === 'curioso' ? 4 : 0)} cy={-6} r={6} fill="#1C1C1C" />
			<path d={sob} stroke="#3B2A22" strokeWidth={8} strokeLinecap="round" />
			{boca[e]}
		</g>
	);
};

type ThumbP = {w?: number; h?: number; c1?: string; c2?: string; txt?: string; rosto?: Expr; obj?: IcNome; poluida?: boolean; contorno?: boolean; dur?: string; f?: number; txtCor?: string; apagada?: boolean};
/** Thumbnail de vídeo desenhada, com canto em (0,0). */
export const Thumb: React.FC<ThumbP> = ({w = 320, h = 180, c1 = C.azul, c2 = C.roxo, txt, rosto, obj, poluida, contorno, dur = '10:24', f = 0, txtCor = C.amarelo, apagada}) => {
	const id = `t${c1}${c2}${w}${txt ?? ''}${poluida ? 1 : 0}${apagada ? 1 : 0}`.replace(/[^a-zA-Z0-9]/g, '');
	const s = h / 180;
	return (
		<g>
			<defs>
				<linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stopColor={apagada ? '#5E6170' : c1} />
					<stop offset="1" stopColor={apagada ? '#3B3E4A' : c2} />
				</linearGradient>
				<clipPath id={`k${id}`}>
					<rect width={w} height={h} rx={14 * s} />
				</clipPath>
			</defs>
			<g clipPath={`url(#k${id})`}>
				<rect width={w} height={h} fill={`url(#${id})`} />
				{poluida && (
					<g opacity={0.95}>
						{[[0.15, 0.25, C.amarelo], [0.82, 0.2, C.verde], [0.7, 0.75, C.rosa], [0.3, 0.8, C.ciano], [0.5, 0.15, C.laranja]].map(([x, y, k], i) => (
							<g key={i} transform={`translate(${(x as number) * w} ${(y as number) * h}) rotate(${i * 40 + f})`}>
								<path d="M0 -26 L8 -8 L26 -6 L12 6 L16 24 L0 14 L-16 24 L-12 6 L-26 -6 L-8 -8Z" fill={k as string} transform={`scale(${s})`} />
							</g>
						))}
						<g transform={`translate(${w * 0.28} ${h * 0.6}) scale(${s * 0.38})`}><Icone n="fogo" /></g>
						<g transform={`translate(${w * 0.86} ${h * 0.55}) scale(${s * 0.3})`}><Icone n="xis" /></g>
						<path d={`M${w * 0.1} ${h * 0.5} L${w * 0.32} ${h * 0.42}`} stroke={C.vermelho} strokeWidth={8 * s} markerEnd="" />
					</g>
				)}
				{obj && <g transform={`translate(${w * 0.3} ${h * 0.55}) scale(${s * 0.5})`}>{contorno && <g transform="scale(1.12)" opacity={1}><Icone n={obj} c="#fff" /></g>}<Icone n={obj} c={C.vermelho} f={f} /></g>}
				{rosto && (
					<g transform={`translate(${w * (txt ? 0.72 : 0.5)} ${h * 0.58})`}>
						{contorno && <ellipse cx={0} cy={0} rx={78 * s * 0.75} ry={90 * s * 0.75} fill="#fff" />}
						<Rosto e={rosto} s={s * 0.7} f={f} />
					</g>
				)}
				{txt && (
					<g>
						{(poluida ? quebrar(txt, 12) : txt.length > 12 ? quebrar(txt, 11) : [txt]).map((l, i, arr) => (
							<Txt key={i} x={poluida ? w * 0.5 : w * 0.06} y={poluida ? h * (0.32 + i * 0.2) : arr.length > 1 ? h * (0.25 + i * 0.19) : h * 0.3} tam={(poluida ? 24 : arr.length > 1 ? 30 : 40) * s} c={txtCor} anc={poluida ? 'middle' : 'start'} f={TIT} peso={400} borda="#000">
								{l}
							</Txt>
						))}
					</g>
				)}
			</g>
			{dur && <rect x={w - 70 * s} y={h - 34 * s} width={60 * s} height={24 * s} rx={5 * s} fill="#000" opacity={0.8} />}
			{dur && <Txt x={w - 40 * s} y={h - 16 * s} tam={15 * s} peso={700} c="#fff">{dur}</Txt>}
		</g>
	);
};

/** Card de vídeo do feed: thumbnail + avatar + linhas de título. */
export const CardVideo: React.FC<ThumbP & {titulo?: string; canal?: string; views?: string; esc?: number}> = ({titulo, canal = 'Channel', views = '12K views', ...p}) => {
	const w = p.w ?? 320;
	const h = p.h ?? 180;
	const e = Math.max(1, w / 360);
	return (
		<g>
			<Thumb {...p} />
			<circle cx={18 * e} cy={h + 34 * e} r={16 * e} fill={p.apagada ? '#555' : p.c1 ?? C.azul} />
			{titulo ? (
				quebrar(titulo, Math.floor(w / (13 * e))).slice(0, 2).map((l, i) => (
					<Txt key={i} x={44 * e} y={h + (32 + i * 24) * e} tam={19 * e} anc="start" peso={700} c={p.apagada ? C.cinza : C.texto}>{l}</Txt>
				))
			) : (
				<>
					<rect x={44} y={h + 20} width={w - 60} height={14} rx={7} fill={C.card2} />
					<rect x={44} y={h + 44} width={(w - 60) * 0.6} height={14} rx={7} fill={C.card2} />
				</>
			)}
			<Txt x={44 * e} y={h + (titulo ? 84 : 80) * e} tam={15 * e} anc="start" peso={700} c={C.cinza}>{`${canal} · ${views}`}</Txt>
		</g>
	);
};

/** Cursor de mouse com clique (k = progresso do clique 0→1). */
export const Cursor: React.FC<{x: number; y: number; clique?: number}> = ({x, y, clique = 0}) => (
	<g transform={`translate(${x} ${y})`}>
		{clique > 0 && clique < 1 && <circle r={20 + clique * 50} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - clique} />}
		<g transform={`scale(${1 - Math.sin(Math.min(1, clique * 2) * Math.PI) * 0.15})`}>
			<path d="M0 0 L0 64 L16 49 L28 76 L40 70 L28 44 L50 44Z" fill="#fff" stroke="#000" strokeWidth={4} strokeLinejoin="round" />
		</g>
	</g>
);

/** Pílula com texto (cards de lista). ok: true = ✓, false = ✗. */
export const Pilula: React.FC<{txt: string; k: number; c?: string; d?: boolean; ok?: boolean; tam?: number; maxW?: number}> = ({txt, k, c = C.vermelho, d, ok, tam = 46, maxW = 900}) => {
	if (k <= 0.001) return null;
	const w0 = largura(txt, tam) + 130;
	const t = w0 > maxW ? (tam * maxW) / w0 : tam;
	const w = Math.min(maxW, w0);
	return (
		<g transform={`translate(${(1 - k) * -60} 0)`} opacity={Math.min(1, k * 1.5)}>
			<rect x={0} y={-48} width={w} height={96} rx={22} fill={d ? cor(c) : C.card} stroke={d ? 'none' : C.linha} strokeWidth={3} />
			{ok === undefined ? <rect x={26} y={-22} width={12} height={44} rx={6} fill={d ? C.texto : cor(c)} /> : (
				<g transform="translate(46 0) scale(0.24)"><Icone n={ok ? 'check' : 'xis'} /></g>
			)}
			<Txt x={ok === undefined ? 62 : 86} y={t * 0.36} tam={t} anc="start" c={d ? '#fff' : C.texto} op={ok === false ? 0.8 : 1}>{txt}</Txt>
			{ok === false && <line x1={86} y1={0} x2={86 + largura(txt, t)} y2={0} stroke={C.vermelho} strokeWidth={6} />}
		</g>
	);
};
