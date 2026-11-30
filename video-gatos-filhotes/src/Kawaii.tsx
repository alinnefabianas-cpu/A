// Ícones e acessórios no estilo kawaii (contorno marrom, cores pastel).
import React from 'react';
import {LINHA, ROSA} from './Gatinho';

export const FONTE = 'Fredoka';
const L = {stroke: LINHA, strokeWidth: 8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

export const Texto: React.FC<{x: number; y: number; tam: number; cor?: string; borda?: string; children: React.ReactNode; s?: number; rot?: number; ancora?: 'start' | 'middle' | 'end'}> = ({x, y, tam, cor = '#fff', borda = LINHA, children, s = 1, rot = 0, ancora = 'middle'}) => (
	<text transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} textAnchor={ancora} fontFamily={FONTE} fontWeight={700} fontSize={tam} fill={cor} stroke={borda} strokeWidth={tam * 0.16} strokeLinejoin="round" paintOrder="stroke">
		{children}
	</text>
);

export const Coracao: React.FC<{s?: number; cor?: string}> = ({s = 1, cor = '#FF5C8A'}) => <path transform={`scale(${s})`} d="M0 30 C -60 -10 -40 -60 0 -30 C 40 -60 60 -10 0 30 Z" fill={cor} {...L} strokeWidth={6} />;
export const Brilho: React.FC<{s?: number; cor?: string}> = ({s = 1, cor = '#FFD23F'}) => <path transform={`scale(${s})`} d="M0 -40 Q6 -6 40 0 Q6 6 0 40 Q-6 6 -40 0 Q-6 -6 0 -40Z" fill={cor} {...L} strokeWidth={5} />;

export type IconeTipo =
	| 'coracao' | 'brilho' | 'zzz' | 'sabonete' | 'balanca' | 'dente' | 'caixaAreia' | 'novelo' | 'rato' | 'vacina' | 'casa' | 'bolo'
	| 'calendario' | 'ninho' | 'olho' | 'som' | 'mao' | 'cerebro' | 'esponja' | 'tigela' | 'leite' | 'xis' | 'check' | 'interrogacao'
	| 'balao' | 'pegadas' | 'cobertor' | 'cabo' | 'nariz' | 'gotas' | 'relogio' | 'termometro';

