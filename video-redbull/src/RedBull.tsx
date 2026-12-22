import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800-italic.css';
import '@fontsource/barlow-condensed/900-italic.css';
import {ArrowUp, Flag, MicVocal, Waves} from 'lucide-react';
import {AMARELO, AZUL, ComTexturas, Lata, NOITE, VERMELHO} from './Lata';
import T from './tempo.json';

const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ir = (t: number, a: number, b: number, de = 0, ate = 1, e = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [de, ate], {...lim, easing: e});
const mola = (t: number, em: number, damping = 13) => (t < em ? 0 : spring({frame: (t - em) * 30, fps: 30, config: {damping, stiffness: 190, mass: 0.7}}));
const fora = Easing.out(Easing.cubic);
const dentro = Easing.in(Easing.cubic);

type P = {w: React.ReactNode; t: number; cor?: string};
/** Palavras em itálico pesado que entram subindo, no instante da fala. */
const Texto: React.FC<{t: number; linhas: {p: P[]; tam?: number}[]; cor?: string; fim?: number; y: number; tam?: number}> = ({t, linhas, cor = '#fff', fim = 99, y, tam = 190}) => {
	const f = ir(t, fim - 0.04, fim + 0.12);
	if (f >= 1) return null;
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontWeight: 900, fontStyle: 'italic', textTransform: 'uppercase', lineHeight: 0.88, letterSpacing: '-0.015em', color: cor, opacity: 1 - f, filter: f > 0 ? `blur(${f * 18}px)` : undefined, transform: `translateY(${f * 60}px)`}}>
			{linhas.map((l, i) => (
				<div key={i} style={{whiteSpace: 'nowrap', fontSize: l.tam ?? tam}}>
					{l.p.map((p, j) => {
						const a = ir(t, p.t - 0.08, p.t + 0.14, 0, 1, fora);
						return <span key={j} style={{display: 'inline-block', marginRight: j < l.p.length - 1 ? '0.2em' : 0, color: p.cor, opacity: a, filter: a < 1 ? `blur(${(1 - a) * 16}px)` : undefined, transform: `translateY(${(1 - a) * 90}px) skewX(${(1 - a) * -14}deg)`}}>{p.w}</span>;
					})}
				</div>
			))}
		</div>
	);
};

// ——— Fundos ———
const Nuvem: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 520 * s, height: 200 * s, opacity: o, filter: `blur(${9 * s}px)`}}>
		{[[0, 90, 220], [110, 20, 210], [230, 50, 190], [320, 100, 180]].map(([a, b, d]) => <div key={a} style={{position: 'absolute', left: a * s, top: b * s, width: d * s, height: d * 0.62 * s, borderRadius: '50%', background: '#fff'}} />)}
	</div>
);
const Riscos: React.FC<{t: number; v: number; n?: number; sentido?: 1 | -1; cor?: string}> = ({t, v, n = 26, sentido = 1, cor = '#fff'}) => (
	<AbsoluteFill>
		{Array.from({length: n}, (_, i) => {
			const h = 140 + random(`h${i}`) * 380, vel = v * (0.7 + random(`v${i}`) * 0.8);
			const y = (((random(`p${i}`) * 2600 + sentido * t * vel) % 2600) + 2600) % 2600 - 500;
			return <div key={i} style={{position: 'absolute', left: random(`q${i}`) * 1080, top: y, width: 3 + random(`w${i}`) * 5, height: h, borderRadius: 4, opacity: 0.15 + random(`o${i}`) * 0.4, background: `linear-gradient(${sentido > 0 ? 0 : 180}deg, transparent, ${cor})`}} />;
		})}
	</AbsoluteFill>
);
const Sol: React.FC<{x?: number; y: number; r: number; brilho?: number}> = ({x = 540, y, r, brilho = 0.5}) => (
	<div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle at 45% 40%, #ffdb4a, ${AMARELO} 60%, #f7b500)`, boxShadow: `0 0 ${r * 0.8}px rgba(255,201,6,${brilho})`}} />
);
const Cidade: React.FC<{y: number; camada: number; cor: string; luz: string; esc: number}> = ({y, camada, cor, luz, esc}) => (
	<svg width={1080} height={900} viewBox="0 0 1080 900" style={{position: 'absolute', left: 0, top: y, transform: `scale(${esc})`, transformOrigin: '50% 0'}}>
		{Array.from({length: 13}, (_, i) => {
			const h = 200 + random(`c${camada}${i}`) * 360, x = -90 + i * 98;
			return (
				<g key={i}>
					<rect x={x} y={600 - h} width={92} height={900} fill={cor} />
					{random(`a${camada}${i}`) > 0.6 && <rect x={x + 42} y={530 - h} width={8} height={80} fill={cor} />}
					{Array.from({length: 24}, (_, k) => (random(`l${camada}${i}${k}`) > 0.45 ? <rect key={k} x={x + 14 + (k % 3) * 25} y={625 - h + Math.floor(k / 3) * 44} width={14} height={22} fill={luz} /> : null))}
				</g>
			);
		})}
	</svg>
);

