import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/inter-tight/500.css';
import '@fontsource/inter-tight/700.css';
import '@fontsource/inter-tight/800.css';
import '@fontsource/inter-tight/900.css';
import {Bike, Car, Check, MapPin, Moon, Motorbike, Package, Pointer} from 'lucide-react';
import {AZUL, Celular, H, LogoUber, TelaApp, TelaInicio, TelaMapa, TelaSplash, W} from './Celular';
import T from './tempo.json';

const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ir = (t: number, a: number, b: number, de = 0, ate = 1, e = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [de, ate], {...lim, easing: e});
const mola = (t: number, em: number, damping = 13) => (t < em ? 0 : spring({frame: (t - em) * 30, fps: 30, config: {damping, stiffness: 190, mass: 0.7}}));
const saida = Easing.out(Easing.cubic);

/** Palavra que surge no instante da fala: sobe, desfoca e acende. */
type P = {w: string; t: number; cor?: string; tam?: number; peso?: number};
const Texto: React.FC<{t: number; linhas: P[][]; tam?: number; cor: string; fim?: number; centro?: boolean; style?: React.CSSProperties}> = ({t, linhas, tam = 104, cor, fim = 99, centro, style}) => {
	const f = ir(t, fim - 0.05, fim + 0.13);
	if (f >= 1) return null;
	return (
		<div style={{position: 'absolute', fontWeight: 800, fontSize: tam, lineHeight: 1.0, letterSpacing: '-0.045em', color: cor, opacity: 1 - f, filter: f > 0 ? `blur(${f * 16}px)` : undefined, transform: `translateY(${-f * 30}px)`, textAlign: centro ? 'center' : 'left', ...style}}>
			{linhas.map((l, i) => (
				<div key={i} style={{whiteSpace: 'nowrap', fontSize: l[0].tam}}>
					{l.map((p, j) => {
						const a = ir(t, p.t - 0.08, p.t + 0.16, 0, 1, saida);
						return (
							<span key={j} style={{display: 'inline-block', marginRight: j < l.length - 1 ? '0.24em' : 0, color: p.cor, fontWeight: p.peso, opacity: a, filter: a < 1 ? `blur(${(1 - a) * 14}px)` : undefined, transform: `translateY(${(1 - a) * 34}px) scale(${0.9 + a * 0.1})`}}>{p.w}</span>
						);
					})}
				</div>
			))}
		</div>
	);
};

const FundoEscuro: React.FC<{t: number; x?: number; y?: number}> = ({t, x = 25, y = 32}) => (
	<AbsoluteFill style={{background: 'linear-gradient(180deg,#0b0c10,#050506 45%,#17191f)'}}>
		<AbsoluteFill style={{background: `radial-gradient(circle at ${x + Math.sin(t) * 4}% ${y + Math.cos(t * 0.8) * 3}%, rgba(39,110,241,.55), rgba(39,110,241,.12) 28%, transparent 48%)`}} />
		{Array.from({length: 34}, (_, i) => {
			const r = 2 + random(`r${i}`) * 5;
			const py = (random(`y${i}`) * 2000 - t * (30 + r * 14) + 6000) % 2000;
			return <div key={i} style={{position: 'absolute', left: random(`x${i}`) * 1080 + Math.sin(t + i) * 14, top: py - 40, width: r * 2, height: r * 2, borderRadius: '50%', background: '#fff', opacity: 0.12 + random(`o${i}`) * 0.4, filter: r > 5 ? 'blur(3px)' : undefined}} />;
		})}
	</AbsoluteFill>
);
const FundoClaro = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%,#fff,#eceef1)'}} />;
const FundoAzul = () => <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%,#3a7dfa,#1f60de)'}} />;

