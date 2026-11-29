import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {Seta} from './componentes';
import {GatoFrente} from './gato';
import {COR} from './tema';
import {Planta} from './sono';

const fonte = `@font-face{font-family:Anton;src:url(${staticFile('fontes/Anton.woff2')}) format('woff2');}`;
const Brilho: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -40 Q6 -6 40 0 Q6 6 0 40 Q-6 6 -40 0 Q-6 -6 0 -40Z" fill="#ffd400" stroke="#1a1a1a" strokeWidth={4} />
);

export const Thumb: React.FC<{v: number}> = ({v}) => {
	const linhas = v === 1 ? ['WHY CATS GO', 'CRAZY', 'FOR CATNIP'] : ['CATNIP DOES', 'THIS', 'TO YOUR CAT'];
	const L: React.CSSProperties = {fontFamily: 'Anton', fontSize: 170, lineHeight: 1.08, color: '#111', letterSpacing: 1, whiteSpace: 'nowrap'};
	return (
		<AbsoluteFill style={{background: '#fff'}}>
			<style>{fonte}</style>
			<div style={{position: 'absolute', left: 70, top: 170, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18}}>
				<div style={L}>{linhas[0]}</div>
				<div style={{...L, color: '#fff', background: '#e1262d', padding: '0 26px', transform: 'rotate(-2deg)'}}>{linhas[1]}</div>
				<div style={L}>{linhas[2]}</div>
			</div>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<GatoFrente x={1480} y={1040} escala={1.75} pelagem={v === 1 ? 'siames' : 'branco'} olhos="dilatado" boca="lingua" rabo="tremendo" />
				<Planta x={1150} y={1060} t={-100} s={1.6} />
				<Planta x={1830} y={1060} t={-100} s={1.2} amassada />
				<Seta de={{x: 960, y: 940}} para={{x: 1080, y: 760}} t={-100} cor="#e1262d" w={16} curva={-60} />
				<Brilho x={1230} y={640} s={0.8} />
			</svg>
		</AbsoluteFill>
	);
};