/** Altímetro: régua que rola na lateral. */
const Altimetro: React.FC<{t: number}> = ({t}) => {
	const alt = interpolate(t, [5.0, 7.2, 9.35, 10.9], [0, 1200, 9000, 38969], {...lim, easing: Easing.inOut(Easing.quad)});
	const o = ir(t, 5.1, 5.3) * (1 - ir(t, 11.75, 11.95));
	if (o <= 0) return null;
	const passo = 46, desl = (alt / 60) % 5;
	return (
		<div style={{position: 'absolute', left: 0, top: 1290, width: 420, height: 420, opacity: o, transform: `translateX(${(1 - ir(t, 5.1, 5.35, 0, 1, fora)) * -260}px)`, color: '#fff'}}>
			<div style={{position: 'absolute', inset: 0, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(transparent,#000 25%,#000 75%,transparent)'}}>
				{Array.from({length: 20}, (_, i) => <div key={i} style={{position: 'absolute', left: 0, top: (i - 5 + desl) * passo, width: i % 5 === 0 ? 74 : 42, height: 6, background: '#fff', opacity: i % 5 === 0 ? 1 : 0.55}} />)}
			</div>
			<div style={{position: 'absolute', left: 88, top: 160, display: 'flex', alignItems: 'center', gap: 12, background: AMARELO, color: NOITE, padding: '10px 26px 12px 18px', transform: 'skewX(-9deg)', fontWeight: 800, fontStyle: 'italic', fontSize: 62, lineHeight: 1, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', boxShadow: '0 14px 34px rgba(0,0,0,.35)'}}>
				<ArrowUp size={46} strokeWidth={4} />{Math.round(alt).toLocaleString('pt-BR')} m
			</div>
		</div>
	);
};

// ——— Cenas ———
// 1. Tudo pesa: mundo cinza, palavras caem como blocos e esmagam a lata
const Queda: React.FC<{t: number; em: number; y: number; tam: number; children: React.ReactNode; peso?: number}> = ({t, em, y, tam, children, peso = 1}) => {
	if (t < em - 0.2) return null;
	const c = ir(t, em - 0.2, em, 0, 1, dentro);
	const q = t > em ? Math.exp(-(t - em) * 11) * Math.cos((t - em) * 26) * 0.24 * peso : 0;
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: y, height: tam * 0.86, textAlign: 'center', fontWeight: 900, fontStyle: 'normal', fontSize: tam, lineHeight: 0.86, textTransform: 'uppercase', whiteSpace: 'nowrap', transform: `translateY(${(c - 1) * 1700}px) scale(${1 + q * 0.6},${1 - q})`, transformOrigin: '50% 100%', filter: c < 1 ? 'blur(6px)' : undefined}}>{children}</div>
	);
};
const Cena1: React.FC<{t: number}> = ({t}) => {
	const bat = T.baques.reduce((a, b, i) => a + (t >= b ? Math.exp(-(t - b) * 9) * (0.5 + i * 0.35) : 0), 0);
	const pesa = t >= 2.7 ? 1 - Math.exp(-(t - 2.7) * 12) * Math.cos((t - 2.7) * 24) : 0;
	const desce = ir(t, 1.8, 2.0) * 14 + pesa * 46;
	return (
		<AbsoluteFill style={{background: 'linear-gradient(#aeb2b8,#83888f 62%,#5f646b 62.2%,#7b8088)'}}>
			<AbsoluteFill style={{transform: `translateY(${Math.sin(t * 75) * bat * 16}px)`}}>
				<Riscos t={t} v={90} n={10} sentido={1} cor="#5f646b" />
				<div style={{position: 'absolute', left: 300, top: 1655, width: 480, height: 90, borderRadius: '50%', background: 'rgba(0,0,0,.5)', filter: 'blur(26px)'}} />
				<Lata x={540} y={1285 + desce} ry={-24 + t * 5} rx={3} rz={ir(t, 0.3, 2.6, 0, 4)} escala={0.98} esmaga={bat * 0.05 + pesa * 0.11} cinza={0.92} />
				<div style={{color: '#1d2026', transform: `translateY(${desce * 2.1}px)`, position: 'absolute', inset: 0}}>
					<Queda t={t} em={0.36} y={225} tam={134}>Sabe aquela hora</Queda>
					<Queda t={t} em={2.0} y={355} tam={196}>que tudo</Queda>
					<Queda t={t} em={2.7} y={530} tam={372} peso={1.5}>pesa?</Queda>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// 2. A lata abre e a cor volta
const Cena2: React.FC<{t: number}> = ({t}) => {
	const ab = T.abre, k = t - ab;
	const raio = ir(t, ab, ab + 0.42, 0, 1500, fora);
	const abre = ir(t, ab - 0.1, ab + 0.06, 0, 1, fora);
	const treme = k > 0 ? Math.exp(-k * 7) * Math.sin(k * 80) * 20 : 0;
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: 'linear-gradient(#aeb2b8,#7b8088)'}} />
			<AbsoluteFill style={{clipPath: `circle(${raio}px at 540px 820px)`, background: 'radial-gradient(circle at 50% 43%, #2f74e8, #0f3f9f 45%, #0a2a6b)'}}><Sol y={820} r={ir(t, ab + 0.05, ab + 0.5, 0, 420, fora)} /></AbsoluteFill>
			{raio > 0 && raio < 1500 && [0, 60].map((d) => <div key={d} style={{position: 'absolute', left: 540 - raio + d, top: 820 - raio + d, width: Math.max(0, raio - d) * 2, height: Math.max(0, raio - d) * 2, borderRadius: '50%', boxSizing: 'border-box', border: `34px solid ${d ? VERMELHO : AMARELO}`}} />)}
			<Texto t={t} y={200} tam={236} cor={raio > 700 ? '#fff' : '#1d2026'} linhas={[{p: [{w: 'Abre', t: 3.55}, {w: 'uma!', t: 3.82, cor: raio > 700 ? AMARELO : undefined}]}]} />
			<Lata x={540 + treme} y={1300 - ir(t, 3.3, 4.2, 0, 60) - (k > 0 ? Math.sin(Math.min(1, k * 3) * Math.PI) * 60 : 0)} rx={ir(t, 3.3, 4.1, 26, 40, fora) - ir(t, 4.6, 5.2, 0, 26)} ry={ir(t, 3.3, 5.2, -50, 12, fora)} escala={1.28} aberta={abre} cinza={k < 0 ? 0.92 : Math.max(0, 0.92 - k * 7)} />
			{k > 0 && k < 1 && Array.from({length: 70}, (_, i) => {
				const a = -Math.PI / 2 + (random(`sa${i}`) - 0.5) * 2.1, v = 700 + random(`sv${i}`) * 1500, r = 4 + random(`sr${i}`) ** 2 * 20;
				const d = v * (1 - Math.exp(-k * 3.2)) / 2.4;
				return <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * d, top: 830 + Math.sin(a) * d + 900 * k * k, width: r, height: r * (1 + 0.6 * Math.exp(-k * 5)), borderRadius: '50%', background: i % 5 ? 'radial-gradient(circle at 35% 30%,#fff,#ffe9a6)' : '#fff', opacity: ir(k, 0.45, 0.95, 0.95, 0)}} />;
			})}
			{k > 0 && k < 0.8 && [0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 540 - 170 + (i - 2) * 150 * k * 2.5, top: 620 - k * 520 - (i % 2) * 70, width: 340, height: 340, borderRadius: '50%', background: '#fff', filter: 'blur(46px)', opacity: 0.6 * (1 - k / 0.8)}} />)}
		</AbsoluteFill>
	);
};

