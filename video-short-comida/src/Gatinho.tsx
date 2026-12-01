// Gatinho kawaii (estilo fofo, cores pastel) com várias poses de dormir.
import React from 'react';

export const C = {
	pelo: '#FFC48C',
	listra: '#F29B52',
	creme: '#FFF3E2',
	linha: '#5A3825',
	rosa: '#FF9BB0',
	bochecha: '#FF8FA3',
};
const L = {stroke: C.linha, strokeWidth: 9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

export type OlhosK = 'abertos' | 'fechados' | 'feliz' | 'arregalados';

/** Cabeça centrada em (0,0). `piscar` 0..1 fecha os olhos abertos. */
export const Cabeca: React.FC<{olhos?: OlhosK; piscar?: number; orelha?: number; boca?: 'w' | 'aberta'}> = ({olhos = 'abertos', piscar = 0, orelha = 0, boca = 'w'}) => {
	const olho = (x: number) => {
		if (olhos === 'fechados') return <path d={`M ${x - 26} -4 Q ${x} 18 ${x + 26} -4`} {...L} fill="none" />;
		if (olhos === 'feliz') return <path d={`M ${x - 24} 8 Q ${x} -18 ${x + 24} 8`} {...L} fill="none" />;
		const big = olhos === 'arregalados' ? 1.25 : 1;
		const sy = Math.max(0.08, 1 - piscar);
		return (
			<g transform={`translate(${x} -4) scale(${big} ${big * sy})`}>
				<ellipse rx={23} ry={29} fill={C.linha} />
				<circle cx={8} cy={-11} r={9} fill="#fff" />
				<circle cx={-7} cy={9} r={4.5} fill="#fff" />
			</g>
		);
	};
	return (
		<g>
			{/* orelhas */}
			<g transform={`rotate(${-orelha} -95 -95)`}>
				<path d="M -150 -40 Q -168 -190 -112 -178 Q -70 -160 -40 -112 Z" fill={C.pelo} {...L} />
				<path d="M -132 -70 Q -142 -150 -110 -148 Q -84 -136 -68 -110 Z" fill={C.rosa} />
			</g>
			<path d="M 150 -40 Q 168 -190 112 -178 Q 70 -160 40 -112 Z" fill={C.pelo} {...L} />
			<path d="M 132 -70 Q 142 -150 110 -148 Q 84 -136 68 -110 Z" fill={C.rosa} />
			{/* rosto */}
			<ellipse cx={0} cy={0} rx={165} ry={132} fill={C.pelo} {...L} />
			<ellipse cx={0} cy={48} rx={78} ry={52} fill={C.creme} />
			<path d="M -34 -122 Q -30 -100 -24 -88 M 0 -130 L 0 -94 M 34 -122 Q 30 -100 24 -88" stroke={C.listra} strokeWidth={13} strokeLinecap="round" fill="none" />
			<path d="M -165 -10 L -128 -4 M -162 22 L -128 16 M 165 -10 L 128 -4 M 162 22 L 128 16" stroke={C.listra} strokeWidth={11} strokeLinecap="round" />
			{olho(-62)}
			{olho(62)}
			<ellipse cx={-104} cy={36} rx={25} ry={14} fill={C.bochecha} opacity={0.65} />
			<ellipse cx={104} cy={36} rx={25} ry={14} fill={C.bochecha} opacity={0.65} />
			<path d="M -13 20 Q 0 15 13 20 Q 5 32 0 32 Q -5 32 -13 20 Z" fill={C.rosa} {...L} strokeWidth={5} />
			{boca === 'aberta' ? (
				<path d="M -20 40 Q 0 74 20 40 Z" fill="#E56B7E" {...L} strokeWidth={6} />
			) : (
				<path d="M -24 38 Q -12 52 0 38 Q 12 52 24 38" {...L} strokeWidth={6} fill="none" />
			)}
			<path d="M -150 30 L -205 22 M -150 46 L -200 52 M 150 30 L 205 22 M 150 46 L 200 52" {...L} strokeWidth={5} fill="none" />
		</g>
	);
};

/** Rabo grosso com contorno. `d` = caminho central. */
const Rabo: React.FC<{d: string; w?: number}> = ({d, w = 46}) => (
	<g>
		<path d={d} stroke={C.linha} strokeWidth={w + 18} strokeLinecap="round" fill="none" />
		<path d={d} stroke={C.pelo} strokeWidth={w} strokeLinecap="round" fill="none" />
	</g>
);

const Patinha: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<ellipse rx={44} ry={30} fill={C.creme} {...L} />
		<path d="M -14 -6 L -14 6 M 0 -9 L 0 6 M 14 -6 L 14 6" {...L} strokeWidth={5} />
	</g>
);

type PoseP = {f: number; olhos?: OlhosK};

