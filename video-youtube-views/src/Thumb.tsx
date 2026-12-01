import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, Icone, Rosto, TIT, Thumb as MiniThumb, Txt, fontesCss} from './prims';

/** Thumbnail do vídeo (1920x1080, exporte e reduza para 1280x720). v=1 ou 2. */
export const Thumb: React.FC<{v: number}> = ({v}) => (
	<AbsoluteFill style={{background: C.fundo}}>
		<style>{fontesCss}</style>
		<svg viewBox="0 0 1920 1080">
			<defs>
				<radialGradient id="tb" cx="30%" cy="50%" r="80%">
					<stop offset="0" stopColor={v === 1 ? '#3A0D14' : '#0F2A47'} />
					<stop offset="1" stopColor={C.fundo} />
				</radialGradient>
			</defs>
			<rect width={1920} height={1080} fill="url(#tb)" />
			{v === 1 ? (
				<>
					<g transform="translate(980 250) rotate(-4)">
						<rect x={-20} y={-20} width={880} height={380} rx={30} fill="#fff" />
						<rect width={840} height={340} rx={20} fill={C.card} />
						<Txt x={60} y={130} tam={70} anc="start" peso={900} c={C.cinza}>40 views</Txt>
						<line x1={50} y1={105} x2={400} y2={105} stroke={C.vermelho} strokeWidth={14} />
						<Txt x={60} y={290} tam={150} f={TIT} peso={400} anc="start" c={C.verde}>1.2M views</Txt>
					</g>
					<path d="M1000 900 Q1180 640 1640 640" fill="none" stroke={C.amarelo} strokeWidth={26} strokeLinecap="round" />
					<path d="M1580 590 L1660 640 L1590 700" fill="none" stroke={C.amarelo} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
					<g transform="translate(500 620)">
						<ellipse rx={330} ry={380} fill="#fff" />
						<Rosto e="surpresa" s={4} />
					</g>
					<Txt x={1380} y={1000} tam={130} f={TIT} peso={400} c={C.amarelo} borda="#000">NOT LUCK</Txt>
				</>
			) : (
				<>
					<g transform="translate(160 160) scale(1.6)">
						<MiniThumb w={520} h={292} c1={C.vermelho} c2={C.laranja} rosto="surpresa" contorno txt="WHY?!" />
					</g>
					<g transform="translate(1100 330) rotate(6)">
						<rect x={-20} y={-20} width={660} height={300} rx={40} fill={C.amarelo} />
						<Txt x={310} y={170} tam={170} f={TIT} peso={400} c={C.fundo}>CTR ↑</Txt>
					</g>
					<g transform="translate(1440 800) scale(1.3)"><Icone n="play" /></g>
					<Txt x={720} y={1010} tam={130} f={TIT} peso={400} c="#fff" borda="#000">MORE VIEWS</Txt>
				</>
			)}
		</svg>
	</AbsoluteFill>
);