// 3. Decolagem: a cidade despenca
const Cena3: React.FC<{t: number}> = ({t}) => {
	const s = ir(t, 4.95, 7.4, 0, 1, Easing.in(Easing.quad));
	return (
		<AbsoluteFill style={{background: 'linear-gradient(#0f55c7,#3f95ee 45%,#a9dcff)'}}>
			<Sol x={830} y={560 + s * 260} r={150} />
			<Cidade y={1060 + s * 1100} camada={1} cor="#5f9fdd" luz="#8cc1f0" esc={1.06 - s * 0.2} />
			<Cidade y={1240 + s * 1750} camada={2} cor="#0d3680" luz={AMARELO} esc={1.25 - s * 0.2} />
			<AbsoluteFill style={{WebkitMaskImage: 'linear-gradient(transparent 28%, #000 42%)'}}>{Array.from({length: 7}, (_, i) => <Nuvem key={i} x={random(`nx${i}`) * 1100 - 260} y={((random(`ny${i}`) * 2600 + s * 2900 * (0.7 + i * 0.09)) % 2700) - 500} s={0.6 + random(`ns${i}`) * 0.7} o={0.92} />)}</AbsoluteFill>
			<Riscos t={t} v={2600} n={18} />
			<div style={{position: 'absolute', left: 450, top: 1500, width: 180, height: 700, background: 'linear-gradient(rgba(255,255,255,.95),rgba(255,201,6,.5) 35%,transparent)', filter: 'blur(26px)', transform: `scaleX(${1 + Math.sin(t * 50) * 0.08}) rotate(4deg)`}} />
			<Texto t={t} y={215} tam={172} linhas={[{p: [{w: 'E', t: 5.3}, {w: 'o', t: 5.39}, {w: 'chão', t: 5.47}]}, {p: [{w: 'fica', t: 6.05}, {w: 'pra', t: 6.33}, {w: 'trás!', t: 6.52, cor: AMARELO}]}]} />
			<Lata x={560 + Math.sin(t * 34) * 4} y={1120 + ir(t, 4.95, 5.7, 900, 0, fora) - ir(t, 6.6, 7.4, 0, 130)} rx={-14} ry={ir(t, 4.95, 7.3, -160, 14, fora)} rz={-9 + Math.sin(t * 5) * 2.5} escala={1.08} />
		</AbsoluteFill>
	);
};