const Pos: React.FC<{x: number; y: number; children: React.ReactNode; z?: number}> = ({x, y, children, z}) => (
	<div style={{position: 'absolute', left: x - W / 2, top: y - H / 2, zIndex: z, perspective: 2200}}>{children}</div>
);
const Pilula: React.FC<{t: number; em: number; x: number; y: number; icone: React.ReactNode; children: React.ReactNode; cor?: string}> = ({t, em, x, y, icone, children, cor = AZUL}) => {
	const s = mola(t, em);
	return s <= 0 ? null : (
		<div style={{position: 'absolute', left: x, top: y, transform: `scale(${s}) rotate(${(1 - s) * -10 + Math.sin(t * 2.4) * 1.2}deg)`, transformOrigin: '10% 50%', display: 'flex', alignItems: 'center', gap: 18, background: '#fff', color: '#000', borderRadius: 60, padding: '16px 34px 16px 16px', fontSize: 37, fontWeight: 800, letterSpacing: -1, boxShadow: '0 22px 50px rgba(0,0,0,.35)', whiteSpace: 'nowrap'}}>
			<div style={{width: 62, height: 62, borderRadius: 31, background: cor, color: '#fff', display: 'grid', placeItems: 'center'}}>{icone}</div>
			{children}
		</div>
	);
};

// ——— Cenas (t = tempo global em segundos) ———
const Cena1: React.FC<{t: number}> = ({t}) => {
	const e = mola(t, -0.12, 15);
	const raio = ir(t, 1.95, 2.5, 0, 1500, Easing.in(Easing.quad));
	const abre = ir(t, 1.04, 1.26, 0, 1, saida);
	const mapa = ir(t, 1.62, 1.85);
	const toque = ir(t, 0.86, 0.98) * (1 - ir(t, 1.0, 1.12));
	const mao = ir(t, 0.35, 0.86, 0, 1, saida);
	const some = ir(t, 1.15, 1.4);
	return (
		<AbsoluteFill>
			<FundoClaro />
			<AbsoluteFill style={{clipPath: `circle(${raio}px at 540px 1120px)`}}><FundoEscuro t={t} /></AbsoluteFill>
			{raio > 0 && raio < 1500 && <div style={{position: 'absolute', left: 540 - raio, top: 1120 - raio, width: raio * 2, height: raio * 2, borderRadius: '50%', border: `26px solid ${AZUL}`, boxSizing: 'border-box'}} />}
			<Texto t={t} fim={1.42} centro cor="#000" tam={150} style={{left: 0, right: 0, top: 300}} linhas={[[{w: 'Abri', t: 0.12}, {w: 'a', t: 0.4}, {w: 'Uber', t: 0.55, peso: 900}]]} />
			<Texto t={t} centro cor={raio > 780 ? '#fff' : '#000'} tam={118} style={{left: 0, right: 0, top: 250}} linhas={[[{w: 'e', t: 1.53}, {w: 'a', t: 1.6}, {w: 'cidade', t: 1.66}], [{w: 'ficou', t: 1.9}, {w: 'pequena!', t: 2.16, cor: AZUL, peso: 900}]]} />
			<Pos x={540} y={1120 + (1 - e) * 1100}>
				<Celular ry={ir(t, 0, 2.2, -38, 0) + Math.sin(t * 2) * 4} rx={ir(t, 0, 1.6, 16, 4)} rz={ir(t, 0, 1.9, 14, 0)} escala={1.12 + ir(t, 1.9, 2.9, 0, 0.06)} brilho={ir(t, 0.2, 2.6, -0.5, 0.7)} sombra="rgba(0,0,0,.33)">
					<TelaInicio toque={toque} />
					{abre > 0 && <div style={{position: 'absolute', inset: 0, clipPath: `inset(${(1 - abre) * 46}% ${(1 - abre) * 54}% ${(1 - abre) * 46}% ${(1 - abre) * 27}% round ${(1 - abre) * 60}px)`}}><TelaSplash /></div>}
					{mapa > 0 && <div style={{position: 'absolute', inset: 0, opacity: mapa}}><TelaMapa p={ir(t, 1.6, 3.4, 0, 0.45, Easing.linear)} zoom={ir(t, 1.62, 2.75, 2.6, 0.5, saida)} titulo="" sub="" painel={false} /></div>}
				</Celular>
			</Pos>
			<div style={{position: 'absolute', left: 500 + (1 - mao) * 420 + some * 260, top: 1080 + (1 - mao) * 520 + some * 160, opacity: mao * (1 - some), transform: `scale(${1 - toque * 0.16}) rotate(-12deg)`, filter: 'drop-shadow(0 14px 16px rgba(0,0,0,.4))'}}><Pointer size={150} fill="#fff" color="#000" strokeWidth={1.5} /></div>
		</AbsoluteFill>
	);
};

