// Gatinho kawaii (versão vídeo longo): pelagens diferentes, filhotes, mamãe gata.
import React, {createContext, useContext} from 'react';

export type Paleta = {pelo: string; listra: string; creme: string};
export const PELAGENS: Record<string, Paleta> = {
	laranja: {pelo: '#FFC48C', listra: '#F29B52', creme: '#FFF3E2'},
	cinza: {pelo: '#C9CBD9', listra: '#9C9FB5', creme: '#F2F2F7'},
	creme: {pelo: '#FFF1DC', listra: '#F2D2A8', creme: '#FFFFFF'},
	preto: {pelo: '#5B5867', listra: '#46434F', creme: '#7C7889'},
	tricolor: {pelo: '#FFF1DC', listra: '#E8A15C', creme: '#FFFFFF'},
};
export const LINHA = '#5A3825';
export const ROSA = '#FF9BB0';
export const BOCHECHA = '#FF8FA3';
const Pal = createContext<Paleta>(PELAGENS.laranja);
export const ComPelagem: React.FC<{p?: string; children: React.ReactNode}> = ({p = 'laranja', children}) => <Pal.Provider value={PELAGENS[p] ?? PELAGENS.laranja}>{children}</Pal.Provider>;

const L = {stroke: LINHA, strokeWidth: 9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

export type OlhosK = 'abertos' | 'fechados' | 'feliz' | 'arregalados';

export const Cabeca: React.FC<{olhos?: OlhosK; piscar?: number; orelha?: number; boca?: 'w' | 'aberta'; corOlho?: string; orelhasDobradas?: boolean}> = ({olhos = 'abertos', piscar = 0, orelha = 0, boca = 'w', corOlho, orelhasDobradas}) => {
	const C = useContext(Pal);
	const olho = (x: number) => {
		if (olhos === 'fechados') return <path d={`M ${x - 26} -4 Q ${x} 18 ${x + 26} -4`} {...L} fill="none" />;
		if (olhos === 'feliz') return <path d={`M ${x - 24} 8 Q ${x} -18 ${x + 24} 8`} {...L} fill="none" />;
		const big = olhos === 'arregalados' ? 1.25 : 1;
		const sy = Math.max(0.08, 1 - piscar);
		return (
			<g transform={`translate(${x} -4) scale(${big} ${big * sy})`}>
				<ellipse rx={23} ry={29} fill={corOlho ?? LINHA} />
				{corOlho && <ellipse rx={12} ry={17} fill={LINHA} />}
				<circle cx={8} cy={-11} r={9} fill="#fff" />
				<circle cx={-7} cy={9} r={4.5} fill="#fff" />
			</g>
		);
	};
	const orelhaE = orelhasDobradas ? 'M -150 -40 Q -170 -120 -120 -120 Q -80 -118 -50 -100 Z' : 'M -150 -40 Q -168 -190 -112 -178 Q -70 -160 -40 -112 Z';
	const orelhaD = orelhasDobradas ? 'M 150 -40 Q 170 -120 120 -120 Q 80 -118 50 -100 Z' : 'M 150 -40 Q 168 -190 112 -178 Q 70 -160 40 -112 Z';
	return (
		<g>
			<g transform={`rotate(${-orelha} -95 -95)`}>
				<path d={orelhaE} fill={C.pelo} {...L} />
				{!orelhasDobradas && <path d="M -132 -70 Q -142 -150 -110 -148 Q -84 -136 -68 -110 Z" fill={ROSA} />}
			</g>
			<path d={orelhaD} fill={C.pelo} {...L} />
			{!orelhasDobradas && <path d="M 132 -70 Q 142 -150 110 -148 Q 84 -136 68 -110 Z" fill={ROSA} />}
			<ellipse cx={0} cy={0} rx={165} ry={132} fill={C.pelo} {...L} />
			<ellipse cx={0} cy={48} rx={78} ry={52} fill={C.creme} />
			<path d="M -34 -122 Q -30 -100 -24 -88 M 0 -130 L 0 -94 M 34 -122 Q 30 -100 24 -88" stroke={C.listra} strokeWidth={13} strokeLinecap="round" fill="none" />
			<path d="M -165 -10 L -128 -4 M -162 22 L -128 16 M 165 -10 L 128 -4 M 162 22 L 128 16" stroke={C.listra} strokeWidth={11} strokeLinecap="round" />
			{olho(-62)}
			{olho(62)}
			<ellipse cx={-104} cy={36} rx={25} ry={14} fill={BOCHECHA} opacity={0.65} />
			<ellipse cx={104} cy={36} rx={25} ry={14} fill={BOCHECHA} opacity={0.65} />
			<path d="M -13 20 Q 0 15 13 20 Q 5 32 0 32 Q -5 32 -13 20 Z" fill={ROSA} {...L} strokeWidth={5} />
			{boca === 'aberta' ? <path d="M -20 40 Q 0 74 20 40 Z" fill="#E56B7E" {...L} strokeWidth={6} /> : <path d="M -24 38 Q -12 52 0 38 Q 12 52 24 38" {...L} strokeWidth={6} fill="none" />}
			<path d="M -150 30 L -205 22 M -150 46 L -200 52 M 150 30 L 205 22 M 150 46 L 200 52" {...L} strokeWidth={5} fill="none" />
		</g>
	);
};

const Rabo: React.FC<{d: string; w?: number}> = ({d, w = 46}) => {
	const C = useContext(Pal);
	return (
		<g>
			<path d={d} stroke={LINHA} strokeWidth={w + 18} strokeLinecap="round" fill="none" />
			<path d={d} stroke={C.pelo} strokeWidth={w} strokeLinecap="round" fill="none" />
		</g>
	);
};

const Patinha: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => {
	const C = useContext(Pal);
	return (
		<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
			<ellipse rx={44} ry={30} fill={C.creme} {...L} />
			<path d="M -14 -6 L -14 6 M 0 -9 L 0 6 M 14 -6 L 14 6" {...L} strokeWidth={5} />
		</g>
	);
};

export type CabecaP = {olhos?: OlhosK; piscar?: number; boca?: 'w' | 'aberta'; corOlho?: string; orelhasDobradas?: boolean};
type PoseP = {f: number} & CabecaP;

/** Sentado. `filhote` = cabeça maior, corpo menor. `cambaleia` = andando desajeitado. */
export const Sentado: React.FC<PoseP & {rabo?: 'normal' | 'alto'; amassar?: boolean; cabX?: number; cabRot?: number; filhote?: boolean; cambaleia?: boolean; lambe?: boolean}> = ({f, olhos = 'abertos', piscar = 0, boca, corOlho, orelhasDobradas, rabo = 'normal', amassar, cabX = 0, cabRot = 0, filhote, cambaleia, lambe}) => {
	const C = useContext(Pal);
	const sw = Math.sin(f * 0.12) * 40;
	const resp = 1 + Math.sin(f * 0.15) * 0.015;
	const q = Math.sin(f * 1.6) * 4;
	const dRabo =
		rabo === 'alto'
			? `M 90 -60 Q 200 -80 205 -250 Q 208 -400 ${200 + q} -440 Q ${188 + q} -490 ${145 + q} -470`
			: `M 100 -40 Q 230 -40 ${215 + sw * 0.3} -150 Q ${210 + sw} -230 ${170 + sw} -250`;
	const pe = (fase: number) => (amassar ? -Math.max(0, Math.sin(f * 0.32 + fase)) * 34 : 0);
	const cab = filhote ? 1.22 : 1;
	const corpo = filhote ? 0.82 : 1;
	const balanco = cambaleia ? Math.sin(f * 0.18) * 9 : 0;
	const pataLambe = lambe ? Math.sin(f * 0.25) * 18 : 0;
	return (
		<g transform={`rotate(${balanco}) scale(${2 - resp} ${resp})`}>
			<g transform={`scale(${corpo})`}>
				<Rabo d={dRabo} />
				<path d="M -125 0 Q -160 -160 -92 -240 Q 0 -290 92 -240 Q 160 -160 125 0 Z" fill={C.pelo} {...L} />
				<ellipse cx={0} cy={-110} rx={72} ry={88} fill={C.creme} />
				<path d="M -122 -120 Q -100 -118 -88 -100 M -130 -70 Q -108 -70 -96 -54 M 122 -120 Q 100 -118 88 -100 M 130 -70 Q 108 -70 96 -54" stroke={C.listra} strokeWidth={12} strokeLinecap="round" fill="none" />
				{lambe ? <Patinha x={-40} y={-250 + pataLambe} rot={-30} /> : <Patinha x={-48} y={-8 + pe(0)} />}
				<Patinha x={48} y={-8 + pe(Math.PI)} />
			</g>
			<g transform={`translate(${cabX} ${-305 * corpo + Math.sin(f * 0.15) * 3 + (filhote ? 10 : 0)}) rotate(${cabRot + Math.sin(f * 0.05) * 4}) scale(${cab})`}>
				<Cabeca olhos={olhos} piscar={piscar} orelha={Math.max(0, Math.sin(f * 0.3)) ** 8 * 18} boca={lambe ? 'aberta' : boca} corOlho={corOlho} orelhasDobradas={orelhasDobradas} />
			</g>
		</g>
	);
};

/** "Pão" (loaf) — também serve de recém-nascido (escala pequena). */
export const Pao: React.FC<PoseP> = ({f, olhos = 'fechados', corOlho, orelhasDobradas}) => {
	const C = useContext(Pal);
	const resp = 1 + Math.sin(f * 0.1) * 0.025;
	return (
		<g>
			<g transform={`scale(1 ${resp})`}>
				<rect x={-250} y={-215} width={500} height={215} rx={105} fill={C.pelo} {...L} />
				<path d="M 60 -210 Q 75 -180 70 -150 M 120 -205 Q 138 -175 132 -140 M 180 -185 Q 196 -160 190 -128" stroke={C.listra} strokeWidth={13} strokeLinecap="round" fill="none" />
			</g>
			<Rabo d="M 235 -50 Q 190 10 20 -6" w={40} />
			<path d="M -200 -2 Q -175 -40 -150 -2 M -140 -2 Q -115 -40 -90 -2" fill={C.creme} {...L} strokeWidth={7} />
			<g transform={`translate(-115 ${-230 + Math.sin(f * 0.1) * 4}) scale(0.88)`}>
				<Cabeca olhos={olhos} corOlho={corOlho} orelhasDobradas={orelhasDobradas} />
			</g>
		</g>
	);
};

/** Deitada de lado (mamãe amamentando). */
export const Lado: React.FC<PoseP> = ({f, olhos = 'fechados'}) => {
	const C = useContext(Pal);
	const resp = 1 + Math.sin(f * 0.09) * 0.03;
	return (
		<g>
			<Rabo d={`M 280 -90 Q 410 -100 ${420 + Math.sin(f * 0.06) * 10} -20`} w={40} />
			<g transform={`translate(0 -105) scale(1 ${resp})`}>
				<ellipse cx={30} cy={0} rx={270} ry={110} fill={C.pelo} {...L} />
				<ellipse cx={20} cy={45} rx={170} ry={50} fill={C.creme} />
				<path d="M 0 -105 Q 15 -75 8 -45 M 80 -105 Q 95 -75 88 -45 M 160 -95 Q 172 -70 166 -45" stroke={C.listra} strokeWidth={13} strokeLinecap="round" fill="none" />
			</g>
			<g transform={`translate(-250 -150) rotate(-12) scale(0.8)`}>
				<Cabeca olhos={olhos} />
			</g>
		</g>
	);
};

/** Barriga para cima, patinhas mexendo. */
export const Barriga: React.FC<PoseP> = ({f, olhos = 'feliz'}) => {
	const C = useContext(Pal);
	const meneio = Math.sin(f * 0.18) * 12;
	const pata = (x: number, y: number, a: number) => {
		const rad = ((a + meneio) * Math.PI) / 180;
		const ex = x + Math.sin(rad) * 95;
		const ey = y - Math.cos(rad) * 95;
		return (
			<g key={`${x}`}>
				<path d={`M ${x} ${y} L ${ex} ${ey}`} stroke={LINHA} strokeWidth={66} strokeLinecap="round" />
				<path d={`M ${x} ${y} L ${ex} ${ey}`} stroke={C.pelo} strokeWidth={48} strokeLinecap="round" />
				<ellipse cx={ex} cy={ey} rx={30} ry={27} fill={C.creme} {...L} />
			</g>
		);
	};
	return (
		<g>
			<Rabo d={`M 220 -60 Q 330 -10 ${370 + meneio} -90`} w={40} />
			{pata(-130, -170, -25)}
			{pata(-50, -200, 10)}
			{pata(80, -195, -10)}
			{pata(160, -165, 25)}
			<ellipse cx={10} cy={-115} rx={240} ry={115} fill={C.pelo} {...L} />
			<ellipse cx={10} cy={-150} rx={165} ry={68} fill={C.creme} />
			<g transform={`translate(-255 -120) rotate(108) scale(0.8)`}>
				<Cabeca olhos={olhos} />
			</g>
		</g>
	);
};

/** Pulo de lado com costas arqueadas (brincadeira). */
export const Pulo: React.FC<PoseP & {virado?: boolean}> = ({f, olhos = 'arregalados', corOlho, virado}) => {
	const C = useContext(Pal);
	const h = Math.abs(Math.sin(f * 0.14)) * 60;
	return (
		<g transform={`translate(0 ${-h}) scale(${virado ? -1 : 1} 1)`}>
			<Rabo d={`M 170 -170 Q 260 -260 ${230 + Math.sin(f * 0.3) * 10} -360`} w={42} />
			{[-120, -60, 90, 150].map((x, i) => (
				<g key={i}>
					<path d={`M ${x} -120 L ${x + (i < 2 ? -10 : 10)} -10`} stroke={LINHA} strokeWidth={60} strokeLinecap="round" />
					<path d={`M ${x} -120 L ${x + (i < 2 ? -10 : 10)} -10`} stroke={C.pelo} strokeWidth={44} strokeLinecap="round" />
					<ellipse cx={x + (i < 2 ? -10 : 10)} cy={-6} rx={28} ry={20} fill={C.creme} {...L} />
				</g>
			))}
			<path d="M -190 -120 Q -170 -330 10 -320 Q 200 -320 210 -120 Q 0 -150 -190 -120 Z" fill={C.pelo} {...L} />
			<path d="M -40 -315 Q -30 -280 -40 -250 M 30 -320 Q 40 -285 30 -255 M 100 -305 Q 110 -275 100 -245" stroke={C.listra} strokeWidth={13} strokeLinecap="round" fill="none" />
			<g transform="translate(-200 -260) scale(0.78)">
				<Cabeca olhos={olhos} corOlho={corOlho} />
			</g>
		</g>
	);
};