// 4. Pista, onda, palco: três mundos em cortes diagonais
const Selo: React.FC<{t: number; em: number; x: number; y: number; rot: number; cor: string; children: React.ReactNode}> = ({t, em, x, y, rot, cor, children}) => {
	const s = mola(t, em, 11);
	return s <= 0 ? null : <div style={{position: 'absolute', left: x - 100, top: y - 100 + Math.sin(t * 2.4 + x) * 10, width: 200, height: 200, borderRadius: 48, background: '#fff', color: cor, display: 'grid', placeItems: 'center', transform: `scale(${s}) rotate(${rot * s}deg)`, boxShadow: '0 28px 60px rgba(0,0,0,.4)'}}>{children}</div>;
};
const Cena4: React.FC<{t: number}> = ({t}) => {
	const corte = (em: number) => ({w: ir(t, em - 0.16, em + 0.12, -30, 140)});
	const o = corte(8.12).w, p = corte(8.68).w;
	const clip = (w: number) => `polygon(0 0, ${w + 18}% 0, ${w - 18}% 100%, 0 100%)`;
	const bump = [7.5, 8.14, 8.7].reduce((a, x) => a + (t >= x ? Math.exp(-(t - x) * 7) * Math.sin((t - x) * 18) : 0), 0);
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: 'linear-gradient(#f0193c,#b30522)'}}>
				<svg width={1080} height={1920} style={{position: 'absolute'}}>
					<path d="M400 760 L680 760 L1500 1920 L-420 1920Z" fill="#23262d" />
					{Array.from({length: 13}, (_, i) => {
						const z = ((i / 13 + t * 1.1) % 1) ** 2.4, z2 = (((i + 0.5) / 13 + t * 1.1) % 1) ** 2.4;
						const y1 = 760 + z * 1160, y2 = 760 + Math.max(z, z2) * 1160, bx = (y: number, l: number) => (l < 0 ? 400 - ((y - 760) / 1160) * 820 : 680 + ((y - 760) / 1160) * 820);
						const e = (y: number) => 10 + ((y - 760) / 1160) * 130;
						return <g key={i}>{[-1, 1].map((l) => <path key={l} d={`M${bx(y1, l)} ${y1}L${bx(y2, l)} ${y2}l${l * e(y2)} 0L${bx(y1, l) + l * e(y1)} ${y1}Z`} fill="#fff" />)}<path d={`M${540 - 3 - z * 16} ${y1}H${540 + 3 + z * 16}L${540 + 3 + z2 * 16} ${y2}H${540 - 3 - z2 * 16}Z`} fill={AMARELO} /></g>;
					})}
				</svg>
			</AbsoluteFill>
			<AbsoluteFill style={{clipPath: clip(o), background: 'linear-gradient(#0a4fc4,#1fa3f0)'}}>
				<Sol x={540} y={860} r={280} />
				<svg width={1080} height={1920} style={{position: 'absolute'}}>
					{['#5cc4fb', '#1a7be0', '#0d4fb4', '#0a2f80'].map((c, i) => {
						const y = 960 + i * 190, d = Array.from({length: 28}, (_, k) => { const x = k * 40; return `${k ? 'L' : 'M'}${x} ${y + Math.sin(x / 130 + t * (6 - i) + i * 1.7) * (66 - i * 6)}`; }).join('');
						return <g key={c}><path d={d + 'V1920H0Z'} fill={c} /><path d={d} fill="none" stroke="#fff" strokeWidth={12} opacity={0.85 - i * 0.18} /></g>;
					})}
				</svg>
			</AbsoluteFill>
			<AbsoluteFill style={{clipPath: clip(p), background: 'linear-gradient(#0a1440,#1b2f86 60%,#0a1440)'}}>
				{[-34, -15, 6, 24, 40].map((a, i) => <div key={a} style={{position: 'absolute', left: 540 - 170 + (i - 2) * 190, top: -120, width: 340, height: 1900, transformOrigin: '50% 0', transform: `rotate(${a + Math.sin(t * 5 + i) * 11}deg)`, clipPath: 'polygon(46% 0,54% 0,100% 100%,0 100%)', background: `linear-gradient(${[AMARELO, VERMELHO, '#fff', AMARELO, VERMELHO][i]},transparent 85%)`, opacity: 0.62}} />)}
				<svg width={1080} height={520} style={{position: 'absolute', bottom: 0}}>{Array.from({length: 15}, (_, i) => { const x = i * 80 - 20, y = 210 + random(`pl${i}`) * 90 - Math.abs(Math.sin(t * 7.35 + i)) * 40; return <g key={i} fill="#040a22"><circle cx={x} cy={y} r={50} /><rect x={x - 66} y={y + 44} width={132} height={500} rx={50} />{i % 2 === 0 && <rect x={x + 34} y={y - 120} width={26} height={220} rx={13} transform={`rotate(12 ${x + 40} ${y})`} />}</g>; })}</svg>
			</AbsoluteFill>
			<Texto t={t} fim={8.0} y={200} linhas={[{p: [{w: 'Na', t: 7.42}, {w: 'pista', t: 7.54}]}]} tam={262} />
			<Texto t={t} fim={8.56} y={200} linhas={[{p: [{w: 'Na', t: 8.08}, {w: 'onda', t: 8.16}]}]} tam={262} />
			<Texto t={t} y={200} linhas={[{p: [{w: 'No', t: 8.64}, {w: 'palco', t: 8.74, cor: AMARELO}]}]} tam={262} />
			<Lata x={540} y={1090} rx={5} ry={ir(t, 7.0, 7.9, -120, 0, fora) + ir(t, 8.0, 8.4, 0, 180) + ir(t, 8.55, 8.95, 0, 180)} rz={bump * 7 + 4} escala={1.12 + bump * 0.05} />
			<Selo t={t} em={7.54} x={205} y={800} rot={-10} cor={VERMELHO}><Flag size={112} strokeWidth={2.4} fill={VERMELHO} /></Selo>
			<Selo t={t} em={8.16} x={885} y={930} rot={9} cor="#0f5fd0"><Waves size={118} strokeWidth={2.6} /></Selo>
			<Selo t={t} em={8.74} x={870} y={1440} rot={-8} cor={AZUL}><MicVocal size={112} strokeWidth={2.3} /></Selo>
		</AbsoluteFill>
	);
};

