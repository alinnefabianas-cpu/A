import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {ComPelagem, Sentado} from './Gatinho';
import {Brilho, Icone} from './Kawaii';
import {fonteCss} from './Video';

const anton = `@font-face{font-family:Anton;src:url(${staticFile('fontes/Anton.woff2')}) format('woff2');}`;

export const Thumb: React.FC<{v: number}> = ({v}) => {
	const linhas = v === 1 ? ['MAKE YOUR CAT', 'HAPPIER', '9 SECRETS'] : ['IS YOUR CAT', 'HAPPY?', 'CHECK THIS'];
	const L: React.CSSProperties = {fontFamily: 'Anton', fontSize: 150, lineHeight: 1.08, color: '#111', letterSpacing: 1, whiteSpace: 'nowrap'};
	return (
		<AbsoluteFill style={{background: 'radial-gradient(circle at 70% 55%, #FFE8EF 0%, #FFC9DA 100%)'}}>
			<style>{anton + fonteCss}</style>
			<div style={{position: 'absolute', left: 70, top: 190, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18}}>
				<div style={L}>{linhas[0]}</div>
				<div style={{...L, color: '#fff', background: '#e1262d', padding: '0 26px', transform: 'rotate(-2deg)'}}>{linhas[1]}</div>
				<div style={L}>{linhas[2]}</div>
			</div>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<g transform="translate(1560 1080) scale(1.15)">
					<ComPelagem p="laranja">
						<Sentado f={0} olhos={v === 1 ? "feliz" : "abertos"} corOlho="#7BC67E" rabo="alto" />
					</ComPelagem>
				</g>
				{v === 1 ? (
					<>
						<g transform="translate(1170 560) scale(0.9)"><Icone tipo="varinha" f={0} /></g>
						<g transform="translate(1810 280) scale(1.6)"><Icone tipo="coracao" f={0} /></g>
						<g transform="translate(1250 300) scale(0.9)"><Icone tipo="coracao" f={0} /></g>
					</>
				) : (
					<>
						<g transform="translate(1810 260) scale(0.9)"><Icone tipo="interrogacao" f={0} /></g>
						<g transform="translate(1200 330) scale(1.2)"><Icone tipo="coracao" f={0} /></g>
						<g transform="translate(1180 700) scale(0.7)"><Icone tipo="check" f={0} /></g>
					</>
				)}
				<g transform="translate(1400 180)"><Brilho s={0.9} /></g>
			</svg>
		</AbsoluteFill>
	);
};
