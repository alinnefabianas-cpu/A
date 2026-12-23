import React from 'react';
import {logoGabi} from './marca';

export const W = 460;
export const H = 960;

/** Aparelho em 3D: camadas empilhadas em Z dão a espessura da moldura. */
export const Celular: React.FC<{
	rx?: number; ry?: number; rz?: number; escala?: number; brilho?: number; sombra?: string; children: React.ReactNode;
}> = ({rx = 0, ry = 0, rz = 0, escala = 1, brilho = 0, sombra = 'rgba(0,0,0,.45)', children}) => (
	<div style={{width: W, height: H, transformStyle: 'preserve-3d', transform: `scale(${escala}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`, position: 'relative'}}>
		<div style={{position: 'absolute', inset: 30, borderRadius: 70, transform: 'translateZ(-70px) translateY(50px)', boxShadow: `0 0 90px 50px ${sombra}`, background: sombra}} />
		{Array.from({length: 13}, (_, i) => (
			<div key={i} style={{position: 'absolute', inset: -11, borderRadius: 79, transform: `translateZ(${-i * 2.6}px)`, background: i === 0 || i === 12 ? '#b9c6f5' : i % 4 === 2 ? '#1c338f' : '#3f5bd0'}} />
		))}
		<div style={{position: 'absolute', inset: -9, borderRadius: 77, transform: 'translateZ(-33px) rotateY(180deg)', backfaceVisibility: 'hidden', background: 'linear-gradient(130deg,#2b47c4,#192e8c 60%)'}}>
			<div style={{position: 'absolute', left: 26, top: 26, width: 190, height: 200, borderRadius: 52, background: '#152675', boxShadow: '0 6px 18px rgba(0,0,0,.5)'}}>
				{[[18, 20], [18, 106], [104, 63]].map(([x, y]) => <div key={y} style={{position: 'absolute', left: x, top: y, width: 70, height: 70, borderRadius: 35, background: 'radial-gradient(circle at 40% 35%,#3f5f9e,#0a0b0e 45%)', border: '5px solid #51545b'}} />)}
			</div>
			<svg viewBox="0 0 3870 2790" width={300} style={{position: 'absolute', left: 88, top: 400}}><path d={logoGabi} fill="#fff" opacity={0.8} /></svg>
		</div>
		<div style={{position: 'absolute', inset: -8, borderRadius: 76, background: '#050505', transform: 'translateZ(1px)'}} />
		<div style={{position: 'absolute', inset: 4, borderRadius: 64, overflow: 'hidden', background: '#000', transform: 'translateZ(2px)', backfaceVisibility: 'hidden'}}>
			{children}
			<div style={{position: 'absolute', top: 16, left: '50%', width: 124, height: 34, marginLeft: -62, borderRadius: 20, background: '#000'}} />
			<div style={{position: 'absolute', inset: -200, background: 'linear-gradient(115deg, transparent 42%, rgba(255,255,255,.17) 48%, rgba(255,255,255,.05) 56%, transparent 58%)', transform: `translateX(${brilho * 700}px)`}} />
		</div>
	</div>
);