// 5. Estratosfera: silêncio, curva da Terra e o salto
const Cena5: React.FC<{t: number}> = ({t}) => {
	const cai = ir(t, 10.5, 12.1, 0, 1, Easing.in(Easing.quad));
	const e = ir(t, 9.2, 12.1, 0, 1, Easing.linear);
	return (
		<AbsoluteFill style={{background: 'linear-gradient(#01030c,#04103a 48%,#0b3a94 70%)'}}>
			{Array.from({length: 90}, (_, i) => { const r = 1 + random(`er${i}`) * 3; return <div key={i} style={{position: 'absolute', left: random(`ex${i}`) * 1080, top: random(`ey${i}`) * 1300 - e * 30, width: r * 2, height: r * 2, borderRadius: '50%', background: '#fff', opacity: (0.3 + random(`eo${i}`) * 0.7) * (0.7 + 0.3 * Math.sin(t * 6 + i))}} />; })}
			<div style={{position: 'absolute', left: 540 - 1900, top: 1370 - cai * 170, width: 3800, height: 3800, borderRadius: '50%', overflow: 'hidden', background: 'radial-gradient(circle at 50% 0,#9fdcff,#2f86e0 9%,#0f4fb0 26%,#08265e 45%)', boxShadow: '0 -14px 50px 10px #bfe8ff, 0 -60px 190px 40px rgba(60,150,255,.75)'}}>
				<div style={{position: 'absolute', left: 1360 - e * 60, top: 0, width: 1200, height: 700}}>{Array.from({length: 11}, (_, i) => <div key={i} style={{position: 'absolute', left: random(`tx${i}`) * 1000, top: 60 + random(`ty${i}`) * 430, width: 220 + random(`tw${i}`) * 260, height: 26 + random(`th${i}`) * 40, borderRadius: '50%', background: '#fff', opacity: 0.62, filter: 'blur(9px)', transform: `rotate(${-8 + random(`tr${i}`) * 14}deg)`}} />)}</div>
			</div>
			{cai > 0 && <AbsoluteFill style={{opacity: Math.min(1, cai * 3)}}><Riscos t={t} v={2800} sentido={-1} /></AbsoluteFill>}
			<Texto t={t} y={215} tam={130} linhas={[{p: [{w: 'E', t: 9.48}, {w: 'até', t: 9.56}, {w: 'num', t: 9.72}, {w: 'salto', t: 9.88}, {w: 'da', t: 10.33}]}, {tam: 164, p: [{w: 'estratosfera!', t: 10.46, cor: AMARELO}]}]} />
			<Lata x={560 + Math.sin(t * 2) * 14} y={interpolate(t, [9.2, 10.5], [1010, 960], lim) + cai * 210} rx={ir(t, 9.2, 10.4, -20, 12) - cai * 58} ry={ir(t, 9.1, 12, -60, 40, Easing.linear)} rz={ir(t, 9.2, 10.4, 26, 12) + cai * 168} escala={1.02 - cai * 0.16} />
			<div style={{position: 'absolute', right: 60, top: 1560, color: '#fff', textAlign: 'right', fontWeight: 700, fontSize: 40, lineHeight: 1.05, opacity: ir(t, 10.7, 10.95), textShadow: '0 2px 14px rgba(0,20,70,.8)'}}>Red Bull Stratos<br />14 de outubro de 2012</div>
		</AbsoluteFill>
	);
};

