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
	| 'balao' | 'pegadas' | 'cobertor' | 'cabo' | 'nariz' | 'gotas' | 'relogio' | 'termometro'
	| 'chocolate' | 'uva' | 'cebola' | 'alho' | 'cafe' | 'taca' | 'massa' | 'chiclete' | 'queijo' | 'iogurte' | 'atum' | 'peixe' | 'frango' | 'ovo'
	| 'osso' | 'bacon' | 'abobora' | 'melao' | 'mirtilo' | 'melancia' | 'banana' | 'cenoura' | 'pepino' | 'limao' | 'tomate' | 'arroz' | 'pao'
	| 'batatinha' | 'pipoca' | 'racaoCao' | 'grama' | 'fonte' | 'telefone' | 'lixeira' | 'sal' | 'perigo' | 'quebraCabeca' | 'coracaoPartido'
	| 'arranhador' | 'arvore' | 'prateleira' | 'janela' | 'varinha' | 'caixa' | 'laser' | 'escova' | 'peitoral' | 'tv' | 'musica' | 'cama' | 'papelao' | 'rolo';


/** Carinha kawaii para comidas. */
const Rosto: React.FC<{y?: number; s?: number; triste?: boolean}> = ({y = 0, s = 1, triste}) => (
	<g transform={`translate(0 ${y}) scale(${s})`}>
		<circle cx={-18} cy={0} r={6} fill={LINHA} />
		<circle cx={18} cy={0} r={6} fill={LINHA} />
		<path d={triste ? 'M -10 20 Q 0 10 10 20' : 'M -10 12 Q 0 22 10 12'} stroke={LINHA} strokeWidth={5} strokeLinecap="round" fill="none" />
		<ellipse cx={-30} cy={12} rx={8} ry={5} fill="#FF8FA3" opacity={0.7} />
		<ellipse cx={30} cy={12} rx={8} ry={5} fill="#FF8FA3" opacity={0.7} />
	</g>
);

