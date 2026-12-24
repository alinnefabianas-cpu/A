import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, random, spring, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import {siInstagram} from 'simple-icons';
import {AudioLines, Check, Palette, Scissors, Sparkles, TrendingDown, TrendingUp} from 'lucide-react';
import {Celular, H, W} from './Celular';
import {AZUL, CLARO, Gato, Logo, Pata, VIVO} from './Mascote';
import T from './tempo.json';

export const lim = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ir = (t: number, a: number, b: number, de = 0, ate = 1, e = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [de, ate], {...lim, easing: e});
export const mola = (t: number, em: number, damping = 13) => (t < em ? 0 : spring({frame: (t - em) * 30, fps: 30, config: {damping, stiffness: 190, mass: 0.7}}));
export const fora = Easing.out(Easing.cubic);
export const pulso = (t: number) => Math.exp(-(t % 0.5) * 9);

type P = {w: React.ReactNode; t: number; cor?: string};
export const Texto: React.FC<{t: number; linhas: {p: P[]; tam?: number}[]; cor?: string; fim?: number; y: number; tam?: number}> = ({t, linhas, cor = AZUL, fim = 99, y, tam = 130}) => {
	const f = ir(t, fim - 0.05, fim + 0.13);
	if (f >= 1) return null;
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontWeight: 900, lineHeight: 1.0, letterSpacing: '-0.035em', color: cor, opacity: 1 - f, filter: f > 0 ? `blur(${f * 16}px)` : undefined, transform: `translateY(${-f * 30}px)`}}>
			{linhas.map((l, i) => (
				<div key={i} style={{whiteSpace: 'nowrap', fontSize: l.tam ?? tam}}>
					{l.p.map((p, j) => {
						const a = ir(t, p.t - 0.08, p.t + 0.16, 0, 1, fora);
						return <span key={j} style={{display: 'inline-block', marginRight: j < l.p.length - 1 ? '0.22em' : 0, color: p.cor, opacity: a, filter: a < 1 ? `blur(${(1 - a) * 14}px)` : undefined, transform: `translateY(${(1 - a) * 40}px) scale(${0.9 + a * 0.1})`}}>{p.w}</span>;
					})}
				</div>
			))}
		</div>
	);
};

// ——— Fundos: papel com grão (da logo), azul da marca ———
const Grao: React.FC<{o: number}> = ({o}) => <AbsoluteFill style={{backgroundImage: `url(${staticFile('grao.png')})`, backgroundSize: 512, mixBlendMode: 'multiply', opacity: o}} />;
export const FundoPapel = () => <AbsoluteFill style={{background: '#fff'}}><Grao o={1} /></AbsoluteFill>;
export const FundoAzul: React.FC<{t: number; y?: number}> = ({t, y = 55}) => (
	<AbsoluteFill style={{background: `radial-gradient(circle at 50% ${y}%, #3355d8, ${AZUL} 55%, #13246f)`}}>
		{Array.from({length: 26}, (_, i) => {
			const r = 4 + random(`r${i}`) * 9, py = (random(`y${i}`) * 2000 - t * (30 + r * 8) + 6000) % 2000;
			return <div key={i} style={{position: 'absolute', left: random(`x${i}`) * 1080 + Math.sin(t + i) * 14, top: py - 40, width: r, height: r, borderRadius: '50%', background: '#fff', opacity: 0.1 + random(`o${i}`) * 0.3}} />;
		})}
	</AbsoluteFill>
);
const Pos: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => <div style={{position: 'absolute', left: x - W / 2, top: y - H / 2, perspective: 2200}}>{children}</div>;
export const Pilula: React.FC<{t: number; em: number; x: number; y: number; icone: React.ReactNode; children: React.ReactNode; escura?: boolean}> = ({t, em, x, y, icone, children, escura}) => {
	const s = mola(t, em);
	return s <= 0 ? null : (
		<div style={{position: 'absolute', left: x, top: y, transform: `scale(${s}) rotate(${(1 - s) * -10 + Math.sin(t * 2.4) * 1.2}deg)`, display: 'flex', alignItems: 'center', gap: 18, background: escura ? AZUL : '#fff', color: escura ? '#fff' : AZUL, borderRadius: 60, padding: '16px 36px 16px 16px', fontSize: 40, fontWeight: 900, letterSpacing: -1, boxShadow: '0 22px 50px rgba(15,28,90,.32)', whiteSpace: 'nowrap'}}>
			<div style={{width: 64, height: 64, borderRadius: 32, background: escura ? '#fff' : AZUL, color: escura ? AZUL : '#fff', display: 'grid', placeItems: 'center'}}>{icone}</div>{children}
		</div>
	);
};