/** Sentado (acordado). */
export const Sentado: React.FC<PoseP & {piscar?: number; boca?: 'w' | 'aberta'; rabo?: 'normal' | 'alto'; amassar?: boolean; cabX?: number; cabRot?: number}> = ({f, olhos = 'abertos', piscar = 0, boca, rabo = 'normal', amassar, cabX = 0, cabRot = 0}) => {
	const sw = Math.sin(f * 0.12) * 40;
	const resp = 1 + Math.sin(f * 0.15) * 0.015;
	const q = Math.sin(f * 1.6) * 4;
	const dRabo =
		rabo === 'alto'
			? `M 90 -60 Q 200 -80 205 -250 Q 208 -400 ${200 + q} -440 Q ${188 + q} -490 ${145 + q} -470`
			: `M 100 -40 Q 230 -40 ${215 + sw * 0.3} -150 Q ${210 + sw} -230 ${170 + sw} -250`;
	const pe = (fase: number) => (amassar ? -Math.max(0, Math.sin(f * 0.32 + fase)) * 34 : 0);
	return (
		<g transform={`scale(${2 - resp} ${resp})`}>
			<Rabo d={dRabo} />
			<path d="M -125 0 Q -160 -160 -92 -240 Q 0 -290 92 -240 Q 160 -160 125 0 Z" fill={C.pelo} {...L} />
			<ellipse cx={0} cy={-110} rx={72} ry={88} fill={C.creme} />
			<path d="M -122 -120 Q -100 -118 -88 -100 M -130 -70 Q -108 -70 -96 -54 M 122 -120 Q 100 -118 88 -100 M 130 -70 Q 108 -70 96 -54" stroke={C.listra} strokeWidth={12} strokeLinecap="round" fill="none" />
			<Patinha x={-48} y={-8 + pe(0)} />
			<Patinha x={48} y={-8 + pe(Math.PI)} />
			<g transform={`translate(${cabX} ${-305 + Math.sin(f * 0.15) * 3}) rotate(${cabRot + Math.sin(f * 0.05) * 4})`}>
				<Cabeca olhos={olhos} piscar={piscar} orelha={Math.max(0, Math.sin(f * 0.3)) ** 8 * 18} boca={boca} />
			</g>
		</g>
	);
};

/** Ratinho de brinquedo. */
export const RatoBrinquedo: React.FC<{s?: number}> = ({s = 1}) => (
	<g transform={`scale(${s})`}>
		<path d="M 60 -20 Q 120 -10 130 -60" stroke={C.linha} strokeWidth={8} fill="none" strokeLinecap="round" />
		<path d="M -80 0 Q -70 -80 10 -80 Q 80 -75 75 0 Z" fill="#C9C3D9" {...L} />
		<circle cx={-20} cy={-82} r={26} fill="#C9C3D9" {...L} />
		<circle cx={-20} cy={-82} r={12} fill={C.rosa} />
		<circle cx={-55} cy={-40} r={7} fill={C.linha} />
		<circle cx={-82} cy={-12} r={9} fill={C.rosa} />
	</g>
);

/** Joaninha (o "inseto" de presente). */
export const Joaninha: React.FC<{s?: number}> = ({s = 1}) => (
	<g transform={`scale(${s})`}>
		<circle cx={-48} cy={-30} r={22} fill={C.linha} />
		<ellipse cx={0} cy={-34} rx={48} ry={36} fill="#FF5A5A" {...L} />
		<path d="M 0 -70 L 0 2" {...L} strokeWidth={6} />
		<circle cx={-22} cy={-44} r={8} fill={C.linha} />
		<circle cx={20} cy={-24} r={8} fill={C.linha} />
		<circle cx={22} cy={-50} r={7} fill={C.linha} />
	</g>
);

/** "Pão" (loaf). `pataRosto` = pata cobrindo os olhos. */
export const Pao: React.FC<PoseP & {pataRosto?: boolean}> = ({f, olhos = 'fechados', pataRosto}) => {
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
				<Cabeca olhos={olhos} />
				{pataRosto && (
					<g transform="translate(-30 -12) rotate(-12)">
						<path d="M 150 120 Q 120 40 40 0" stroke={C.linha} strokeWidth={84} strokeLinecap="round" fill="none" />
						<path d="M 150 120 Q 120 40 40 0" stroke={C.pelo} strokeWidth={66} strokeLinecap="round" fill="none" />
						<ellipse cx={10} cy={-6} rx={78} ry={50} fill={C.creme} {...L} />
						<ellipse cx={12} cy={4} rx={20} ry={15} fill={C.rosa} />
						<circle cx={-26} cy={-24} r={9} fill={C.rosa} />
						<circle cx={4} cy={-34} r={9} fill={C.rosa} />
						<circle cx={36} cy={-28} r={9} fill={C.rosa} />
					</g>
				)}
			</g>
		</g>
	);
};