const Cena2: React.FC<{t: number}> = ({t}) => {
	const destino = 'Praia';
	const n = Math.round(ir(t, 3.75, 4.3, 0, destino.length, Easing.linear));
	return (
		<AbsoluteFill>
			<FundoEscuro t={t} x={28} y={42} />
			<Texto t={t} cor="#fff" tam={116} style={{left: 56, top: 640}} linhas={[[{w: 'Pra', t: 3.22}], [{w: 'onde?', t: 3.33}], [{w: 'Você', t: 3.9, tam: 104}], [{w: 'escolhe.', t: 4.13, cor: AZUL, peso: 900, tam: 114}]]} />
			<Pos x={790} y={1040}>
				<Celular ry={-26 + ir(t, 2.9, 5, -12, 8, saida)} rx={8} rz={10 + ir(t, 2.9, 5, 5, -4, saida)} escala={1.04} brilho={ir(t, 3, 5, -0.5, 0.6)}>
					<TelaApp escuro digitado={destino.slice(0, n)} cursor={t > 3.6 && t * 3 % 1 < 0.6} />
				</Celular>
			</Pos>
			<Pilula t={t} em={3.9} x={90} y={1230} icone={<MapPin size={34} />}>Destino</Pilula>
		</AbsoluteFill>
	);
};

const Cena3: React.FC<{t: number}> = ({t}) => (
	<AbsoluteFill>
		<FundoAzul />
		<Pos x={300} y={1010}>
			<Celular ry={24 + ir(t, 4.9, 7, 14, -8, saida)} rx={5} rz={-5 + ir(t, 4.9, 7, -5, 2, saida)} escala={1.12} brilho={ir(t, 5, 7, -0.5, 0.6)} sombra="rgba(0,20,80,.45)">
				<TelaMapa p={ir(t, 4.8, 7.2, 0.1, 0.92, Easing.inOut(Easing.quad))} zoom={1.05} titulo={t < 6.35 ? 'Chega em 3 min' : 'Chegando agora'} sub="Sedan preto · ABC1D23" />
			</Celular>
		</Pos>
		<Texto t={t} cor="#fff" tam={110} style={{left: 590, top: 640}} linhas={[[{w: 'Calma,', t: 5.28, cor: '#000', peso: 900, tam: 126}], [{w: 'o', t: 5.85}, {w: 'carro', t: 5.93}], [{w: 'já', t: 6.11}, {w: 'tá', t: 6.27}], [{w: 'vindo!', t: 6.43}]]} />
		<Pilula t={t} em={5.95} x={560} y={1180} cor="#000" icone={<Check size={36} strokeWidth={3.5} />}>A caminho</Pilula>
	</AbsoluteFill>
);