// ——— O "vídeo" dentro do vídeo: estrelado pelo próprio gato ———
const VideoBruto: React.FC<{t: number}> = ({t}) => (
	<div style={{position: 'absolute', inset: 0, background: '#15171b'}}>
		<div style={{position: 'absolute', left: 0, right: 0, top: 320, height: 262, background: 'linear-gradient(#a7abb1,#8b9097)', overflow: 'hidden', transform: `translate(${Math.sin(t * 7) * 3}px,${Math.cos(t * 6) * 3}px) rotate(1.6deg) scale(1.04)`}}>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 62, background: '#6f747b'}} />
			<Gato t={0} largura={118} cinza style={{position: 'absolute', left: 285, top: 118}} />
		</div>
		<div style={{position: 'absolute', left: 34, top: 270, color: '#9da2a9', fontSize: 24, fontWeight: 700}}>VID_0042.mov</div>
		<div style={{position: 'absolute', left: 34, right: 34, top: 640, height: 6, borderRadius: 3, background: '#3a3d43'}}><div style={{width: `${6 + t * 2}%`, height: 6, borderRadius: 3, background: '#9da2a9'}} /></div>
		<div style={{position: 'absolute', right: 34, top: 656, color: '#9da2a9', fontSize: 22, fontWeight: 700}}>0:0{Math.floor(t)} / 7:48</div>
	</div>
);
export const Paisagem: React.FC<{t: number; cinza?: boolean; w: number; h: number; zoom?: number; gato?: number}> = ({t, cinza, w, h, zoom = 1, gato = 0.72}) => (
	<div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, overflow: 'hidden', background: cinza ? 'linear-gradient(#c3c6ca,#a5a9af)' : `linear-gradient(#5f86ff,${VIVO} 40%,#a9c0ff)`}}>
		<div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '50% 62%'}}>
			<div style={{position: 'absolute', left: w * 0.5 - w * 0.36, top: h * 0.2, width: w * 0.72, height: w * 0.72, borderRadius: '50%', background: cinza ? '#d2d4d7' : '#fff', opacity: cinza ? 1 : 0.95}} />
			<svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: h * 0.36}}>
				<path d="M0 14C20 2 34 4 52 13S84 20 100 8V40H0Z" fill={cinza ? '#8f949b' : '#2747c9'} /><path d="M0 26C24 16 44 20 62 25S88 28 100 20V40H0Z" fill={cinza ? '#777c84' : AZUL} />
			</svg>
			<Gato t={t} largura={w * gato} cinza={cinza} contorno={cinza ? undefined : '#fff'} lambe={cinza ? 0 : pulso(t)} style={{position: 'absolute', left: w * (0.5 - gato / 2), bottom: h * 0.1}} />
		</div>
	</div>
);
const VideoPronto: React.FC<{t: number; legenda?: React.ReactNode; barra: number}> = ({t, legenda, barra}) => (
	<div style={{position: 'absolute', inset: 0}}>
		<Paisagem t={t} w={452} h={952} zoom={1.02 + pulso(t) * 0.05 + (Math.floor(t) % 2) * 0.14} gato={0.84} />
		<div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center'}}>{legenda}</div>
		<div style={{position: 'absolute', left: 30, right: 30, bottom: 46, height: 9, borderRadius: 5, background: 'rgba(255,255,255,.35)'}}><div style={{width: `${barra * 100}%`, height: 9, borderRadius: 5, background: '#fff'}} /><div style={{position: 'absolute', left: `${barra * 100}%`, top: -7, width: 23, height: 23, marginLeft: -11, borderRadius: 12, background: '#fff'}} /></div>
	</div>
);
/** Cartão com curva de retenção */
const Curva: React.FC<{t: number; em: number; x: number; y: number; p: number; boa?: boolean}> = ({t, em, x, y, p, boa}) => {
	const s = mola(t, em);
	const d = boa ? 'M10 46C60 40 90 52 140 44S230 38 300 34S390 26 430 22' : 'M10 24C40 26 56 34 80 90S130 168 190 176S340 186 430 188';
	return s <= 0 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: 500, height: 320, borderRadius: 36, background: '#fff', transform: `scale(${s}) rotate(${boa ? 4 : -5}deg)`, boxShadow: '0 30px 70px rgba(15,28,90,.35)', padding: 30, color: boa ? AZUL : '#5c626b', boxSizing: 'border-box'}}>
			<div style={{fontSize: 32, fontWeight: 900, display: 'flex', gap: 12, alignItems: 'center'}}>{boa ? <TrendingUp size={38} strokeWidth={3} /> : <TrendingDown size={38} strokeWidth={3} />}Quem ficou assistindo</div>
			<svg viewBox="0 0 440 200" width={440} height={200} style={{overflow: 'visible', marginTop: 6}}>
				{[50, 100, 150].map((g) => <path key={g} d={`M0 ${g}H440`} stroke="#e4e8f3" strokeWidth={3} />)}
				<path d={d} pathLength={1} strokeDasharray={`${p} 2`} stroke={boa ? VIVO : '#5c626b'} strokeWidth={13} strokeLinecap="round" fill="none" />
			</svg>
		</div>
	);
};

