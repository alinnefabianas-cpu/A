import React from 'react';
import {interpolate} from 'remotion';
import {siUber} from 'simple-icons';
import {Bike, Car, Clock, House, Briefcase, Motorbike, Package, Search, ShieldCheck, Plane} from 'lucide-react';

export const AZUL = '#276EF1';
export const W = 460;
export const H = 960;
const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const LogoUber: React.FC<{largura: number; cor: string}> = ({largura, cor}) => (
	<svg viewBox="0 7.9 24 8.2" width={largura} height={(largura * 8.2) / 24} style={{display: 'block'}}>
		<path d={siUber.path} fill={cor} />
	</svg>
);

/** Aparelho em 3D: camadas empilhadas em Z dão a espessura da moldura. */
export const Celular: React.FC<{
	rx?: number; ry?: number; rz?: number; escala?: number; brilho?: number; sombra?: string; children: React.ReactNode;
}> = ({rx = 0, ry = 0, rz = 0, escala = 1, brilho = 0, sombra = 'rgba(0,0,0,.45)', children}) => (
	<div style={{width: W, height: H, transformStyle: 'preserve-3d', transform: `scale(${escala}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`, position: 'relative'}}>
		<div style={{position: 'absolute', inset: 30, borderRadius: 70, transform: 'translateZ(-70px) translateY(50px)', boxShadow: `0 0 90px 50px ${sombra}`, background: sombra}} />
		{Array.from({length: 13}, (_, i) => (
			<div key={i} style={{position: 'absolute', inset: -11, borderRadius: 79, transform: `translateZ(${-i * 2.6}px)`, background: i === 0 || i === 12 ? '#8d9096' : i % 4 === 2 ? '#3a3c41' : '#5b5e64'}} />
		))}
		<div style={{position: 'absolute', inset: -9, borderRadius: 77, transform: 'translateZ(-33px) rotateY(180deg)', backfaceVisibility: 'hidden', background: 'linear-gradient(130deg,#3b3e45,#17181b 60%)'}}>
			<div style={{position: 'absolute', left: 26, top: 26, width: 190, height: 200, borderRadius: 52, background: '#24262b', boxShadow: '0 6px 18px rgba(0,0,0,.5)'}}>
				{[[18, 20], [18, 106], [104, 63]].map(([x, y]) => <div key={y} style={{position: 'absolute', left: x, top: y, width: 70, height: 70, borderRadius: 35, background: 'radial-gradient(circle at 40% 35%,#3f5f9e,#0a0b0e 45%)', border: '5px solid #51545b'}} />)}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 440, display: 'grid', placeItems: 'center'}}><LogoUber largura={170} cor="#8d9096" /></div>
		</div>
		<div style={{position: 'absolute', inset: -8, borderRadius: 76, background: '#050505', transform: 'translateZ(1px)'}} />
		<div style={{position: 'absolute', inset: 4, borderRadius: 64, overflow: 'hidden', background: '#000', transform: 'translateZ(2px)', backfaceVisibility: 'hidden'}}>
			{children}
			<div style={{position: 'absolute', top: 16, left: '50%', width: 124, height: 34, marginLeft: -62, borderRadius: 20, background: '#000'}} />
			<div style={{position: 'absolute', inset: -200, background: 'linear-gradient(115deg, transparent 42%, rgba(255,255,255,.17) 48%, rgba(255,255,255,.05) 56%, transparent 58%)', transform: `translateX(${brilho * 700}px)`}} />
		</div>
	</div>
);

const Tela: React.FC<{escuro?: boolean; hora?: string; barra?: boolean; children: React.ReactNode}> = ({escuro, hora = '9:41', barra, children}) => (
	<div style={{position: 'absolute', inset: 0, background: escuro ? '#000' : '#fff', color: escuro ? '#fff' : '#000'}}>
		{children}
		{barra && <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 62, background: escuro ? '#000' : '#fff'}} />}
		<div style={{position: 'absolute', top: 19, left: 42, fontSize: 21, fontWeight: 700}}>{hora}</div>
		<div style={{position: 'absolute', top: 24, right: 38, width: 36, height: 17, borderRadius: 5, border: '2px solid currentColor', padding: 2}}>
			<div style={{width: '75%', height: '100%', borderRadius: 2, background: 'currentColor'}} />
		</div>
	</div>
);

