import React from 'react';
import {Easing, interpolate} from 'remotion';
import {cabecaT, caudaT, corpoF, corpoT, logoGabi, logoLima} from './marca';

export const AZUL = '#192e8c';
export const VIVO = '#3d63f2';
export const CLARO = '#dce5ff';
export const CINZA = '#8a9eac';

// Preenchimento branco da cabeça, logo por dentro do contorno
const CABECA = 'M604 600L596 545L640 425L735 310L750 200L800 100L862 62L920 110L985 245L1130 290L1245 350L1360 325L1480 315L1485 370L1440 480L1350 570L1340 660L1300 750L1235 825L1150 852L1145 930L1075 962L1000 930L945 880L900 830L905 745L860 730L685 722L625 650Z';

/** Mascote em camadas: cauda abana, cabeça balança (lambida), corpo respira. */
export const Gato: React.FC<{t: number; largura: number; lambe?: number; cauda?: number; contorno?: string; cinza?: boolean; style?: React.CSSProperties}> = ({t, largura, lambe = 0, cauda = 1, contorno, cinza, style}) => {
	const cor = cinza ? '#5c626b' : AZUL;
	const resp = 1 + Math.sin(t * 3) * 0.006;
	const gc = `rotate(${Math.sin(t * 4.2) * 5 * cauda} 300 1150)`;
	const gh = `translate(${lambe * 5} ${lambe * 13}) rotate(${lambe * 3.2} 760 760)`;
	const gb = `translate(0 ${1430 * (1 - resp)}) scale(1 ${resp})`;
	return (
		<svg viewBox="0 0 1560 1500" width={largura} height={(largura * 1500) / 1560} style={{overflow: 'visible', ...style}}>
			{contorno && (
				<g fill={contorno} stroke={contorno} strokeWidth={56} strokeLinejoin="round">
					<path d={caudaT} transform={gc} /><path d={corpoF} transform={gb} /><path d={CABECA} transform={gh} /><path d={corpoT} transform={gb} />
				</g>
			)}
			<path d={caudaT} transform={gc} fill={cor} stroke={cor} strokeWidth={6} />
			<g transform={gb}><path d={corpoF} fill="#fff" /><path d={corpoT} fill={cor} /></g>
			<g transform={gh}><path d={CABECA} fill="#fff" /><path d={cabecaT} fill={cor} /></g>
		</svg>
	);
};

/** Patinha que entra em cena (origem = ponta da pata). */
export const Pata: React.FC<{x: number; y: number; giro?: number; escala?: number}> = ({x, y, giro = 0, escala = 1}) => (
	<svg width={10} height={10} style={{position: 'absolute', left: x, top: y, overflow: 'visible', filter: 'drop-shadow(0 26px 24px rgba(15,28,90,.35))'}}>
		<g transform={`rotate(${giro}) scale(${escala})`}>
			<path d="M-138 1700L-122 310C-168 240 -176 140 -142 92C-128 36 -74 22 -52 50C-36 2 36 2 52 50C74 22 128 36 142 92C176 140 168 240 122 310L138 1700Z" fill="#fff" stroke="#fff" strokeWidth={38} strokeLinejoin="round" />
			<path d="M-138 1700L-122 300L-98 284L-78 312L-52 288L-30 316L0 290L30 316L52 288L78 312L98 284L122 300L138 1700Z" fill="#fff" stroke={AZUL} strokeWidth={13} strokeLinejoin="round" />
			<path d="M-122 310C-168 240 -176 140 -142 92C-128 36 -74 22 -52 50C-36 2 36 2 52 50C74 22 128 36 142 92C176 140 168 240 122 310L98 334L78 304L52 336L30 306L0 338L-30 306L-52 336L-78 304L-98 334Z" fill={AZUL} />
			<path d="M-52 52C-66 88 -64 120 -50 146M52 52C66 88 64 120 50 146" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" />
		</g>
	</svg>
);

// Traçados centrais das letras: servem de máscara para a logo se escrever
const TRACOS: [string, number, number][] = [
	['M492 266C450 292 400 262 350 250C280 230 215 245 170 310C115 390 130 490 200 540C280 585 370 565 433 512L433 640C432 720 380 783 290 783C200 783 150 720 170 660C190 600 230 560 260 525L416 397L250 280L250 465', 0, 0.5],
	['M490 335C560 300 600 275 650 285C705 300 718 340 715 400L708 480C708 520 720 545 738 568M790 395C740 425 690 395 610 395C530 398 488 445 490 495C495 550 540 572 590 570C640 566 670 545 700 515', 0.47, 0.72],
	['M785 168C812 190 812 220 806 260L780 420C780 510 820 570 895 570C980 568 1045 490 1047 390C1045 320 1000 290 950 297C890 302 830 345 770 385L700 408', 0.58, 0.88],
	['M1105 300C1130 370 1130 430 1110 490L1045 577M1108 490C1112 530 1125 555 1150 573', 0.8, 0.97],
	['M1077 243L1079 245', 0.94, 1],
];
let ids = 0;
export const Logo: React.FC<{p: number; largura: number; cor?: string; corLima?: string; lima?: number}> = ({p, largura, cor = AZUL, corLima = CINZA, lima = 1}) => {
	const [id] = React.useState(() => `logo${ids++}`);
	return (
		<svg viewBox="100 130 1090 690" width={largura} height={(largura * 690) / 1090} style={{overflow: 'visible', display: 'block'}}>
			<mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={1290} height={930}>
				{TRACOS.map(([d, a, b], i) => {
					const u = interpolate(p, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
					return u > 0 ? <path key={i} d={d} pathLength={1} strokeDasharray={u >= 1 ? undefined : `${u} 2`} stroke="#fff" strokeWidth={66} strokeLinecap="round" strokeLinejoin="round" fill="none" /> : null;
				})}
				{p >= 1 && <rect width={1290} height={930} fill="#fff" />}
			</mask>
			<g mask={`url(#${id})`}><path d={logoGabi} transform="scale(.33333)" fill={cor} /></g>
			<g style={{opacity: Math.min(1, lima * 1.5)}} transform={`translate(0 ${(1 - lima) * 60})`}><path d={logoLima} fillRule="evenodd" fill={corLima} stroke={corLima} strokeWidth={5} strokeLinejoin="round" /></g>
		</svg>
	);
};