// ——— Cenas ———
const Cena1: React.FC<{t: number}> = ({t}) => {
	const e = mola(t, -0.15, 15), some = ir(t, 2.62, 3.05, 0, 1, Easing.in(Easing.cubic));
	return (
		<AbsoluteFill style={{background: 'linear-gradient(#e6e7e8,#c9cccf)'}}><Grao o={1} />
			<Pos x={540} y={1130 + (1 - e) * 1100}>
				<Celular ry={ir(t, 0, 3, -26, 10) + Math.sin(t * 2) * 3} rx={6} rz={ir(t, 0, 1.6, 9, -3)} escala={1.1} brilho={ir(t, 0.2, 3, -0.5, 0.7)} sombra="rgba(20,25,45,.32)">
					<div style={{position: 'absolute', inset: 0, transform: `translateY(${-some * 960}px)`}}><VideoBruto t={t} /></div>
					<div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - some) * 960}px)`, background: '#2b2e34', display: 'grid', placeItems: 'center', color: '#8b9097', fontSize: 34, fontWeight: 800}}>próximo vídeo</div>
				</Celular>
			</Pos>
			<Texto t={t} fim={1.5} y={230} tam={148} cor="#33373e" linhas={[{p: [{w: 'Gravou', t: 0.22}]}, {p: [{w: 'um', t: 0.68}, {w: 'vídeo', t: 0.82}]}]} />
			<Texto t={t} y={215} tam={122} cor="#33373e" linhas={[{p: [{w: 'e', t: 1.6}, {w: 'ninguém', t: 1.68, cor: AZUL}]}, {p: [{w: 'assiste', t: 1.96}]}, {p: [{w: 'até', t: 2.5}, {w: 'o', t: 2.62}, {w: 'fim?', t: 2.72}]}]} />
			<Curva t={t} em={1.68} x={60} y={1390} p={ir(t, 1.8, 2.8, 0, 1, Easing.linear)} />
		</AbsoluteFill>
	);
};

const Cena2: React.FC<{t: number}> = ({t}) => {
	const s = mola(t, 3.62, 11);
	return (
		<AbsoluteFill><FundoAzul t={t} y={66} />
			<div style={{position: 'absolute', left: 540 - 430, top: 950, width: 860, height: 860, borderRadius: '50%', background: CLARO, opacity: 0.16, transform: `scale(${s * (1 + pulso(t) * 0.03)})`}} />
			<Gato t={t} largura={860} contorno="#fff" lambe={Math.max(0, Math.sin((t - 4) * 4)) * 0.6} style={{position: 'absolute', left: 120, top: 930 + (1 - s) * 1000, transform: `scale(${1 + (1 - s) * 0.1},${1 - (1 - s) * 0.12 + pulso(t) * 0.012})`, transformOrigin: '50% 100%'}} />
			<Texto t={t} fim={4.4} y={390} tam={230} cor="#fff" linhas={[{p: [{w: 'Calma.', t: 3.7}]}]} />
			<Texto t={t} y={270} tam={170} cor="#fff" linhas={[{p: [{w: 'Deixa', t: 4.46}]}, {tam: 250, p: [{w: 'comigo!', t: 4.7}]}]} />
		</AbsoluteFill>
	);
};

// Timeline: a tesoura marca, a patinha derruba o que sobra
type Clipe = {x: number; w: number; n: string; sobra?: boolean};
const CLIPES: Clipe[] = [{x: 0, w: 215, n: 'gancho'}, {x: 215, w: 170, n: 'ééé...', sobra: true}, {x: 385, w: 190, n: 'melhor take'}, {x: 575, w: 200, n: 'silêncio', sobra: true}, {x: 775, w: 185, n: 'erro', sobra: true}];
const Cena3: React.FC<{t: number}> = ({t}) => {
	const pt = T.patada, k = Math.max(0, t - pt - 0.04);
	const junta = ir(t, 7.75, 8.05, 0, 1, fora);
	const px = t < pt - 0.25 ? 1500 : interpolate(t, [pt - 0.25, pt - 0.02, pt + 0.22, pt + 0.6], [1500, 1010, 150, -700], {...lim, easing: Easing.inOut(Easing.quad)});
	return (
		<AbsoluteFill><FundoPapel />
			<Texto t={t} y={205} tam={140} linhas={[{p: [{w: 'Eu', t: 6.18}, {w: 'corto', t: 6.4, cor: VIVO}]}, {p: [{w: 'o', t: 6.7}, {w: 'que', t: 6.76}, {w: 'sobra', t: 6.82}]}]} />
			<div style={{position: 'absolute', left: 60, top: 620, width: 960, perspective: 1800}}>
				<div style={{transform: `rotateX(${ir(t, 5.8, 6.7, 24, 9, fora)}deg) rotateZ(${ir(t, 5.8, 7, -5, -2, fora)}deg)`, transformStyle: 'preserve-3d'}}>
					<div style={{position: 'relative', margin: '0 auto', width: 760, height: 430, borderRadius: 34, overflow: 'hidden', border: `12px solid ${AZUL}`, boxShadow: '0 40px 80px rgba(15,28,90,.3)', background: '#a5a9af'}}><Paisagem t={t} cinza w={760} h={430} gato={0.4} /></div>
					<div style={{marginTop: 40, height: 520, borderRadius: 40, background: AZUL, boxShadow: '0 40px 80px rgba(15,28,90,.35)', position: 'relative'}}>
						<div style={{position: 'absolute', left: 0, right: 0, top: 34, height: 26, display: 'flex', justifyContent: 'space-between', padding: '0 34px'}}>{Array.from({length: 25}, (_, i) => <div key={i} style={{width: 5, height: i % 4 ? 14 : 26, background: '#8fa4ee', borderRadius: 3}} />)}</div>
						{CLIPES.map((c, i) => {
							const cortado = t > T.tesoura[Math.min(2, i >> 1)] + 0.02;
							const gap = cortado ? 7 : 1;
							let tr = '', op = 1;
							if (c.sobra && k > 0) {
								const kk = Math.max(0, k - (900 - c.x) / 5200);
								tr = `translate(${-kk * 520}px,${kk * kk * 3400 - kk * 330}px) rotate(${-kk * (120 + i * 60)}deg)`; op = kk > 0.9 ? 0 : 1;
							}
							const x = !c.sobra ? (i === 2 ? c.x - junta * 170 : c.x) : c.x;
							const w = c.w + (!c.sobra ? junta * (i === 0 ? 215 : 292) : 0);
							const xx = i === 2 ? x + junta * 215 : x;
							return (
								<div key={i} style={{position: 'absolute', left: 0, top: 0, transform: tr, opacity: op, transformOrigin: `${c.x + 80}px 170px`, zIndex: c.sobra ? 3 : 1}}>
									<div style={{position: 'absolute', left: xx + gap, top: 92, width: w - gap * 2, height: 150, borderRadius: 18, background: c.sobra ? '#c9ced6' : '#fff', color: c.sobra ? '#5c626b' : AZUL, fontSize: 39, lineHeight: 0.95, fontWeight: 900, display: 'grid', placeItems: 'center', textAlign: 'center', letterSpacing: -1.5, padding: '0 8px', boxSizing: 'border-box', overflow: 'hidden'}}>{c.n}</div>
									<div style={{position: 'absolute', left: xx + gap, top: 262, width: w - gap * 2, height: 100, borderRadius: 18, background: c.sobra ? '#7f8894' : VIVO, display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', overflow: 'hidden'}}>{Array.from({length: Math.round(w / 15)}, (_, q) => <div key={q} style={{width: 6, borderRadius: 3, background: '#fff', height: c.n === 'silêncio' ? 6 : 14 + random(`${i}${q}`) * 60}} />)}</div>
								</div>
							);
						})}
						<div style={{position: 'absolute', left: 7, top: 382, width: 946, height: 84, borderRadius: 18, background: 'rgba(255,255,255,.14)'}} />
						{T.tesoura.map((c, i) => {
							const u = ir(t, c - 0.12, c, 0, 1, fora), o = u * (1 - ir(t, c + 0.12, c + 0.24));
							const x = [215, 385, 575][i];
							return o > 0 ? <div key={c} style={{position: 'absolute', left: x - 5, top: 70, width: 10, height: 320, background: '#fff', opacity: o, boxShadow: '0 0 30px #fff'}}><div style={{position: 'absolute', left: -56, top: -124, width: 122, height: 122, borderRadius: 40, background: '#fff', color: AZUL, display: 'grid', placeItems: 'center', transform: `rotate(${90 + (1 - u) * 40}deg)`, boxShadow: '0 14px 30px rgba(0,0,0,.3)'}}><Scissors size={72} strokeWidth={2.8} /></div></div> : null;
						})}
					</div>
				</div>
			</div>
			{px < 1500 && px > -700 && <Pata x={px} y={1290} giro={-42 + ir(t, pt - 0.2, pt + 0.3, 14, -20)} escala={1.05} />}
		</AbsoluteFill>
	);
};

const Cena4: React.FC<{t: number}> = ({t}) => {
	const w = ir(t, 9.0, 9.6, 0, 100);
	return (
		<AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(#d3d6d9,#aeb3b9)'}} />
			<AbsoluteFill style={{clipPath: `inset(0 ${100 - w}% 0 0)`}}><FundoAzul t={t} /></AbsoluteFill>
			<Texto t={t} y={215} tam={170} cor={w > 50 ? '#fff' : '#33373e'} linhas={[{p: [{w: 'Acerto', t: 8.62}]}, {p: [{w: 'a', t: 8.95}, {w: 'cor', t: 9.08}]}]} />
			<div style={{position: 'absolute', left: 140, top: 640, width: 800, height: 900, borderRadius: 60, overflow: 'hidden', border: '14px solid #fff', boxShadow: '0 50px 100px rgba(10,20,70,.4)', transform: `rotate(${ir(t, 8.3, 9.4, 5, -2, fora)}deg) scale(${1 + pulso(t) * 0.012})`}}>
				<Paisagem t={t} cinza w={800} h={900} gato={0.74} />
				<div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - w}% 0 0)`}}><Paisagem t={t} w={800} h={900} gato={0.74} /></div>
				<div style={{position: 'absolute', left: `${w}%`, top: 0, bottom: 0, width: 12, marginLeft: -6, background: '#fff', boxShadow: '0 0 40px rgba(255,255,255,.9)', opacity: w > 0 && w < 100 ? 1 : 0}} />
			</div>
			<div style={{position: 'absolute', left: 250, top: 1455, width: 580, borderRadius: 40, background: '#fff', padding: '30px 36px', boxSizing: 'border-box', boxShadow: '0 30px 70px rgba(10,20,70,.4)', transform: `scale(${mola(t, 8.55)})`}}>
				{[0.9, 0.7, 0.82].map((v, i) => { const p = 0.2 + (v - 0.2) * ir(t, 8.95 + i * 0.08, 9.45 + i * 0.08); return <div key={i} style={{position: 'relative', height: 16, borderRadius: 8, background: `linear-gradient(90deg,#c9ced6,${[VIVO, AZUL, '#7d9bff'][i]})`, margin: '20px 0'}}><div style={{position: 'absolute', left: `${p * 100}%`, top: -14, width: 44, height: 44, marginLeft: -22, borderRadius: 22, background: '#fff', border: `9px solid ${AZUL}`, boxSizing: 'border-box'}} /></div>; })}
			</div>
			<Pilula t={t} em={9.1} x={80} y={600} icone={<Palette size={38} />}>cor da marca</Pilula>
		</AbsoluteFill>
	);
};

