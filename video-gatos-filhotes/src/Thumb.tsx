import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {ComPelagem, LINHA, Pao, Sentado} from './Gatinho';
import {Brilho, Coracao} from './Kawaii';
import {fonteCss} from './Video';

const anton = `@font-face{font-family:Anton;src:url(${staticFile('fontes/Anton.woff2')}) format('woff2');}`;

export const Thumb: React.FC<{v: number}> = ({v}) => {
	const linhas = v === 1 ? ["A KITTEN'S", 'FIRST YEAR', 'WEEK BY WEEK'] : ['FROM THIS...', '...TO THIS', 'IN 1 YEAR'];
	const L: React.CSSProperties = {fontFamily: 'Anton', fontSize: 150, lineHeight: 1.08, color: '#111', letterSpacing: 1, whiteSpace: 'nowrap'};
	return (
		<AbsoluteFill style={{background: 'radial-gradient(circle at 70% 55%, #FFE3EC 0%, #FFC9DA 100%)'}}>
			<style>{anton + fonteCss}</style>
			<div style={{position: 'absolute', left: 70, top: 190, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18}}>
				<div style={L}>{linhas[0]}</div>
				<div style={{...L, color: '#fff', background: '#e1262d', padding: '0 26px', transform: 'rotate(-2deg)'}}>{linhas[1]}</div>
				<div style={L}>{linhas[2]}</div>
			</div>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				{v === 1 ? (
					<g transform="translate(1450 1060) scale(1.25)">
						<ComPelagem p="laranja">
							<Sentado f={0} filhote corOlho="#5DADE2" rabo="alto" />
						</ComPelagem>
					</g>
				) : (
					<>
						<g transform="translate(1130 1010) scale(0.62)">
							<ComPelagem p="laranja">
								<Pao f={0} olhos="fechados" orelhasDobradas />
							</ComPelagem>
						</g>
						<path d="M 1200 780 Q 1290 600 1400 610" fill="none" stroke="#e1262d" strokeWidth={18} strokeLinecap="round" />
						<path d="M 1370 570 L 1410 612 L 1355 640" fill="none" stroke="#e1262d" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
						<g transform="translate(1620 1060) scale(1.0)">
							<ComPelagem p="laranja">
								<Sentado f={0} corOlho="#7BC67E" rabo="alto" />
							</ComPelagem>
						</g>
					</>
				)}
				<g transform="translate(1800 260)"><Coracao s={2.2} /></g>
				<g transform="translate(1180 330)"><Coracao s={1.2} /></g>
				<g transform="translate(1120 640)"><Brilho s={1.1} /></g>
				<g transform="translate(1850 620)"><Brilho s={0.8} /></g>
				<path d="M 0 0" stroke={LINHA} />
			</svg>
		</AbsoluteFill>
	);
};
