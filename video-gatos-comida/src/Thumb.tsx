import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {ComPelagem, Sentado} from './Gatinho';
import {Brilho, Icone} from './Kawaii';
import {fonteCss} from './Video';

const anton = `@font-face{font-family:Anton;src:url(${staticFile('fontes/Anton.woff2')}) format('woff2');}`;

export const Thumb: React.FC<{v: number}> = ({v}) => {
	const linhas = v === 1 ? ['CAN CATS', 'EAT THAT?', 'SAFE OR DANGER'] : ['NEVER FEED', 'YOUR CAT', 'THESE FOODS'];
	const L: React.CSSProperties = {fontFamily: 'Anton', fontSize: 150, lineHeight: 1.08, color: '#111', letterSpacing: 1, whiteSpace: 'nowrap'};
	return (
		<AbsoluteFill style={{background: 'radial-gradient(circle at 70% 55%, #FFF5D9 0%, #FFE19E 100%)'}}>
			<style>{anton + fonteCss}</style>
			<div style={{position: 'absolute', left: 70, top: 190, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18}}>
				<div style={L}>{linhas[0]}</div>
				<div style={{...L, color: '#fff', background: '#e1262d', padding: '0 26px', transform: 'rotate(-2deg)'}}>{linhas[1]}</div>
				<div style={L}>{linhas[2]}</div>
			</div>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<g transform="translate(1560 1080) scale(1.15)">
					<ComPelagem p="laranja">
						<Sentado f={0} olhos="arregalados" corOlho="#F2C94C" />
					</ComPelagem>
				</g>
				{v === 1 ? (
					<>
						<g transform="translate(1180 330) scale(0.8)"><Icone tipo="frango" f={0} /></g>
						<g transform="translate(1290 290) scale(0.6)"><Icone tipo="check" f={0} /></g>
						<g transform="translate(1180 700) scale(0.7)"><Icone tipo="chocolate" f={0} /></g>
						<g transform="translate(1260 610) scale(0.6)"><Icone tipo="xis" f={0} /></g>
						<g transform="translate(1830 230) scale(0.6)"><Icone tipo="interrogacao" f={0} /></g>
					</>
				) : (
					<>
						<g transform="translate(1180 330) scale(0.75)"><Icone tipo="chocolate" f={0} /></g>
						<g transform="translate(1180 720) scale(0.7)"><Icone tipo="cebola" f={0} /></g>
						<g transform="translate(1760 300) scale(0.7)"><Icone tipo="uva" f={0} /></g>
						<g transform="translate(1260 260) scale(0.6)"><Icone tipo="xis" f={0} /></g>
						<g transform="translate(1260 640) scale(0.6)"><Icone tipo="xis" f={0} /></g>
						<g transform="translate(1830 230) scale(0.55)"><Icone tipo="xis" f={0} /></g>
					</>
				)}
				<g transform="translate(1400 180)"><Brilho s={0.9} /></g>
			</svg>
		</AbsoluteFill>
	);
};