const Cena5: React.FC<{t: number}> = ({t}) => {
	const l = ir(t, 10.5, 10.95, -0.1, 1.15);
	return (
		<AbsoluteFill><FundoPapel />
			<Texto t={t} y={215} tam={170} linhas={[{p: [{w: 'Limpo', t: 10.13}]}, {p: [{w: 'o', t: 10.44}, {w: 'som', t: 10.55, cor: VIVO}]}]} />
			<div style={{position: 'absolute', left: 0, top: 700, width: 1080, height: 760, display: 'flex', alignItems: 'center', justifyContent: 'space-evenly', padding: '0 30px', boxSizing: 'border-box'}}>
				{Array.from({length: 30}, (_, i) => {
					const u = i / 29, limpo = ir(l - u, -0.06, 0.06);
					const sujo = 120 + random(`s${i}-${Math.floor(t * 20)}`) * 560;
					const bom = 60 + (0.5 + 0.5 * Math.sin(u * 12 - t * 9)) * 420 * (0.35 + 0.65 * Math.sin(u * Math.PI)) * (0.85 + pulso(t) * 0.2);
					return <div key={i} style={{width: 20, borderRadius: 10, height: sujo + (bom - sujo) * limpo, background: limpo > 0.5 ? (i % 3 ? AZUL : VIVO) : '#a9aeb5', transform: `translateY(${(1 - limpo) * (random(`j${i}-${Math.floor(t * 20)}`) - 0.5) * 90}px)`}} />;
				})}
			</div>
			<Pilula t={t} em={10.78} x={330} y={1500} escura icone={<AudioLines size={38} />}>sem ruído</Pilula>
		</AbsoluteFill>
	);
};