export const TelaInicio: React.FC<{toque: number}> = ({toque}) => {
	const cores = ['#f5c04a', '#5fb8f5', '#f27a6b', '#7bd08c', '#b79af0', '#f2f2f4'];
	return (
		<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#9cc0ff 0%,#3d73e8 45%,#0b1c4d 100%)'}}>
			<div style={{position: 'absolute', top: 100, left: 34, right: 34, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', rowGap: 34, justifyItems: 'center'}}>
				{Array.from({length: 24}, (_, i) =>
					i === 13 ? (
						<div key={i} style={{width: 78, height: 78, borderRadius: 20, background: '#000', display: 'grid', placeItems: 'center', transform: `scale(${1 - 0.16 * toque})`, boxShadow: '0 6px 18px rgba(0,0,0,.4)'}}>
							<LogoUber largura={58} cor="#fff" />
						</div>
					) : (
						<div key={i} style={{width: 78, height: 78, borderRadius: 20, background: cores[(i * 5 + (i >> 2)) % 6], opacity: 0.5}} />
					)
				)}
			</div>
		</div>
	);
};

export const TelaSplash: React.FC = () => (
	<div style={{position: 'absolute', inset: 0, background: '#000', display: 'grid', placeItems: 'center'}}>
		<LogoUber largura={210} cor="#fff" />
	</div>
);

const servicos = [
	{Icone: Car, nome: 'Carro'},
	{Icone: Motorbike, nome: 'Moto'},
	{Icone: Bike, nome: 'Bike'},
	{Icone: Package, nome: 'Entrega'},
];

/** Tela inicial do app. `digitado` preenche a busca; `ativo` destaca um serviço. */
export const TelaApp: React.FC<{escuro?: boolean; digitado?: string; ativo?: number; rolar?: number; cursor?: boolean}> = ({escuro, digitado = '', ativo = -1, rolar = 0, cursor}) => {
	const cinza = escuro ? '#1f1f1f' : '#f1f1f1';
	const leve = escuro ? '#a5a5a5' : '#6b6b6b';
	return (
		<Tela escuro={escuro} barra>
			<div style={{position: 'absolute', inset: '78px 26px 0', transform: `translateY(${-rolar}px)`}}>
				<LogoUber largura={104} cor={escuro ? '#fff' : '#000'} />
				<div style={{marginTop: 26, height: 74, borderRadius: 40, background: cinza, display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', fontSize: 25, fontWeight: 700}}>
					<Search size={27} strokeWidth={3} />
					<span style={{whiteSpace: 'nowrap'}}>
						{digitado || 'Para onde?'}
						{cursor && <span style={{color: AZUL, fontWeight: 400}}>|</span>}
					</span>
				</div>
				{[
					{Icone: House, a: 'Casa', b: 'Rua das Flores, 120'},
					{Icone: Briefcase, a: 'Trabalho', b: 'Av. Central, 900'},
					{Icone: Plane, a: 'Aeroporto', b: 'Terminal 1'},
				].map(({Icone, a, b}) => (
					<div key={a} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 20}}>
						<div style={{width: 52, height: 52, borderRadius: 26, background: cinza, display: 'grid', placeItems: 'center'}}><Icone size={25} /></div>
						<div><div style={{fontSize: 22, fontWeight: 700}}>{a}</div><div style={{fontSize: 17, color: leve}}>{b}</div></div>
					</div>
				))}
				<div style={{marginTop: 30, fontSize: 25, fontWeight: 800}}>Sugestões</div>
				<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 16}}>
					{servicos.map(({Icone, nome}, i) => (
						<div key={nome} style={{height: 126, borderRadius: 20, background: i === ativo ? AZUL : cinza, color: i === ativo ? '#fff' : undefined, padding: 16, position: 'relative', transform: `scale(${i === ativo ? 1.05 : 1})`}}>
							<div style={{fontSize: 21, fontWeight: 700}}>{nome}</div>
							<Icone size={58} strokeWidth={1.8} style={{position: 'absolute', right: 14, bottom: 10}} />
						</div>
					))}
				</div>
				<div style={{marginTop: 18, height: 170, borderRadius: 20, background: AZUL, color: '#fff', padding: 24, fontSize: 28, fontWeight: 800, lineHeight: 1.1}}>Sua cidade,<br />do seu jeito</div>
			</div>
		</Tela>
	);
};

// Rota em segmentos retos: posição e ângulo do carro ao longo do caminho.
const ROTA: [number, number][] = [[70, 640], [70, 470], [230, 470], [230, 270], [370, 270], [370, 130]];
const pontoRota = (p: number) => {
	const seg = ROTA.slice(1).map((b, i) => Math.hypot(b[0] - ROTA[i][0], b[1] - ROTA[i][1]));
	let d = Math.min(0.9999, Math.max(0, p)) * seg.reduce((a, b) => a + b);
	let i = 0;
	while (d > seg[i]) d -= seg[i++];
	const [a, b] = [ROTA[i], ROTA[i + 1]];
	const ang = (j: number) => (Math.atan2(ROTA[j + 1][1] - ROTA[j][1], ROTA[j + 1][0] - ROTA[j][0]) * 180) / Math.PI;
	// suaviza a curva nos últimos/primeiros 22px de cada trecho
	let g = ang(i);
	if (i < seg.length - 1 && d > seg[i] - 22) g += ((ang(i + 1) - g) * (d - seg[i] + 22)) / 44;
	else if (i > 0 && d < 22) g += ((ang(i - 1) - g) * (22 - d)) / 44;
	return {x: a[0] + ((b[0] - a[0]) * d) / seg[i], y: a[1] + ((b[1] - a[1]) * d) / seg[i], g};
};