// 6. O "im" de impossível cai
const Cena6: React.FC<{t: number}> = ({t}) => {
	const v = ir(t, 12.78, 13.12, -30, 140);
	const q = Math.max(0, t - 12.62);
	const tacha = ir(t, 12.45, 12.6, 0, 1, fora);
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: 'linear-gradient(120deg,#e9ecf0,#b9c0ca)'}}><Riscos t={t} v={700} n={10} cor="#8d96a5" /></AbsoluteFill>
			<AbsoluteFill style={{clipPath: `polygon(0 0, ${v + 20}% 0, ${v - 20}% 100%, 0 100%)`, background: 'radial-gradient(circle at 50% 58%,#2360d8,#0b2f86 60%,#0a2466)'}}><Sol y={1120} r={430} /></AbsoluteFill>
			<Texto t={t} fim={12.92} y={210} tam={180} cor={AZUL} linhas={[{p: [{w: 'O', t: 12.06}]}, {tam: 214, p: [{t: 12.18, w: <><span style={{display: 'inline-block', color: VERMELHO, position: 'relative', transformOrigin: '0 100%', transform: `translate(${-q * 60}px,${2600 * q * q}px) rotate(${-q * 190}deg)`}}>im<span style={{position: 'absolute', left: '-6%', top: '46%', height: 22, width: `${112 * tacha}%`, background: AZUL, transform: 'rotate(-8deg)'}} /></span>possível?</>}]}]} />
			<Texto t={t} y={210} tam={250} linhas={[{p: [{w: 'Virou', t: 12.98}]}, {tam: 310, p: [{w: 'treino.', t: 13.26, cor: AMARELO}]}]} />
			<Lata x={540} y={1190} rx={6} ry={ir(t, 11.8, 12.6, -70, -14, fora) + ir(t, 12.72, 13.4, 0, 374)} rz={-7 + ir(t, 12.72, 13.3, 0, 13)} escala={1.12 + Math.sin(ir(t, 12.72, 13.3) * Math.PI) * 0.1} />
		</AbsoluteFill>
	);
};