// Legenda viva: a caixa pula de palavra em palavra
const PAL = [{w: 'coloco', t: 11.68}, {w: 'legenda', t: 12.02}, {w: 'no', t: 12.49}, {w: 'ritmo', t: 12.61}, {w: 'certo!', t: 13.01}];
const Cena6: React.FC<{t: number}> = ({t}) => {
	const at = PAL.filter((p) => t >= p.t - 0.04).length - 1;
	const golpe = PAL.reduce((a, p) => a + (t >= p.t ? Math.exp(-(t - p.t) * 8) * Math.sin((t - p.t) * 20) : 0), 0);
	const palavra = (i: number) => {
		const p = PAL[i], a = ir(t, p.t - 0.09, p.t + 0.1, 0, 1, fora), on = i === at;
		return <span key={i} style={{display: 'inline-block', padding: '0 0.16em 0.04em', margin: '0 0.02em', borderRadius: '0.24em', background: on ? '#fff' : 'transparent', color: on ? AZUL : '#fff', opacity: a, transform: `translateY(${(1 - a) * 50}px) scale(${on ? 1.05 + golpe * 0.06 : 1}) rotate(${on ? -2 : 0}deg)`}}>{p.w}</span>;
	};
	return (
		<AbsoluteFill><FundoAzul t={t} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', color: '#fff', fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1.12, whiteSpace: 'nowrap'}}>
				<div style={{fontSize: 128}}><span style={{opacity: ir(t, 11.56, 11.7)}}>E </span>{palavra(0)}</div>
				<div style={{fontSize: 172}}>{palavra(1)}</div>
				<div style={{fontSize: 118}}>{[2, 3, 4].map(palavra)}</div>
			</div>
			<Pos x={540} y={1270}>
				<Celular ry={Math.sin((t - 11.3) * 2) * 14 + golpe * 5} rx={5} rz={golpe * 2.5} escala={1.02 + golpe * 0.025} brilho={ir(t, 11.6, 14, -0.6, 0.8)} sombra="rgba(5,12,50,.5)">
					<VideoPronto t={t} barra={ir(t, 11.4, 14, 0.1, 0.5, Easing.linear)} legenda={at >= 0 ? <span style={{display: 'inline-block', background: AZUL, color: '#fff', borderRadius: 18, padding: '4px 24px 8px', fontSize: 62, fontWeight: 900, letterSpacing: -2, transform: `rotate(-3deg) scale(${1 + golpe * 0.12})`}}>{PAL[at].w}</span> : null} />
				</Celular>
			</Pos>
		</AbsoluteFill>
	);
};

