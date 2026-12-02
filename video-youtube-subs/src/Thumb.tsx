import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Icone, Rosto, TIT, Txt, fontesCss} from './prims';

/** Thumbnails do vídeo "First 1,000 Subscribers" (1920x1080; exporte em 1280x720). v=1 ou 2. */
export const Thumb: React.FC<{v: number}> = ({v}) => (
	<AbsoluteFill style={{background: C.fundo}}>
		<style>{fontesCss}</style>
		<svg viewBox="0 0 1920 1080">
			<defs>
				<radialGradient id="tb" cx="70%" cy="40%" r="80%">
					<stop offset="0" stopColor={v === 1 ? '#0E3B2C' : '#3A0D14'} />
					<stop offset="1" stopColor={C.fundo} />
				</radialGradient>
			</defs>
			<rect width={1920} height={1080} fill="url(#tb)" />
			{v === 1 ? (
				<>
					<g transform="translate(1340 330)">
						<Txt tam={330} f={TIT} peso={400} c={C.verde} borda="#000">1,000</Txt>
						<Txt y={130} tam={90} f={TIT} peso={400} c="#fff" borda="#000">SUBSCRIBERS</Txt>
					</g>
					<rect x={860} y={600} width={960} height={90} rx={45} fill={C.card} stroke="#fff" strokeWidth={8} />
					<rect x={860} y={600} width={960} height={90} rx={45} fill={C.verde} />
					<g transform="translate(1340 880)">
						<rect x={-330} y={-85} width={660} height={150} rx={75} fill={C.vermelho} />
						<Txt y={30} tam={92} f={TIT} peso={400} c="#fff">FROM ZERO</Txt>
					</g>
					<g transform="translate(440 640)">
						<ellipse rx={330} ry={380} fill="#fff" />
						<Rosto e="feliz" s={4} />
					</g>
					<g transform="translate(160 200) scale(0.8) rotate(-15)"><Icone n="sino" c={C.amarelo} /></g>
				</>
			) : (
				<>
					<g transform="translate(470 560) rotate(-4)">
						<rect x={-380} y={-260} width={760} height={520} rx={40} fill="#fff" />
						<rect x={-350} y={-230} width={700} height={460} rx={26} fill={C.card} />
						<Txt y={-80} tam={70} c={C.cinza} peso={900}>100,000 views</Txt>
						<Txt y={90} tam={140} f={TIT} peso={400} c={C.vermelho}>+3 SUBS?!</Txt>
					</g>
					<g transform="translate(1440 600)">
						<ellipse rx={300} ry={350} fill="#fff" />
						<Rosto e="surpresa" s={3.7} />
					</g>
					<Txt x={960} y={1010} tam={120} f={TIT} peso={400} c={C.amarelo} borda="#000">VIEWS ≠ SUBSCRIBERS</Txt>
				</>
			)}
		</svg>
	</AbsoluteFill>
);