/** Rosquinha (donut): enrolado, rabo cobrindo o focinho. */
export const Rosca: React.FC<PoseP> = ({f}) => {
	const resp = 1 + Math.sin(f * 0.1) * 0.03;
	return (
		<g transform={`translate(0 ${-200 * (1 - resp)}) scale(${resp})`}>
			<ellipse cx={0} cy={-170} rx={250} ry={175} fill={C.pelo} {...L} />
			<path d="M 120 -320 Q 170 -290 190 -240 M 170 -300 Q 220 -260 230 -200 M 60 -335 Q 110 -320 140 -280" stroke={C.listra} strokeWidth={13} strokeLinecap="round" fill="none" />
			<g transform="translate(-40 -165) rotate(-14) scale(0.78)">
				<Cabeca olhos="fechados" />
			</g>
			<Rabo d="M 235 -110 Q 230 0 40 -30 Q -110 -55 -170 -110" w={50} />
			<ellipse cx={-176} cy={-114} rx={30} ry={30} fill={C.listra} {...L} />
		</g>
	);
};

/** Dormindo de lado, esticado. */
export const Lado: React.FC<PoseP> = ({f}) => {
	const resp = 1 + Math.sin(f * 0.09) * 0.035;
	const pe = Math.sin(f * 0.25) > 0.92 ? 6 : 0; // patinha treme (sonhando)
	return (
		<g>
			<Rabo d={`M 280 -90 Q 410 -100 ${420 + Math.sin(f * 0.06) * 10} -20`} w={40} />
			<path d={`M -150 -55 L ${-330 - pe} -40`} stroke={C.linha} strokeWidth={70} strokeLinecap="round" />
			<path d={`M -150 -55 L ${-330 - pe} -40`} stroke={C.pelo} strokeWidth={52} strokeLinecap="round" />
			<path d="M 200 -45 L 370 -20" stroke={C.linha} strokeWidth={70} strokeLinecap="round" />
			<path d="M 200 -45 L 370 -20" stroke={C.pelo} strokeWidth={52} strokeLinecap="round" />
			<g transform={`translate(0 -105) scale(1 ${resp})`}>
				<ellipse cx={30} cy={0} rx={270} ry={110} fill={C.pelo} {...L} />
				<ellipse cx={20} cy={45} rx={170} ry={50} fill={C.creme} />
				<path d="M 0 -105 Q 15 -75 8 -45 M 80 -105 Q 95 -75 88 -45 M 160 -95 Q 172 -70 166 -45" stroke={C.listra} strokeWidth={13} strokeLinecap="round" fill="none" />
			</g>
			<ellipse cx={-330 - pe} cy={-40} rx={34} ry={30} fill={C.creme} {...L} />
			<ellipse cx={372} cy={-20} rx={34} ry={30} fill={C.creme} {...L} />
			<g transform={`translate(-250 -150) rotate(-12) scale(0.8)`}>
				<Cabeca olhos="fechados" />
			</g>
		</g>
	);
};

/** Barriga para cima. `armadilha` 0..1: patas agarram, olhos arregalados. */
export const Barriga: React.FC<PoseP & {armadilha?: number}> = ({f, armadilha = 0}) => {
	const meneio = Math.sin(f * 0.18) * 12 * (1 - armadilha);
	const pata = (x: number, y: number, a: number, alvo: number) => {
		const ang = a + meneio + (alvo - a) * armadilha;
		const rad = (ang * Math.PI) / 180;
		const ex = x + Math.sin(rad) * 95;
		const ey = y - Math.cos(rad) * 95;
		return (
			<g key={`${x}`}>
				<path d={`M ${x} ${y} L ${ex} ${ey}`} stroke={C.linha} strokeWidth={66} strokeLinecap="round" />
				<path d={`M ${x} ${y} L ${ex} ${ey}`} stroke={C.pelo} strokeWidth={48} strokeLinecap="round" />
				<ellipse cx={ex} cy={ey} rx={30} ry={27} fill={C.creme} {...L} />
				{armadilha > 0.6 && <path d={`M ${ex - 14} ${ey - 26} l -4 -14 M ${ex} ${ey - 28} l 0 -15 M ${ex + 14} ${ey - 26} l 4 -14`} {...L} strokeWidth={5} />}
			</g>
		);
	};
	return (
		<g>
			<Rabo d={`M 220 -60 Q 330 -10 ${370 + meneio} -90`} w={40} />
			{pata(-130, -170, -25, 25)}
			{pata(-50, -200, 10, -30)}
			{pata(80, -195, -10, 30)}
			{pata(160, -165, 25, -25)}
			<ellipse cx={10} cy={-115} rx={240} ry={115} fill={C.pelo} {...L} />
			<ellipse cx={10} cy={-150} rx={165} ry={68} fill={C.creme} />
			<path d="M -60 -175 q 10 12 0 24 M 10 -185 q 10 12 0 24 M 80 -175 q 10 12 0 24" stroke="#F5DDBD" strokeWidth={8} strokeLinecap="round" fill="none" />
			<g transform={`translate(-255 -120) rotate(${108 - armadilha * 20}) scale(0.8)`}>
				<Cabeca olhos={armadilha > 0.5 ? 'arregalados' : 'feliz'} />
			</g>
		</g>
	);
};

export const LINHA = C.linha;
export const ROSA = C.rosa;