export const Brilho: React.FC<{x: number; y: number; s: number; cor?: string}> = ({x, y, s, cor = VIVO}) => <svg viewBox="-50 -50 100 100" width={100} height={100} style={{position: 'absolute', left: x - 50, top: y - 50, transform: `scale(${s})`, overflow: 'visible'}}><path d="M0 -50C6 -12 12 -6 50 0C12 6 6 12 0 50C-6 12 -12 6 -50 0C-12 -6 -6 -12 0 -50Z" fill={cor} /></svg>;
const Cena7: React.FC<{t: number}> = ({t}) => {
	const lam = T.lambidas.reduce((a, l) => a + (t >= l - 0.16 && t < l + 0.34 ? Math.sin(((t - l + 0.16) / 0.5) * Math.PI) : 0), 0);
	const pr = ir(t, 14.9, 17.05, 0, 100, Easing.linear);
	const z = ir(t, 15.45, 16.1);
	return (
		<AbsoluteFill><FundoPapel />
			<div style={{position: 'absolute', left: 90, top: 780, width: 900, height: 900, borderRadius: '50%', background: CLARO}} />
			<Texto t={t} fim={15.5} y={225} tam={150} linhas={[{p: [{w: 'Aí', t: 14.2}, {w: 'vem', t: 14.4}, {w: 'o', t: 14.58}]}, {p: [{w: 'toque', t: 14.68}, {w: 'final...', t: 14.92, cor: VIVO}]}]} />
			<Texto t={t} y={205} tam={116} linhas={[{p: [{w: 'aquela', t: 15.62}]}, {tam: 200, p: [{w: 'lambida', t: 15.86, cor: VIVO}]}, {p: [{w: 'de', t: 16.66}, {w: 'capricho', t: 16.79}]}]} />
			<div style={{position: 'absolute', inset: 0, transform: `scale(${1 + z * 0.08})`, transformOrigin: '50% 62%'}}>
				<Gato t={t} largura={880} lambe={lam} contorno="#fff" style={{position: 'absolute', left: 105, top: 815 + (1 - mola(t, 13.85)) * 300}} />
				{T.lambidas.flatMap((l, i) => [0, 1, 2].map((j) => {
					const k = t - l; if (k < 0 || k > 0.7) return null;
					const a = random(`ba${i}${j}`) * 6.28;
					return <Brilho key={`${i}${j}`} x={650 + Math.cos(a) * (170 + k * 300)} y={1230 + Math.sin(a) * (150 + k * 260)} s={Math.sin((k / 0.7) * Math.PI) * (0.7 + random(`bs${i}${j}`))} cor={j % 2 ? AZUL : VIVO} />;
				}))}
			</div>
			<div style={{position: 'absolute', left: 190, top: 1610, width: 700, borderRadius: 44, background: AZUL, color: '#fff', padding: '26px 36px 32px', boxSizing: 'border-box', transform: `scale(${mola(t, 14.75)})`, boxShadow: '0 30px 70px rgba(15,28,90,.4)'}}>
				<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 40, fontWeight: 900}}><span style={{display: 'flex', gap: 14, alignItems: 'center'}}>{pr >= 100 ? <Check size={42} strokeWidth={4} /> : <Sparkles size={40} />}{pr >= 100 ? 'Finalizado' : 'Dando capricho'}</span><span>{Math.round(pr)}%</span></div>
				<div style={{height: 20, borderRadius: 10, background: 'rgba(255,255,255,.22)', marginTop: 18}}><div style={{width: `${pr}%`, height: 20, borderRadius: 10, background: '#fff'}} /></div>
			</div>
		</AbsoluteFill>
	);
};