export const Comida: React.FC<{tipo: IconeTipo; f: number; txt?: string}> = ({tipo, f, txt}) => {
	switch (tipo) {
		case 'chocolate':
			return (
				<g>
					<rect x={-90} y={-120} width={180} height={240} rx={18} fill="#7A4A2E" {...L} />
					{[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={-75 + c * 80} y={-105 + r * 75} width={70} height={65} rx={10} fill="#8E5A3A" stroke="#5E361F" strokeWidth={4} />))}
					<path d="M -90 40 L 90 10 L 90 120 L -90 120 Z" fill="#E94F64" {...L} />
					<Rosto y={70} s={0.9} triste />
				</g>
			);
		case 'uva':
			return (
				<g>
					<path d="M 0 -120 Q 10 -150 40 -150" stroke="#6B8E23" strokeWidth={10} fill="none" strokeLinecap="round" />
					{[[-40, -80], [0, -85], [40, -80], [-20, -40], [20, -40], [0, 0], [-40, -5], [40, -5], [0, 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={28} fill="#9B6BD6" {...L} strokeWidth={6} />)}
					<Rosto y={-45} s={0.8} triste />
				</g>
			);
		case 'cebola':
			return (
				<g>
					<path d="M 0 -130 Q 20 -110 15 -90 Q 90 -60 90 10 Q 85 90 0 95 Q -85 90 -90 10 Q -90 -60 -15 -90 Q -20 -110 0 -130 Z" fill="#E8C6F0" {...L} />
					<path d="M -40 -60 Q -60 10 -30 80 M 40 -60 Q 60 10 30 80" stroke="#C9A2D9" strokeWidth={5} fill="none" />
					<Rosto y={10} triste />
				</g>
			);
		case 'alho':
			return (
				<g>
					<path d="M 0 -120 Q 10 -100 5 -85 Q 85 -50 80 20 Q 70 90 0 90 Q -70 90 -80 20 Q -85 -50 -5 -85 Q -10 -100 0 -120 Z" fill="#FFFBEF" {...L} />
					<path d="M 0 -80 Q -25 0 0 88 M -45 -55 Q -60 20 -35 80 M 45 -55 Q 60 20 35 80" stroke="#E5DCC5" strokeWidth={5} fill="none" />
					<Rosto y={20} triste />
				</g>
			);
		case 'cafe':
			return (
				<g>
					{[0, 1, 2].map((i) => <path key={i} d={`M ${-30 + i * 30} -100 q 14 -20 0 -40 q -14 -20 0 -40`} stroke="#C9B8A8" strokeWidth={6} fill="none" opacity={0.6 + 0.4 * Math.sin(f * 0.1 + i)} />)}
					<path d="M -80 -80 L 80 -80 Q 75 40 0 40 Q -75 40 -80 -80 Z" fill="#fff" {...L} />
					<path d="M 76 -55 Q 125 -55 115 -20 Q 105 5 66 -10" fill="none" {...L} />
					<ellipse cx={0} cy={-80} rx={80} ry={14} fill="#7A4A2E" {...L} />
					<Rosto y={-20} triste />
				</g>
			);
		case 'taca':
			return (
				<g>
					<path d="M -60 -130 L 60 -130 Q 60 -30 0 -20 Q -60 -30 -60 -130 Z" fill="#fff" {...L} />
					<path d="M -55 -90 L 55 -90 Q 50 -30 0 -25 Q -50 -30 -55 -90 Z" fill="#C0396B" />
					<path d="M 0 -20 L 0 60 M -45 60 L 45 60" {...L} />
				</g>
			);
		case 'massa':
			return (
				<g>
					<path d="M -110 30 Q -120 -40 -60 -60 Q -30 -110 20 -90 Q 90 -100 110 -30 Q 130 30 80 40 Z" fill="#F6E3BF" {...L} />
					{[0, 1, 2].map((i) => <circle key={i} cx={-40 + i * 40} cy={-60 - ((f * 0.8 + i * 15) % 40)} r={8 + i * 2} fill="#fff" {...L} strokeWidth={4} />)}
					<Rosto y={-10} triste />
				</g>
			);
		case 'chiclete':
			return (
				<g>
					<rect x={-110} y={-50} width={220} height={100} rx={20} fill="#9FE2D0" {...L} />
					<rect x={-40} y={-50} width={80} height={100} fill="#fff" />
					<rect x={-110} y={-50} width={220} height={100} rx={20} fill="none" {...L} />
					<Texto x={0} y={14} tam={30} cor="#3BB273" borda="#fff">GUM</Texto>
				</g>
			);
		case 'queijo':
			return (
				<g>
					<path d="M -110 60 L -110 -10 L 110 -80 L 110 60 Z" fill="#FFD95C" {...L} />
					<path d="M -110 -10 L 110 -80 L 60 -100 Z" fill="#FFE68A" {...L} />
					{[[-60, 25], [20, 0], [70, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill="#F2C230" />)}
					<Rosto y={20} s={0.8} />
				</g>
			);
		case 'iogurte':
			return (
				<g>
					<path d="M -70 -80 L 70 -80 L 55 60 L -55 60 Z" fill="#fff" {...L} />
					<rect x={-80} y={-100} width={160} height={28} rx={8} fill="#A7D8FF" {...L} />
					<Rosto y={-10} />
				</g>
			);
		case 'atum':
			return (
				<g>
					<ellipse cx={0} cy={30} rx={110} ry={30} fill="#C9CED6" {...L} />
					<rect x={-110} y={-50} width={220} height={80} fill="#C9CED6" />
					<path d="M -110 -50 L -110 30 M 110 -50 L 110 30" {...L} />
					<rect x={-110} y={-30} width={220} height={45} fill="#5DADE2" />
					<Texto x={0} y={2} tam={34} cor="#fff" borda="#2E86C1">TUNA</Texto>
					<ellipse cx={0} cy={-50} rx={110} ry={30} fill="#E5E8EC" {...L} />
				</g>
			);
		case 'peixe':
			return (
				<g>
					<path d="M 70 0 L 130 -50 L 130 50 Z" fill="#FFA07A" {...L} />
					<ellipse cx={-10} cy={0} rx={100} ry={60} fill="#FFB38A" {...L} />
					<circle cx={-60} cy={-10} r={9} fill={LINHA} />
					<path d="M -20 -40 Q 0 0 -20 40" stroke="#F28C5C" strokeWidth={6} fill="none" />
					<path d="M -85 20 Q -75 28 -65 20" stroke={LINHA} strokeWidth={5} fill="none" strokeLinecap="round" />
				</g>
			);
		case 'frango':
			return (
				<g transform="rotate(-25)">
					<path d="M 40 -10 L 120 -10" stroke="#fff" strokeWidth={30} strokeLinecap="round" />
					<path d="M 40 -10 L 120 -10" stroke={LINHA} strokeWidth={30} strokeLinecap="round" strokeOpacity={0} />
					<circle cx={130} cy={-25} r={18} fill="#fff" {...L} strokeWidth={6} />
					<circle cx={130} cy={5} r={18} fill="#fff" {...L} strokeWidth={6} />
					<rect x={40} y={-24} width={90} height={28} fill="#fff" {...L} strokeWidth={6} />
					<path d="M -110 -10 Q -110 -90 -20 -80 Q 60 -70 50 -10 Q 60 50 -20 60 Q -110 70 -110 -10 Z" fill="#E8A35C" {...L} />
					<Rosto y={-10} />
				</g>
			);
		case 'ovo':
			return (
				<g>
					<path d="M -120 0 Q -130 -70 -60 -80 Q 0 -120 60 -80 Q 130 -70 120 0 Q 120 70 40 70 Q 0 90 -40 70 Q -120 70 -120 0 Z" fill="#fff" {...L} />
					<circle cx={0} cy={-5} r={45} fill="#FFC93C" {...L} strokeWidth={6} />
					<Rosto y={-10} s={0.7} />
				</g>
			);
		case 'osso':
			return (
				<g>
					<path d="M -90 -20 L 90 -20 L 90 20 L -90 20 Z" fill="#FFF8E7" />
					{[-1, 1].map((d) => [-1, 1].map((e) => <circle key={`${d}${e}`} cx={d * 100} cy={e * 24} r={28} fill="#FFF8E7" {...L} strokeWidth={6} />))}
					<rect x={-100} y={-22} width={200} height={44} fill="#FFF8E7" />
					<path d="M -90 -22 L 90 -22 M -90 22 L 90 22" {...L} strokeWidth={6} />
				</g>
			);
		case 'bacon':
			return (
				<g>
					<path d="M -130 -30 Q -90 -60 -50 -30 Q -10 0 30 -30 Q 70 -60 110 -30 L 130 20 Q 90 -10 50 20 Q 10 50 -30 20 Q -70 -10 -110 20 Z" fill="#E8826B" {...L} />
					<path d="M -110 -10 Q -70 -35 -35 -5 Q 5 25 40 -5 Q 80 -35 115 -5" stroke="#FFE1D6" strokeWidth={10} fill="none" strokeLinecap="round" />
				</g>
			);
		case 'abobora':
			return (
				<g>
					<path d="M 0 -95 Q 10 -130 35 -130" stroke="#6B8E23" strokeWidth={14} fill="none" strokeLinecap="round" />
					<ellipse cx={-55} cy={0} rx={65} ry={90} fill="#FF9F43" {...L} />
					<ellipse cx={55} cy={0} rx={65} ry={90} fill="#FF9F43" {...L} />
					<ellipse cx={0} cy={0} rx={60} ry={95} fill="#FFAE5E" {...L} />
					<Rosto y={0} />
				</g>
			);
		case 'melao':
			return (
				<g>
					<path d="M -130 0 A 130 130 0 0 0 130 0 Z" fill="#9BD67A" {...L} />
					<path d="M -110 0 A 110 110 0 0 0 110 0 Z" fill="#FFB778" />
					<path d="M -60 10 Q 0 40 60 10" stroke="#F28C5C" strokeWidth={6} fill="none" strokeDasharray="4 18" strokeLinecap="round" />
					<Rosto y={45} s={0.9} />
				</g>
			);
		case 'mirtilo':
			return (
				<g>
					{[[-50, 10], [40, 20], [-5, -45]].map(([x, y], i) => (
						<g key={i} transform={`translate(${x} ${y})`}>
							<circle r={48} fill="#5B6FD6" {...L} strokeWidth={6} />
							<path d="M -12 -40 L 0 -30 L 12 -40" stroke={LINHA} strokeWidth={5} fill="none" />
							{i === 2 && <Rosto y={5} s={0.7} />}
						</g>
					))}
				</g>
			);
		case 'melancia':
			return (
				<g>
					<path d="M -130 -40 L 130 -40 Q 0 160 -130 -40 Z" fill="#3BB273" {...L} />
					<path d="M -105 -40 L 105 -40 Q 0 120 -105 -40 Z" fill="#FF6B81" />
					<path d="M -130 -40 L 130 -40" {...L} />
					<Rosto y={0} s={0.9} />
				</g>
			);
		case 'banana':
			return (
				<g>
					<path d="M -120 -60 Q -100 80 110 40 Q 130 30 120 10 Q -40 40 -90 -70 Z" fill="#FFE45C" {...L} />
					<path d="M -120 -60 L -100 -85" {...L} strokeWidth={12} />
					<Rosto y={25} s={0.7} />
				</g>
			);
		case 'cenoura':
			return (
				<g transform="rotate(30)">
					<path d="M -40 -80 L 40 -80 L 0 110 Z" fill="#FF9F43" {...L} />
					<path d="M 0 -80 Q -30 -140 -50 -130 M 0 -80 Q 0 -150 10 -150 M 0 -80 Q 30 -140 50 -125" stroke="#6BBF59" strokeWidth={12} fill="none" strokeLinecap="round" />
					<Rosto y={-30} s={0.7} />
				</g>
			);
		case 'pepino':
			return (
				<g>
					<circle r={90} fill="#6BBF59" {...L} />
					<circle r={72} fill="#D9F2C2" />
					{Array.from({length: 8}, (_, i) => <ellipse key={i} cx={Math.cos(i * 0.785) * 40} cy={Math.sin(i * 0.785) * 40} rx={7} ry={11} fill="#B8E096" />)}
					<Rosto y={0} s={0.8} />
				</g>
			);
		case 'limao':
			return (
				<g>
					<ellipse rx={110} ry={80} fill="#FFE45C" {...L} />
					<path d="M -110 0 L -130 -10 M 110 0 L 130 10" {...L} />
					<Rosto y={0} triste />
				</g>
			);
		case 'tomate':
			return (
				<g>
					<circle cy={10} r={90} fill="#FF6B6B" {...L} />
					<path d="M -40 -75 L 0 -60 L 40 -75 L 20 -55 L 50 -40 L 0 -50 L -50 -40 L -20 -55 Z" fill="#6BBF59" {...L} strokeWidth={6} />
					<Rosto y={20} triste />
				</g>
			);
		case 'arroz':
			return (
				<g>
					<path d="M -120 -20 Q -110 -100 0 -100 Q 110 -100 120 -20 Z" fill="#fff" {...L} />
					<path d="M -130 -20 L 130 -20 Q 120 70 0 70 Q -120 70 -130 -20 Z" fill="#A7D8FF" {...L} />
					<Rosto y={20} />
				</g>
			);
		case 'pao':
			return (
				<g>
					<path d="M -110 60 L -110 -40 Q -130 -110 -60 -110 L 60 -110 Q 130 -110 110 -40 L 110 60 Z" fill="#F2C28E" {...L} />
					<path d="M -90 50 L -90 -40 Q -105 -90 -50 -90 L 50 -90 Q 105 -90 90 -40 L 90 50 Z" fill="#FFF1DC" />
					<Rosto y={-10} />
				</g>
			);
		case 'batatinha':
			return (
				<g>
					<path d="M -80 -110 L 80 -110 L 95 90 L -95 90 Z" fill="#FF6B6B" {...L} />
					{[[-40, -120], [0, -135], [40, -118]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={34} ry={22} fill="#FFD95C" {...L} strokeWidth={5} />)}
					<Texto x={0} y={10} tam={38} cor="#fff" borda="#C0392B">SALTY</Texto>
				</g>
			);
		case 'pipoca':
			return (
				<g>
					{[[-50, -100], [0, -120], [50, -100], [-25, -70], [25, -70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={34} fill="#FFFBEF" {...L} strokeWidth={6} />)}
					<path d="M -80 -70 L 80 -70 L 60 90 L -60 90 Z" fill="#fff" {...L} />
					<path d="M -45 -70 L -35 90 M 0 -70 L 0 90 M 45 -70 L 35 90" stroke="#FF6B6B" strokeWidth={16} />
					<path d="M -80 -70 L 80 -70 L 60 90 L -60 90 Z" fill="none" {...L} />
				</g>
			);
		case 'racaoCao':
			return (
				<g>
					<path d="M -130 -40 L 130 -40 Q 120 40 0 40 Q -120 40 -130 -40 Z" fill="#7FB7FF" {...L} />
					<Texto x={0} y={10} tam={40} cor="#fff" borda="#2E86C1">DOG</Texto>
					<path d="M -110 -40 Q -60 -80 -10 -50 Q 40 -85 90 -50 Q 110 -60 110 -40" fill="#C98B5A" {...L} strokeWidth={6} />
				</g>
			);
		case 'grama':
			return (
				<g>
					{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-80 + i * 20} -40 Q ${-90 + i * 22 + Math.sin(f * 0.08 + i) * 8} -130 ${-75 + i * 20} -${150 + (i % 3) * 20}`} stroke="#6BBF59" strokeWidth={10} fill="none" strokeLinecap="round" />)}
					<path d="M -100 -40 L 100 -40 L 80 60 L -80 60 Z" fill="#FFB3CF" {...L} />
				</g>
			);
		case 'fonte':
			return (
				<g>
					<ellipse cx={0} cy={20} rx={130} ry={40} fill="#A7D8FF" {...L} />
					<path d="M -130 20 L -130 60 Q 0 110 130 60 L 130 20" fill="#A7D8FF" {...L} />
					<path d={`M 0 10 Q 0 -90 ${40 + Math.sin(f * 0.3) * 5} -60 Q 70 -30 60 10`} stroke="#5DADE2" strokeWidth={14} fill="none" strokeLinecap="round" />
				</g>
			);
		case 'telefone':
			return (
				<g transform={`rotate(${Math.sin(f * 0.8) * 6})`}>
					<rect x={-70} y={-130} width={140} height={260} rx={26} fill="#fff" {...L} />
					<rect x={-55} y={-105} width={110} height={190} rx={10} fill="#A7D8FF" />
					<Texto x={0} y={10} tam={34} cor="#FF5A5A" borda="#fff">VET</Texto>
					<circle cx={0} cy={108} r={10} fill={LINHA} />
				</g>
			);
		case 'lixeira':
			return (
				<g>
					<path d="M -90 -80 L 90 -80 L 70 100 L -70 100 Z" fill="#B8C2CC" {...L} />
					<rect x={-110} y={-110} width={220} height={34} rx={12} fill="#9AA6B2" {...L} />
					<path d="M -40 -50 L -30 80 M 0 -50 L 0 80 M 40 -50 L 30 80" {...L} strokeWidth={5} />
				</g>
			);
		case 'sal':
			return (
				<g>
					<path d="M -55 -60 L 55 -60 L 70 90 L -70 90 Z" fill="#fff" {...L} />
					<path d="M -55 -60 Q -55 -110 0 -110 Q 55 -110 55 -60 Z" fill="#C9CED6" {...L} />
					<Texto x={0} y={40} tam={50} cor="#5A3825" borda="#fff">S</Texto>
				</g>
			);
		case 'perigo':
			return (
				<g>
					<path d="M 0 -110 L 110 80 L -110 80 Z" fill="#FFD23F" {...L} strokeWidth={10} />
					<Texto x={0} y={60} tam={130} cor={LINHA} borda="#FFD23F">!</Texto>
				</g>
			);
		case 'quebraCabeca':
			return (
				<g>
					<rect x={-130} y={-60} width={260} height={100} rx={30} fill="#B9E4C9" {...L} />
					{[-80, -27, 27, 80].map((x, i) => <circle key={i} cx={x} cy={-10} r={20} fill="#fff" {...L} strokeWidth={5} />)}
				</g>
			);
		case 'coracaoPartido':
			return (
				<g>
					<path d="M0 30 C -60 -10 -40 -60 0 -30 L -10 -5 L 10 5 Z" fill="#FF5C8A" {...L} strokeWidth={6} transform="translate(-6 0) scale(1.4)" />
					<path d="M0 30 C 60 -10 40 -60 0 -30 L -10 -5 L 10 5 Z" fill="#FF5C8A" {...L} strokeWidth={6} transform="translate(6 0) scale(1.4)" />
				</g>
			);
	}
	return null;
};

export const Casa: React.FC<{tipo: IconeTipo; f: number; txt?: string}> = ({tipo, f}) => {
	switch (tipo) {
		case 'arranhador':
			return (
				<g>
					<rect x={-150} y={-20} width={300} height={40} rx={14} fill="#C9A27A" {...L} />
					<rect x={-40} y={-380} width={80} height={360} rx={10} fill="#F2D2A8" {...L} />
					{Array.from({length: 9}, (_, i) => <path key={i} d={`M -40 ${-360 + i * 38} L 40 ${-348 + i * 38}`} stroke="#C9A27A" strokeWidth={5} />)}
					<rect x={-100} y={-420} width={200} height={44} rx={16} fill="#FFB3CF" {...L} />
				</g>
			);
		case 'arvore':
			return (
				<g>
					<rect x={-170} y={-20} width={340} height={40} rx={14} fill="#C9A27A" {...L} />
					<rect x={-110} y={-330} width={50} height={310} fill="#F2D2A8" {...L} />
					<rect x={60} y={-520} width={50} height={500} fill="#F2D2A8" {...L} />
					<rect x={-180} y={-370} width={190} height={46} rx={18} fill="#A7D8FF" {...L} />
					<rect x={-10} y={-560} width={190} height={46} rx={18} fill="#FFB3CF" {...L} />
					<rect x={-150} y={-220} width={130} height={110} rx={20} fill="#FFE45C" {...L} />
					<circle cx={-85} cy={-165} r={30} fill="#C9A27A" />
				</g>
			);
		case 'prateleira':
			return (
				<g>
					{[0, 1, 2].map((i) => (
						<g key={i} transform={`translate(${i * 120 - 120} ${-i * 120})`}>
							<rect x={-80} y={-18} width={160} height={36} rx={12} fill="#F2D2A8" {...L} />
							<path d="M -50 18 L -50 60 L -20 18" {...L} fill="none" />
						</g>
					))}
				</g>
			);
		case 'janela':
			return (
				<g>
					<rect x={-160} y={-180} width={320} height={300} rx={20} fill="#C9EBFF" {...L} />
					<path d="M 0 -180 L 0 120 M -160 -30 L 160 -30" {...L} />
					<g transform={`translate(${70 + Math.sin(f * 0.1) * 10} -100)`}>
						<ellipse rx={34} ry={26} fill="#FF9EC4" {...L} strokeWidth={6} />
						<circle cx={22} cy={-10} r={6} fill={LINHA} />
						<path d="M 34 -2 L 50 2 L 34 8 Z" fill="#FFD23F" stroke={LINHA} strokeWidth={4} />
					</g>
					<rect x={-190} y={120} width={380} height={40} rx={14} fill="#F2D2A8" {...L} />
				</g>
			);
		case 'varinha': {
			const a = Math.sin(f * 0.18) * 18;
			return (
				<g transform={`rotate(${a})`}>
					<path d="M -150 120 L 60 -120" stroke="#C9A27A" strokeWidth={14} strokeLinecap="round" />
					<path d={`M 60 -120 Q 110 ${-150 + a} 130 ${-90 + a * 2}`} stroke={LINHA} strokeWidth={4} fill="none" />
					{[0, 1, 2].map((i) => <ellipse key={i} cx={130 + i * 6} cy={-80 + a * 2 + i * 14} rx={14} ry={40} transform={`rotate(${-20 + i * 20} ${130 + i * 6} ${-80 + a * 2 + i * 14})`} fill={['#FF9EC4', '#A7D8FF', '#FFE45C'][i]} {...L} strokeWidth={5} />)}
				</g>
			);
		}
		case 'caixa':
		case 'papelao':
			return (
				<g>
					<path d="M -150 -140 L 150 -140 L 150 40 L -150 40 Z" fill="#E8C89A" {...L} />
					<path d="M -150 -140 L -200 -200 M 150 -140 L 200 -200" {...L} />
					<path d="M -40 -50 L 40 -50" {...L} strokeWidth={5} />
				</g>
			);
		case 'laser': {
			const x = Math.sin(f * 0.2) * 120;
			const y = Math.cos(f * 0.13) * 50;
			return (
				<g>
					<rect x={-190} y={60} width={110} height={36} rx={14} fill="#9AA6B2" {...L} />
					<path d={`M -80 78 L ${x} ${y}`} stroke="#FF3B3B" strokeWidth={4} opacity={0.5} />
					<circle cx={x} cy={y} r={14} fill="#FF3B3B" />
					<circle cx={x} cy={y} r={26} fill="#FF3B3B" opacity={0.25} />
				</g>
			);
		}
		case 'escova':
			return (
				<g transform="rotate(-20)">
					<rect x={-40} y={-20} width={200} height={40} rx={18} fill="#FF9EC4" {...L} />
					<rect x={-170} y={-60} width={140} height={120} rx={30} fill="#FFE1EC" {...L} />
					{Array.from({length: 5}, (_, i) => <path key={i} d={`M ${-150 + i * 25} -60 L ${-150 + i * 25} -90`} {...L} strokeWidth={5} />)}
				</g>
			);
		case 'peitoral':
			return (
				<g>
					<path d="M -100 -60 Q 0 -120 100 -60 L 80 60 Q 0 100 -80 60 Z" fill="#7FB7FF" {...L} />
					<circle cx={0} cy={-20} r={16} fill="#FFD23F" {...L} strokeWidth={5} />
					<path d={`M 0 -36 Q 80 ${-160 + Math.sin(f * 0.1) * 10} 200 -150`} stroke="#FF8A8A" strokeWidth={10} fill="none" strokeLinecap="round" />
				</g>
			);
		case 'tv':
			return (
				<g>
					<rect x={-180} y={-130} width={360} height={240} rx={26} fill="#5B5867" {...L} />
					<rect x={-155} y={-108} width={310} height={196} rx={14} fill="#C9EBFF" />
					<g transform={`translate(${Math.sin(f * 0.12) * 80} ${Math.cos(f * 0.2) * 30 - 10})`}>
						<path d="M 30 0 L 60 -20 L 60 20 Z" fill="#FFB38A" stroke={LINHA} strokeWidth={4} />
						<ellipse rx={36} ry={22} fill="#FFB38A" stroke={LINHA} strokeWidth={5} />
						<circle cx={-16} cy={-4} r={4} fill={LINHA} />
					</g>
					<path d="M -60 110 L -90 160 M 60 110 L 90 160" {...L} />
				</g>
			);
		case 'musica':
			return (
				<g>
					{[0, 1].map((i) => (
						<g key={i} transform={`translate(${i * 110 - 50} ${Math.sin(f * 0.1 + i) * 15 - i * 30})`}>
							<path d="M 20 -90 L 20 20" {...L} />
							<path d="M 20 -90 Q 60 -80 60 -50" {...L} fill="none" />
							<ellipse cx={0} cy={24} rx={26} ry={20} fill="#B58CFF" {...L} strokeWidth={6} />
						</g>
					))}
				</g>
			);
		case 'cama':
			return (
				<g>
					<ellipse cx={0} cy={0} rx={200} ry={70} fill="#FFB3CF" {...L} />
					<ellipse cx={0} cy={-10} rx={150} ry={40} fill="#FFE1EC" />
				</g>
			);
		case 'rolo':
			return (
				<g>
					<rect x={-50} y={-110} width={100} height={220} rx={20} fill="#F2D2A8" {...L} />
					{[[-10, -60], [15, -10], [-15, 40], [10, 80]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill="#C9A27A" />)}
				</g>
			);
	}
	return null;
};

export const Icone: React.FC<{tipo: IconeTipo; f: number; txt?: string; cor?: string}> = ({tipo, f, txt, cor}) => {
	const comida = Comida({tipo, f, txt}) ?? Casa({tipo, f, txt});
	if (comida) return comida;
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
