import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {Seta} from './componentes';
import {GatoFrente} from './gato';
import {COR} from './tema';

const fonte = `@font-face{font-family:Anton;src:url(${staticFile('fontes/Anton.woff2')}) format('woff2');}`;
const Brilho: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -40 Q6 -6 40 0 Q6 6 0 40 Q-6 6 -40 0 Q-6 -6 0 -40Z" fill="#ffd400" stroke="#1a1a1a" strokeWidth={4} />
);

export const Thumb: React.FC<{v: number}> = ({v}) => {
	const linhas = v === 1 ? ['WHY DO CATS', 'SLEEP SO', 'MUCH?'] : ['YOUR CAT SLEEPS', '16 HOURS', "HERE'S WHY"];
	const L: React.CSSProperties = {fontFamily: 'Anton', fontSize: v === 1 ? 170 : 150, lineHeight: 1.08, color: '#111', letterSpacing: 1, whiteSpace: 'nowrap'};
	return (
		<AbsoluteFill style={{background: '#fff'}}>
			<style>{fonte}</style>
			<div style={{position: 'absolute', left: 70, top: 170, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18}}>
				<div style={L}>{linhas[0]}</div>
				<div style={{...L, color: '#fff', background: '#e1262d', padding: '0 26px', transform: 'rotate(-2deg)'}}>{linhas[1]}</div>
				<div style={L}>{linhas[2]}</div>
			</div>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<GatoFrente x={1480} y={1040} escala={1.75} pelagem={v === 1 ? 'siames' : 'branco'} olhos="fechados" rabo="enrolado" />
				<g transform="translate(1690 470) scale(1.8)">
					<text x={0} y={0} fontFamily="Anton" fontSize={70} fill={COR.tinta}>Z</text>
					<text x={50} y={-60} fontFamily="Anton" fontSize={95} fill={COR.tinta}>Z</text>
					<text x={-40} y={-90} fontFamily="Anton" fontSize={55} fill={COR.tinta}>z</text>
				</g>
				<path transform="translate(1200 560) scale(1.3)" d="M 0 -60 a 60 60 0 1 0 44 104 a 46 46 0 1 1 -44 -104 Z" stroke="#1a1a1a" strokeWidth={5} fill="#ffd400" />
				<Seta de={{x: 1000, y: 900}} para={{x: 1190, y: 780}} t={-100} cor="#e1262d" w={16} curva={-60} />
				<Brilho x={1230} y={640} s={0.8} />
			</svg>
		</AbsoluteFill>
	);
};