const Cena8: React.FC<{t: number}> = ({t}) => (
	<AbsoluteFill><FundoAzul t={t} />
		<Texto t={t} fim={18.78} y={215} tam={160} cor="#fff" linhas={[{p: [{w: 'E', t: 18.15}, {w: 'o', t: 18.24}, {w: 'seu', t: 18.33}]}, {p: [{w: 'vídeo', t: 18.45}]}]} />
		<Texto t={t} y={205} tam={112} cor="#fff" linhas={[{tam: 200, p: [{w: 'prende', t: 18.88}]}, {p: [{w: 'do', t: 19.34}, {w: 'começo', t: 19.44}]}, {p: [{w: 'ao', t: 19.83}, {w: 'fim!', t: 20.12}]}]} />
		<Pos x={510} y={1180}>
			<Celular ry={ir(t, 17.7, 18.9, -200, 0, fora) + Math.sin(t * 2.2) * 8} rx={5} rz={Math.sin(t * 2) * 2} escala={1.08 + pulso(t) * 0.012} brilho={ir(t, 18.3, 20.8, -0.6, 0.8)} sombra="rgba(5,12,50,.5)">
				<VideoPronto t={t} barra={ir(t, 18.2, 20.3, 0.05, 1, Easing.linear)} legenda={<span style={{fontSize: 60, fontWeight: 900, color: AZUL, background: '#fff', borderRadius: 18, padding: '2px 22px 8px', display: 'inline-block', letterSpacing: -2, transform: 'rotate(-3deg)'}}>{t < 19.4 ? 'olha isso' : t < 20.1 ? 'não pisca' : 'de novo!'}</span>} />
			</Celular>
		</Pos>
		<Curva t={t} em={19.0} x={510} y={1530} boa p={ir(t, 19.1, 20.3, 0, 1, Easing.linear)} />
	</AbsoluteFill>
);