export const CarroTopo: React.FC<{cor?: string}> = ({cor = '#111'}) => (
	<g>
		<rect x={-31} y={-16} width={62} height={34} rx={13} fill="rgba(0,0,0,.28)" />
		<rect x={-30} y={-16} width={60} height={32} rx={12} fill={cor} stroke="#fff" strokeWidth={2} />
		<path d="M10 -12 Q18 0 10 12 L3 9 L3 -9Z M-20 -11 L-12 -9 L-12 9 L-20 11 Q-24 0 -20 -11Z" fill="#8fb4ff" />
		<rect x={24} y={-13} width={5} height={7} rx={2} fill="#ffe9a8" /><rect x={24} y={6} width={5} height={7} rx={2} fill="#ffe9a8" />
	</g>
);

/** Mapa com rota e carro. p = avanço 0..1; zoom afasta a cidade. */
export const TelaMapa: React.FC<{p: number; escuro?: boolean; zoom?: number; titulo: string; sub: string; compartilhado?: number; painel?: boolean}> = ({p, escuro, zoom = 1, titulo, sub, compartilhado = 0, painel = true}) => {
	const c = escuro
		? {f: '#15181e', r: '#333a46', q: '#1d222b', v: '#17342a', a: '#132a4d', linha: '#fff'}
		: {f: '#e9ebee', r: '#fff', q: '#dfe3e8', v: '#c5e8cf', a: '#b9d8fb', linha: '#000'};
	const car = pontoRota(p);
	const vs = [-890, -730, -570, -410, -250, -90, 70, 230, 370, 530, 690, 850, 1010, 1170, 1330];
	const hs = [-930, -770, -610, -450, -290, -130, 130, 270, 470, 640, 800, 960, 1120, 1280, 1440, 1600];
	return (
		<Tela escuro={escuro} hora={escuro ? '02:14' : '9:41'}>
			<svg width={W} height={H} style={{position: 'absolute', inset: 0, background: c.f}}>
				<g transform={`translate(${W / 2} ${H * 0.42}) scale(${zoom}) translate(-220 -390)`}>
					{vs.map((x, i) => hs.map((y, j) => ((i * 7 + j * 3) % 5 < 2 ? <rect key={`${i}-${j}`} x={x + 22} y={y + 22} width={90} height={80} rx={8} fill={(i * 3 + j) % 11 === 0 ? c.v : c.q} /> : null)))}
					<path d="M-1000 900 C-300 700 -100 980 300 860 S900 700 1500 900" stroke={c.a} strokeWidth={80} fill="none" />
					{vs.map((x) => <path key={x} d={`M${x} -1000V1800`} stroke={c.r} strokeWidth={18} />)}
					{hs.map((y) => <path key={y} d={`M-1000 ${y}H1500`} stroke={c.r} strokeWidth={18} />)}
					<path d="M-700 1300 L900 -500" stroke={c.r} strokeWidth={30} />
					<path d={'M' + ROTA.map((a) => a.join(' ')).join('L')} stroke={AZUL} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" />
					<circle cx={70} cy={640} r={15} fill={c.linha} /><circle cx={70} cy={640} r={6} fill={escuro ? '#000' : '#fff'} />
					<rect x={352} y={112} width={36} height={36} rx={4} fill={c.linha} /><rect x={363} y={123} width={14} height={14} fill={escuro ? '#000' : '#fff'} />
					<g transform={`translate(${car.x} ${car.y}) rotate(${car.g}) scale(1.15)`}><CarroTopo cor={escuro ? '#fff' : '#111'} /></g>
				</g>
			</svg>
			{painel && (
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 268, borderRadius: '30px 30px 0 0', background: escuro ? '#0b0b0b' : '#fff', padding: '26px 28px', boxShadow: '0 -8px 30px rgba(0,0,0,.18)'}}>
					<div style={{fontSize: 31, fontWeight: 800, letterSpacing: -0.6}}>{titulo}</div>
					<div style={{fontSize: 20, marginTop: 4, color: escuro ? '#aaa' : '#666'}}>{sub}</div>
					<div style={{height: 8, borderRadius: 4, background: escuro ? '#2b2b2b' : '#e6e6e6', marginTop: 18}}><div style={{height: 8, borderRadius: 4, width: `${p * 100}%`, background: AZUL}} /></div>
					<div style={{marginTop: 22, height: 64, borderRadius: 16, fontSize: 22, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, color: '#fff', background: interpolate(compartilhado, [0, 1], [0, 1], lim) > 0.5 ? AZUL : escuro ? '#2b2b2b' : '#000'}}>
						{compartilhado > 0.5 ? <ShieldCheck size={26} /> : <Clock size={24} />}
						{compartilhado > 0.5 ? 'Viagem compartilhada' : 'Compartilhar viagem'}
					</div>
				</div>
			)}
		</Tela>
	);
};