const Peca: React.FC<{t: number; em: number; x: number; y: number; rot: number; ativo: boolean; children: React.ReactNode}> = ({t, em, x, y, rot, ativo, children}) => {
	const s = mola(t, em, 11);
	return s <= 0 ? null : (
		<div style={{position: 'absolute', left: x - 95, top: y - 95 + Math.sin(t * 2.2 + x) * 10, width: 190, height: 190, borderRadius: 48, display: 'grid', placeItems: 'center', background: ativo ? AZUL : '#fff', color: ativo ? '#fff' : '#000', transform: `scale(${s * (ativo ? 1.1 : 1)}) rotate(${rot * s}deg)`, boxShadow: '0 30px 60px rgba(0,0,0,.55)'}}>{children}</div>
	);
};
const Cena4: React.FC<{t: number}> = ({t}) => {
	const ts = [7.38, 7.98, 8.5, 9.36];
	const ativo = ts.filter((x) => t >= x - 0.02).length - 1;
	const bump = ts.reduce((a, x) => a + (t >= x ? Math.exp(-(t - x) * 7) * Math.sin((t - x) * 18) : 0), 0);
	return (
		<AbsoluteFill>
			<FundoEscuro t={t} x={50} y={30} />
			<Texto t={t} fim={7.92} centro cor="#fff" tam={150} style={{left: 0, right: 0, top: 300}} linhas={[[{w: 'Tem', t: 7.24}, {w: 'carro', t: 7.38, peso: 900}]]} />
			<Texto t={t} fim={8.42} centro cor="#fff" tam={170} style={{left: 0, right: 0, top: 290}} linhas={[[{w: 'Moto', t: 7.98, peso: 900}]]} />
			<Texto t={t} fim={9.0} centro cor="#fff" tam={170} style={{left: 0, right: 0, top: 290}} linhas={[[{w: 'Bike', t: 8.5, peso: 900}]]} />
			<Texto t={t} centro cor="#fff" tam={116} style={{left: 0, right: 0, top: 250}} linhas={[[{w: 'e', t: 9.12}, {w: 'até', t: 9.2}, {w: 'entrega', t: 9.36, cor: AZUL, peso: 900}], [{w: 'pro', t: 9.86}, {w: 'seu', t: 9.94}, {w: 'pacote', t: 10.08}]]} />
			<Pos x={540} y={1120}>
				<Celular ry={Math.sin((t - 7) * 1.5) * 16 + bump * 9} rx={6} rz={bump * 3 - 2} escala={1.12 + bump * 0.03} brilho={ir(t, 7, 11, -0.6, 0.8, Easing.linear)}>
					<TelaApp escuro ativo={ativo} rolar={ir(t, 7.1, 7.8, 0, 150)} />
				</Celular>
			</Pos>
			<Peca t={t} em={7.38} x={205} y={860} rot={-10} ativo={ativo === 0}><Car size={104} strokeWidth={2.1} /></Peca>
			<Peca t={t} em={7.98} x={885} y={900} rot={9} ativo={ativo === 1}><Motorbike size={104} strokeWidth={2.1} /></Peca>
			<Peca t={t} em={8.5} x={195} y={1370} rot={8} ativo={ativo === 2}><Bike size={104} strokeWidth={2.1} /></Peca>
			<Peca t={t} em={9.36} x={890} y={1410} rot={-8} ativo={ativo === 3}><Package size={104} strokeWidth={2.1} /></Peca>
		</AbsoluteFill>
	);
};

const Cena5: React.FC<{t: number}> = ({t}) => (
	<AbsoluteFill>
		<FundoClaro />
		<Texto t={t} fim={13.0} cor="#000" tam={92} style={{left: 50, top: 680}} linhas={[[{w: 'Você', t: 11.26}], [{w: 'acompanha', t: 11.4, peso: 900}], [{w: 'tudo', t: 11.88}, {w: 'em', t: 12.14}], [{w: 'tempo', t: 12.34, cor: AZUL, peso: 900, tam: 124}], [{w: 'real', t: 12.54, cor: AZUL, peso: 900, tam: 124}]]} />
		<Texto t={t} cor="#000" tam={89} style={{left: 50, top: 690}} linhas={[[{w: 'compartilha', t: 13.16, cor: AZUL, peso: 900}], [{w: 'a', t: 13.7}, {w: 'viagem', t: 13.73}], [{w: 'com', t: 14.06}, {w: 'quem', t: 14.22}], [{w: 'te', t: 14.38}, {w: 'espera', t: 14.49}]]} />
		<Pos x={800} y={1040}>
			<Celular ry={-26 + ir(t, 10.9, 13, -14, 2, saida) + ir(t, 13, 13.6, 0, 9)} rx={6} rz={6 + ir(t, 10.9, 13, 5, -2, saida)} escala={1.04} brilho={ir(t, 11, 15, -0.6, 0.8)} sombra="rgba(0,0,0,.3)">
				<TelaMapa p={ir(t, 10.8, 15.2, 0.03, 0.88, Easing.linear)} zoom={ir(t, 11, 12.6, 0.9, 1.08)} titulo="A caminho da Praia" sub="Chegada às 10:05" compartilhado={ir(t, 13.3, 13.4)} />
			</Celular>
		</Pos>
		<Pilula t={t} em={13.75} x={70} y={1150} icone="M">Mãe acompanha</Pilula>
	</AbsoluteFill>
);