const Pena: React.FC<{x: number; y: number; g: number; s: number}> = ({x, y, g, s}) => (
	<svg viewBox="-60 0 120 300" width={120 * s} height={300 * s} style={{position: 'absolute', left: x, top: y, transform: `rotate(${g}deg)`, filter: 'drop-shadow(0 14px 14px rgba(10,30,80,.3))'}}>
		<path d="M0 290 C-60 220 -56 70 -8 6 C40 40 54 190 0 290Z" fill="#fff" /><path d="M-4 8 C6 90 4 200 0 300" stroke="#a9b7d2" strokeWidth={4} fill="none" />
		<path d="M0 90L-36 60M2 130L-44 98M2 170L-42 140M4 100L32 76M4 140L38 114M3 180L36 156" stroke="#d3dcec" strokeWidth={3} />
	</svg>
);

// 7. As asas abrem; a lata voa; assinatura no último golpe da trilha
const Cena7: React.FC<{t: number}> = ({t}) => {
	const a = T.asas;
	const abre = t < a - 0.12 ? 0 : spring({frame: (t - a + 0.12) * 30, fps: 30, config: {damping: 11, stiffness: 120, mass: 0.8}});
	const bate = t > a ? Math.sin((t - a) * 10.1) * 0.75 * ir(t, a, a + 0.5) : 0;
	const voa = ir(t, 17.75, 18.55, 0, 1, Easing.bezier(0.6, -0.25, 0.9, 0.5));
	const L = T.logo - 0.1, l = mola(t, L, 13), tr = t > T.logo ? Math.exp(-(t - T.logo) * 8) * Math.sin(t * 90) * 12 : 0;
	const fim = ir(t, 18.35, 18.75);
	return (
		<AbsoluteFill>
			<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 63%,#2a6fe6,#0c3796 48%,#07194a)'}} />
			<div style={{position: 'absolute', left: 540, top: 1220, width: 0, height: 0, opacity: ir(t, a - 0.1, a + 0.25) * (1 - fim)}}>
				{Array.from({length: 16}, (_, i) => <div key={i} style={{position: 'absolute', left: -110, top: -1700, width: 220, height: 1700, transformOrigin: '50% 100%', transform: `rotate(${i * 22.5 + t * 9}deg)`, clipPath: 'polygon(0 0,100% 0,50% 100%)', background: 'linear-gradient(transparent,rgba(255,214,70,.35))'}} />)}
			</div>
			<Sol y={1220} r={300 + ir(t, a - 0.05, a + 0.35, 0, 110, fora) + Math.sin(t * 3) * 6} brilho={0.65} />
			<Texto t={t} fim={18.2} y={170} tam={190} linhas={[{p: [{w: 'Red', t: 14.25}, {w: 'Bull', t: 14.52}]}, {p: [{w: 'te', t: 15.05}, {w: 'dá', t: 15.17}, {w: 'asas!', t: 15.36, cor: AMARELO}]}]} />
			<Lata x={540} y={1265 + ir(t, 13.9, 14.6, 260, 0, fora) - bate * 26 + Math.sin(t * 2.2) * 10 - voa * 2300} rx={5 - voa * 22} ry={ir(t, 13.9, 15.2, -200, 0, fora) + Math.sin(t * 1.6) * 7} rz={Math.sin(t * 1.9) * 2.5} escala={0.83 + (abre - 0) * 0.02 - Math.exp(-Math.max(0, t - a) * 6) * (t > a ? 0.06 : 0)} asas={abre * 0.999} bate={bate} />
			<AbsoluteFill style={{background: 'linear-gradient(160deg,#ffffff,#dfe4ea)', clipPath: `circle(${fim * 1500}px at 540px 960px)`}}>
				<svg width={1080} height={1920} style={{position: 'absolute'}}><path d="M0 0H1080V210L0 420Z" fill="#0b2f86" /><path d="M0 1920H1080V1500L0 1710Z" fill="#0b2f86" /><path d="M0 420L1080 210V228L0 438ZM0 1692L1080 1482V1500L0 1710Z" fill={AMARELO} /></svg>
				<div style={{position: 'absolute', inset: 0, opacity: Math.min(1, l * 3), transform: `translateX(${tr}px) scale(${1.7 - 0.7 * l + ir(t, 19, 20.8, 0, 0.03, Easing.linear)})`}}>
					<Sol y={820} r={176} brilho={0.3} />
					<Img src={staticFile('touro.png')} style={{position: 'absolute', width: 440, left: 116, top: 750}} />
					<Img src={staticFile('touro.png')} style={{position: 'absolute', width: 440, left: 524, top: 750, transform: 'scaleX(-1)'}} />
					<div style={{position: 'absolute', left: 0, right: 0, top: 985, textAlign: 'center', fontFamily: 'Jost', fontWeight: 800, fontSize: 210, lineHeight: 1, letterSpacing: -5, color: VERMELHO}}>Red Bull</div>
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 1225, textAlign: 'center', fontWeight: 900, fontStyle: 'italic', fontSize: 112, color: AZUL, textTransform: 'uppercase', opacity: ir(t, 19.05, 19.25), transform: `translateY(${ir(t, 19.05, 19.35, 50, 0, fora)}px)`}}>Te dá asas</div>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 150, textAlign: 'center', color: '#b9c9ec', fontSize: 32, fontWeight: 700, opacity: ir(t, 19.3, 19.6)}}>Comercial conceito, não oficial</div>
			</AbsoluteFill>
			{t > a && Array.from({length: 7}, (_, i) => {
				const n = t - (i < 4 ? a + i * 0.2 : 18.1 + (i - 4) * 0.12);
				return n < 0 ? null : <Pena key={i} s={0.42 + random(`ps${i}`) * 0.4} x={[90, 820, 240, 700, -10, 930, 60][i] + Math.sin(n * 2.6 + i) * 70} y={(i < 4 ? 620 : -330) + n * (i < 4 ? 330 : 520)} g={Math.sin(n * 2.6 + i + 1) * 42 + i * 25} />;
			})}
		</AbsoluteFill>
	);
};