const Cena9: React.FC<{t: number}> = ({t}) => {
	const p = ir(t, 21.18, 22.0, 0, 1, Easing.linear), g = mola(t, 22.15, 12), a = mola(t, 23.33, 11);
	const hit = t > T.logo ? Math.exp(-(t - T.logo) * 7) : 0;
	return (
		<AbsoluteFill><FundoPapel />
			<div style={{position: 'absolute', left: 150, top: 220, transform: `scale(${1 + hit * 0.035 + ir(t, 22, 26.8, 0, 0.02, Easing.linear)})`}}><Logo p={p} largura={780} lima={ir(t, 21.8, 22.05, 0, 1, fora)} /></div>
			<Texto t={t} y={150} tam={76} linhas={[{p: [{w: 'Eu', t: 21.12}, {w: 'sou', t: 21.25}, {w: 'a', t: 21.38}]}]} />
			<Texto t={t} y={770} tam={96} linhas={[{p: [{w: 'editora', t: 22.15}, {w: 'de', t: 22.58}, {w: 'vídeos', t: 22.72, cor: VIVO}]}]} />
			<div style={{position: 'absolute', left: 540 - 330, top: 985, width: 660, height: 660, borderRadius: '50%', background: CLARO, transform: `scale(${g})`}} />
			<Gato t={t} largura={660} contorno="#fff" lambe={g * Math.max(0, Math.sin(t * Math.PI * 2)) * 0.9} style={{position: 'absolute', left: 205, top: 930 + (1 - g) * 900, opacity: g > 0 ? 1 : 0}} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 1535, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
				<div style={{background: AZUL, color: '#fff', borderRadius: 70, padding: '22px 46px 22px 34px', display: 'flex', gap: 24, alignItems: 'center', fontSize: 62, fontWeight: 900, letterSpacing: -2, transform: `scale(${a * (1 + hit * 0.08)})`, boxShadow: '0 26px 60px rgba(15,28,90,.4)'}}>
					<svg viewBox="0 0 24 24" width={62} height={62}><path d={siInstagram.path} fill="#fff" /></svg>@gabilimaeditora
				</div>
				<div style={{fontSize: 54, fontWeight: 900, color: AZUL, letterSpacing: -1, opacity: ir(t, 23.3, 23.5), transform: `translateY(${ir(t, 23.3, 23.55, 30, 0, fora)}px)`}}>Me chama no direct!</div>
			</div>
		</AbsoluteFill>
	);
};

// ——— Whip-pan entre as cenas ———
const CENAS = [Cena1, Cena2, Cena3, Cena4, Cena5, Cena6, Cena7, Cena8, Cena9];
const DIR: [number, number][] = [[0, -1], [-1, 0], [0, -1], [-1, 0], [0, -1], [1, 0], [0, -1], [0, 1]];
export const M = 0.2;
export const curva = Easing.bezier(0.75, 0, 0.2, 1);

export const GabiLima: React.FC = () => {
	const t = useCurrentFrame() / 30;
	return (
		<AbsoluteFill style={{background: AZUL, fontFamily: 'Nunito, sans-serif', overflow: 'hidden'}}>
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
			<Audio src={staticFile('audio/musica.mp3')} volume={(f) => interpolate(f / 30, [0, 0.2, 3.3, 3.6, 15.4, 15.6, 17.4, 17.7, 23.1, 23.3, 24, 24.1], [0.12, 0.1, 0.1, 0.24, 0.24, 0.15, 0.15, 0.24, 0.24, 0.17, 0.17, 0.5], lim)} />
			<Audio src={staticFile('audio/efeitos.wav')} volume={0.5} />
		</AbsoluteFill>
	);
};