const Cena6: React.FC<{t: number}> = ({t}) => {
	const v = ir(t, 15.85, 16.6);
	const w = ir(t, 15.95, 16.45, -20, 125);
	const giro = v * 360;
	return (
		<AbsoluteFill>
			<FundoAzul />
			<AbsoluteFill style={{clipPath: `polygon(0 0, ${w + 20}% 0, ${w - 20}% 100%, 0 100%)`}}><FundoEscuro t={t} x={70} y={30} /></AbsoluteFill>
			<Texto t={t} fim={15.95} centro cor="#fff" tam={180} style={{left: 0, right: 0, top: 290}} linhas={[[{w: 'De', t: 15.28}, {w: 'dia', t: 15.39, peso: 900}]]} />
			<Texto t={t} fim={16.98} centro cor="#fff" tam={128} style={{left: 0, right: 0, top: 250}} linhas={[[{w: 'ou', t: 16.0}, {w: 'de', t: 16.13}], [{w: 'madrugada', t: 16.27, cor: AZUL, peso: 900, tam: 156}]]} />
			<Texto t={t} centro cor="#fff" tam={156} style={{left: 0, right: 0, top: 300}} linhas={[[{w: 'é', t: 17.07}, {w: 'só', t: 17.15}, {w: 'chamar.', t: 17.39, peso: 900}]]} />
			<Pos x={540} y={1120}>
				<Celular ry={giro + ir(t, 14.9, 15.8, -22, 0, saida)} rx={5} rz={Math.sin(t * 2) * 2} escala={1.12} brilho={ir(t, 16.3, 18, -0.6, 0.8)}>
					<TelaMapa escuro={v > 0.5} p={ir(t, 15, 18, 0.1, 0.8, Easing.linear)} titulo={v > 0.5 ? 'Boa noite!' : 'Bom dia!'} sub="Seu carro está por perto" />
				</Celular>
			</Pos>
			<Pilula t={t} em={16.7} x={600} y={1420} icone={<Moon size={34} fill="#fff" />}>24 horas</Pilula>
		</AbsoluteFill>
	);
};