export const Icone: React.FC<{tipo: IconeTipo; f: number; txt?: string; cor?: string}> = ({tipo, f, txt, cor}) => {
	switch (tipo) {
		case 'coracao':
			return <Coracao s={1.2} cor={cor} />;
		case 'brilho':
			return <g transform={`rotate(${f * 1.5})`}><Brilho s={1} cor={cor} /></g>;
		case 'zzz':
			return (
				<g>
					{[0, 1, 2].map((i) => {
						const c = (f / 55 + i / 3) % 1;
						return (
							<Texto key={i} x={c * 80 + Math.sin(c * 6) * 10} y={-c * 200} tam={44 + c * 46} cor="#fff" borda={cor ?? '#8A7FD0'}>
								<tspan opacity={Math.min(1, (1 - c) * 3)}>z</tspan>
							</Texto>
						);
					})}
				</g>
			);
		case 'sabonete':
			return (
				<g>
					<rect x={-110} y={-60} width={220} height={120} rx={50} fill="#BDE8F5" {...L} />
					<Texto x={0} y={14} tam={44} cor="#fff" borda="#5BB6D6">SOAP</Texto>
					{[0, 1, 2].map((i) => <circle key={i} cx={-70 + i * 60} cy={-95 - ((f + i * 20) % 60)} r={14 + i * 4} fill="#fff" opacity={0.8} {...L} strokeWidth={4} />)}
				</g>
			);
		case 'balanca':
			return (
				<g>
					<path d="M -150 0 L 150 0 L 120 -70 L -120 -70 Z" fill="#E7E2FF" {...L} />
					<rect x={-70} y={-55} width={140} height={44} rx={12} fill="#fff" {...L} strokeWidth={6} />
					<Texto x={0} y={-22} tam={34} cor={cor ?? '#7A5CF0'} borda="#fff">{txt ?? '100 g'}</Texto>
				</g>
			);
		case 'dente':
			return (
				<g>
					<path d="M -60 -80 Q -90 -10 -60 60 Q -45 90 -30 40 Q 0 10 30 40 Q 45 90 60 60 Q 90 -10 60 -80 Q 30 -100 0 -85 Q -30 -100 -60 -80 Z" fill="#fff" {...L} />
					<circle cx={-25} cy={-30} r={7} fill={LINHA} />
					<circle cx={25} cy={-30} r={7} fill={LINHA} />
					<path d="M -12 -8 Q 0 4 12 -8" {...L} strokeWidth={5} fill="none" />
				</g>
			);
		case 'caixaAreia':
			return (
				<g>
					<path d="M -170 -90 L 170 -90 L 140 0 L -140 0 Z" fill="#A7D8FF" {...L} />
					<path d="M -160 -90 Q -100 -120 -40 -95 Q 20 -125 80 -98 Q 130 -120 160 -90" fill="#F5DDB0" {...L} strokeWidth={6} />
				</g>
			);
		case 'novelo':
			return (
				<g transform={`rotate(${f * 2})`}>
					<circle r={70} fill="#FF9EC4" {...L} />
					<path d="M -60 -30 Q 0 -70 60 -30 M -66 10 Q 0 -30 66 10 M -50 45 Q 0 10 50 45" {...L} strokeWidth={5} fill="none" />
				</g>
			);
		case 'rato':
			return (
				<g>
					<path d="M 60 -20 Q 120 -10 130 -60" stroke={LINHA} strokeWidth={8} fill="none" strokeLinecap="round" />
					<path d="M -80 0 Q -70 -80 10 -80 Q 80 -75 75 0 Z" fill="#C9C3D9" {...L} />
					<circle cx={-20} cy={-82} r={26} fill="#C9C3D9" {...L} />
					<circle cx={-20} cy={-82} r={12} fill={ROSA} />
					<circle cx={-55} cy={-40} r={7} fill={LINHA} />
				</g>
			);
		case 'vacina':
			return (
				<g transform="rotate(-35)">
					<rect x={-30} y={-110} width={60} height={160} rx={14} fill="#E9F7FF" {...L} />
					<rect x={-30} y={-40} width={60} height={90} rx={10} fill="#8FE3B0" />
					<rect x={-30} y={-110} width={60} height={160} rx={14} fill="none" {...L} />
					<path d="M 0 50 L 0 110 M -40 -110 L 40 -110 M 0 -110 L 0 -150 M -25 -150 L 25 -150" {...L} />
				</g>
			);
		case 'casa':
			return (
				<g>
					<path d="M -140 0 L -140 -150 L 0 -260 L 140 -150 L 140 0 Z" fill="#FFE7A8" {...L} />
					<path d="M -170 -140 L 0 -280 L 170 -140" fill="none" stroke="#FF8A8A" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
					<path d="M -40 0 L -40 -90 Q 0 -120 40 -90 L 40 0" fill="#C9A27A" {...L} />
					<Coracao s={0.6} />
				</g>
			);
		case 'bolo':
			return (
				<g>
					<rect x={-130} y={-120} width={260} height={120} rx={30} fill="#FFD1E3" {...L} />
					<path d="M -130 -80 Q -100 -50 -70 -80 Q -40 -50 -10 -80 Q 20 -50 50 -80 Q 80 -50 110 -80 Q 125 -60 130 -80" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
					<rect x={-14} y={-210} width={28} height={90} rx={8} fill="#A7D8FF" {...L} strokeWidth={6} />
					<path d={`M 0 -215 Q ${-20 + Math.sin(f * 0.5) * 4} -250 0 -280 Q ${20 + Math.sin(f * 0.5) * 4} -250 0 -215 Z`} fill="#FFB800" {...L} strokeWidth={5} />
					<Texto x={0} y={-30} tam={60} cor="#FF5C8A" borda="#fff">{txt ?? '1'}</Texto>
				</g>
			);
		case 'calendario':
			return (
				<g>
					<rect x={-110} y={-120} width={220} height={220} rx={30} fill="#fff" {...L} />
					<path d="M -110 -60 L 110 -60" {...L} />
					<rect x={-110} y={-120} width={220} height={60} rx={30} fill={cor ?? '#FF8FB1'} {...L} />
					<path d="M -60 -140 L -60 -100 M 60 -140 L 60 -100" {...L} />
					<Texto x={0} y={45} tam={txt && txt.length > 4 ? 52 : 72} cor={cor ?? '#FF5C8A'} borda="#fff">{txt ?? '1'}</Texto>
				</g>
			);
		case 'ninho':
			return (
				<g>
					<ellipse cx={0} cy={-30} rx={260} ry={80} fill="#FFE1EC" {...L} />
					<path d="M -260 -30 Q -250 40 -150 50 L 150 50 Q 250 40 260 -30" fill="#E8B987" {...L} />
					<path d="M -200 10 L -160 40 M -100 20 L -70 48 M 0 22 L 30 48 M 100 20 L 130 46" {...L} strokeWidth={5} />
				</g>
			);
		case 'olho':
			return (
				<g>
					<path d="M -150 0 Q 0 -120 150 0 Q 0 120 -150 0 Z" fill="#fff" {...L} />
					<circle r={60} fill={cor ?? '#5DADE2'} {...L} strokeWidth={6} />
					<circle r={28} fill={LINHA} />
					<circle cx={20} cy={-22} r={12} fill="#fff" />
				</g>
			);
		case 'som':
			return (
				<g>
					{[0, 1, 2].map((i) => {
						const k = ((f / 20 + i / 3) % 1) * 1;
						return <path key={i} d={`M ${30 + i * 32} -${40 + i * 18} Q ${60 + i * 40} 0 ${30 + i * 32} ${40 + i * 18}`} fill="none" stroke={cor ?? '#7FB7FF'} strokeWidth={10} strokeLinecap="round" opacity={1 - k * 0.6} />;
					})}
				</g>
			);
		case 'mao':
			return (
				<g>
					<rect x={0} y={-48} width={420} height={96} fill="#FFDCC4" />
					<path d="M 0 -48 L 420 -48 M 0 48 L 420 48" stroke={LINHA} strokeWidth={9} />
					<path d="M 10 -60 Q -110 -70 -120 0 Q -110 60 10 58 Z" fill="#FFDCC4" {...L} />
				</g>
			);
		case 'cerebro':
			return (
				<g>
					<path d="M -110 30 Q -150 -10 -110 -60 Q -100 -120 -30 -110 Q 10 -150 60 -110 Q 130 -110 120 -40 Q 150 10 100 50 Q 60 90 0 70 Q -60 90 -110 30 Z" fill="#FFB3CF" {...L} />
					<path d="M -60 -60 Q -30 -40 -50 -10 M 20 -80 Q 40 -50 20 -20 M 70 -40 Q 50 0 80 20 M -80 20 Q -40 30 -20 10" {...L} strokeWidth={5} fill="none" />
					<circle cx={-30} cy={20} r={8} fill={LINHA} />
					<circle cx={30} cy={20} r={8} fill={LINHA} />
				</g>
			);
		case 'esponja':
			return (
				<g>
					<rect x={-110} y={-80} width={220} height={160} rx={30} fill="#FFE36E" {...L} />
					{[[-60, -40], [10, -50], [60, 10], [-30, 30], [40, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill="#F2C94C" />)}
					<circle cx={-30} cy={-5} r={7} fill={LINHA} />
					<circle cx={30} cy={-5} r={7} fill={LINHA} />
				</g>
			);
		case 'tigela':
			return (
				<g>
					<path d="M -120 -40 L 120 -40 Q 110 30 0 30 Q -110 30 -120 -40 Z" fill="#FF9EC4" {...L} />
					<path d="M -100 -40 Q -60 -80 -20 -55 Q 20 -85 60 -55 Q 90 -75 100 -40" fill="#D9A066" {...L} strokeWidth={6} />
				</g>
			);
		case 'leite':
			return (
				<g>
					<path d="M -70 0 L -70 -170 L -40 -220 L 40 -220 L 70 -170 L 70 0 Z" fill="#fff" {...L} />
					<path d="M -70 -170 L 70 -170" {...L} />
					<Texto x={0} y={-80} tam={40} cor="#5DADE2" borda="#fff">MILK</Texto>
					<ellipse cx={-30} cy={-130} rx={16} ry={10} fill={LINHA} />
					<ellipse cx={30} cy={-40} rx={14} ry={9} fill={LINHA} />
				</g>
			);
		case 'xis':
			return <path d="M -50 -50 L 50 50 M 50 -50 L -50 50" stroke="#FF5A5A" strokeWidth={22} strokeLinecap="round" />;
		case 'check':
			return <path d="M -50 0 L -15 35 L 55 -40" stroke="#3BB273" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
		case 'interrogacao':
			return <Texto x={0} y={40} tam={130} cor={cor ?? '#FF6F91'} borda="#fff">?</Texto>;
		case 'balao':
			return (
				<g>
					<path d="M -150 -60 Q -150 -110 -100 -110 L 100 -110 Q 150 -110 150 -60 L 150 0 Q 150 50 100 50 L 0 50 L -40 100 L -45 50 L -100 50 Q -150 50 -150 0 Z" fill="#fff" {...L} />
					<Texto x={0} y={-12} tam={txt && txt.length > 7 ? 50 : 66} cor={cor ?? '#FF6F91'} borda="#fff">{txt ?? 'mew!'}</Texto>
				</g>
			);
		case 'pegadas':
			return (
				<g>
					{[0, 1, 2, 3].map((i) => {
						const vis = (f / 12) % 6 > i;
						return vis ? (
							<g key={i} transform={`translate(${i * 110} ${i % 2 ? -40 : 0})`}>
								<ellipse cx={0} cy={0} rx={26} ry={22} fill={cor ?? '#C9A27A'} />
								{[-22, 0, 22].map((dx) => <circle key={dx} cx={dx} cy={-34} r={10} fill={cor ?? '#C9A27A'} />)}
							</g>
						) : null;
					})}
				</g>
			);
		case 'cobertor':
			return <path d="M -200 0 Q -220 -80 -150 -100 Q 0 -130 150 -100 Q 220 -80 200 0 Z" fill="#B9E4C9" {...L} />;
		case 'cabo':
			return (
				<g>
					<path d="M -160 0 Q -60 -80 0 -20 Q 60 40 140 -40" fill="none" stroke="#6B6B7B" strokeWidth={18} strokeLinecap="round" />
					<rect x={130} y={-70} width={50} height={40} rx={8} fill="#fff" {...L} transform="rotate(-30 155 -50)" />
				</g>
			);
		case 'nariz':
			return (
				<g>
					<path d="M -60 -20 Q 0 -40 60 -20 Q 30 40 0 40 Q -30 40 -60 -20 Z" fill={ROSA} {...L} />
					{[0, 1, 2].map((i) => <path key={i} d={`M ${-80 - i * 30} ${-30 - ((f + i * 15) % 45)} q 15 -10 30 0`} fill="none" stroke="#B58CFF" strokeWidth={7} strokeLinecap="round" />)}
				</g>
			);
		case 'gotas':
			return (
				<g>
					{[0, 1, 2].map((i) => <path key={i} transform={`translate(${i * 50 - 50} ${((f * 2 + i * 30) % 80) - 40})`} d="M 0 -20 Q 18 6 0 18 Q -18 6 0 -20 Z" fill="#9AD7FF" {...L} strokeWidth={4} />)}
				</g>
			);
		case 'relogio':
			return (
				<g>
					<circle r={95} fill="#fff" {...L} />
					<circle cx={-70} cy={-75} r={26} fill="#FFB3CF" {...L} strokeWidth={6} />
					<circle cx={70} cy={-75} r={26} fill="#FFB3CF" {...L} strokeWidth={6} />
					<Texto x={0} y={22} tam={txt && txt.length > 3 ? 50 : 64} cor="#FF5C8A" borda="#fff">{txt ?? '20h'}</Texto>
				</g>
			);
		case 'termometro':
			return (
				<g>
					<path d="M -22 -40 L -22 -230 Q 0 -260 22 -230 L 22 -40" fill="#fff" {...L} />
					<rect x={-10} y={-200} width={20} height={160} fill="#FF7A7A" />
					<circle cy={-10} r={40} fill="#FF7A7A" {...L} />
				</g>
			);
	}
	return null;
};