// ——— Whip-pan: quase sempre a câmera SOBE (conteúdo desce); depois do salto ela cai ———
const CENAS = [Cena1, Cena2, Cena3, Cena4, Cena5, Cena6, Cena7];
const DIR: [number, number][] = [[-1, 0], [0, 1], [0, 1], [0, 1], [0, -1], [0, 1]];
const M = 0.2;
const curva = Easing.bezier(0.75, 0, 0.2, 1);

export const RedBull: React.FC = () => <ComTexturas><Filme /></ComTexturas>;

const Filme: React.FC = () => {
	const t = useCurrentFrame() / 30;
	return (
		<AbsoluteFill style={{background: NOITE, fontFamily: '"Barlow Condensed", sans-serif', overflow: 'hidden'}}>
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
			<Altimetro t={t} />
			<Audio src={staticFile('audio/voz.wav')} volume={1} />
			<Audio src={staticFile('audio/musica.mp3')} volume={(f) => interpolate(f / 30, [0, 4.2, 4.27, 5.0, 5.3, 16.1, 16.5], [0.7, 0.7, 0.75, 0.75, 0.27, 0.27, 0.75], lim)} />
			<Audio src={staticFile('audio/efeitos.wav')} volume={0.55} />
		</AbsoluteFill>
	);
};