const Cena7: React.FC<{t: number}> = ({t}) => {
	const l = mola(t, 19.4, 12);
	const linha = ir(t, 19.65, 20.2, 0, 1, saida);
	const carro = ir(t, 19.65, 20.9, -120, 1230, Easing.inOut(Easing.quad));
	return (
		<AbsoluteFill>
			<FundoEscuro t={t} x={50} y={46} />
			<Texto t={t} centro cor="#fff" tam={104} style={{left: 0, right: 0, top: 590}} linhas={[[{w: 'Pensou', t: 18.22}, {w: 'em', t: 18.56}, {w: 'ir?', t: 18.66}], [{w: 'Vai', t: 19.12, tam: 124, peso: 900}, {w: 'de', t: 19.28, peso: 900}]]} />
			{l > 0 && (
				<div style={{position: 'absolute', left: 160, top: 890, transform: `scale(${(1.5 - 0.5 * l) * (1 + ir(t, 19.8, 23.5, 0, 0.035, Easing.linear))})`, opacity: Math.min(1, l * 2), filter: l < 0.95 ? `blur(${(1 - Math.min(1, l)) * 18}px)` : undefined}}><LogoUber largura={760} cor="#fff" /></div>
			)}
			<div style={{position: 'absolute', left: 175, top: 1232, width: 730 * linha, height: 16, borderRadius: 8, background: AZUL, boxShadow: `0 0 50px ${AZUL}`}} />
			<svg width={150} height={90} style={{position: 'absolute', left: carro - 75, top: 1172, opacity: ir(t, 19.6, 19.7) * (1 - ir(t, 20.75, 20.9))}} viewBox="0 0 24 14">
				<path fill="#fff" d="M1 9.5c0-2 .8-3 2.6-3.3L7 2.6C7.5 2 8.300 1.700 9 1.700h5.200c.8 0 1.500.3 2 .9l3 3.300c2.500.3 3.800 1.300 3.800 3.400V11H1z" /><path d="M8 5.800 10 3.200h1.400v2.600zM12.500 3.200h1.700L16.800 5.800h-4.300z" fill="#0b0c10" /><circle cx={6} cy={11} r={2.100} fill="#0b0c10" stroke="#fff" /><circle cx={18} cy={11} r={2.100} fill="#0b0c10" stroke="#fff" />
			</svg>
			<div style={{position: 'absolute', left: 0, right: 0, top: 1330, textAlign: 'center', color: '#8b8f98', fontSize: 28, fontWeight: 500, opacity: ir(t, 20.6, 21)}}>Comercial conceito, não oficial</div>
		</AbsoluteFill>
	);
};

// ——— Whip-pan: a cena que sai e a que entra correm juntas, com desfoque na direção do movimento ———
const CENAS = [Cena1, Cena2, Cena3, Cena4, Cena5, Cena6, Cena7];
const DIR: [number, number][] = [[0, -1], [0, -1], [-1, 0], [0, -1], [1, 0], [0, -1]];
const M = 0.2;
const curva = Easing.bezier(0.75, 0, 0.2, 1);

export const Uber: React.FC = () => {
	const t = useCurrentFrame() / 30;
	return (
		<AbsoluteFill style={{background: '#000', fontFamily: '"Inter Tight", sans-serif', overflow: 'hidden'}}>
			{CENAS.map((Cena, i) => {
				const a = i ? T.cortes[i - 1] : -9;
				const b = i < T.cortes.length ? T.cortes[i] : 99;
				if (t < a - M || t >= b + M) return null;
				const corte = t < a + M ? {c: a, d: DIR[i - 1], entra: true} : t > b - M ? {c: b, d: DIR[i], entra: false} : null;
				let x = 0, y = 0, bx = 0, by = 0;
				if (corte) {
					const pos = (s: number) => interpolate(s, [corte.c - M, corte.c + M], [0, 1], {...lim, easing: curva});
					const v = Math.abs(pos(t + 1 / 60) - pos(t - 1 / 60));
					const k = pos(t) - (corte.entra ? 1 : 0);
					x = corte.d[0] * k * 1080; y = corte.d[1] * k * 1920;
					bx = Math.abs(corte.d[0]) * v * 230; by = Math.abs(corte.d[1]) * v * 330;
				}
				const borra = bx + by > 1;
				return (
					<React.Fragment key={i}>
						{borra && <svg width={0} height={0} style={{position: 'absolute'}}><filter id={`w${i}`} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={`${bx} ${by}`} edgeMode="duplicate" /></filter></svg>}
						<AbsoluteFill style={{transform: `translate(${x}px,${y}px)`, filter: borra ? `url(#w${i})` : undefined, overflow: 'hidden'}}><Cena t={t} /></AbsoluteFill>
					</React.Fragment>
				);
			})}
			<Audio src={staticFile('audio/voz.wav')} volume={1} />
			<Audio src={staticFile('audio/musica.mp3')} volume={(f) => interpolate(f / 30, [0, 0.4, 0.55, 19.9, 20.3], [0.5, 0.5, 0.2, 0.2, 0.6], lim)} />
			<Audio src={staticFile('audio/efeitos.wav')} volume={0.45} />
		</AbsoluteFill>
	);
};
