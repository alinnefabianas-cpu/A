// "Duvido você acertar!": o gatinho aparece 8 vezes entre "Valendo!" (5s) e "Tempo!" (16s).
// 1 clipe na timeline · 2 peça que vira · 3 canto de baixo durante o zoom · 4 centro do zoom
// 5 no facho de luz · 6 quadro na parede · 7 flash em "não pisca" · 8 caindo no meio da bagunça
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {siInstagram} from 'simple-icons';
import {ArrowDown, AudioLines, Camera, Captions, Clapperboard, Film, Mic, Music, Palette, Play, Scissors, Search, Sparkles, Timer, Type, Wand, ZoomIn} from 'lucide-react';
import {Brilho, FundoAzul, FundoPapel, M, Texto, curva, fora, ir, lim, mola, pulso} from './GabiLima';
import {AZUL, CLARO, Gato, Logo, VIVO} from './Mascote';
import T from './desafio.json';

const ICONES = [Scissors, Camera, Music, Type, Film, Mic, Palette, Play, Captions, Clapperboard, AudioLines, Wand, ZoomIn, Sparkles];
const COR = [[AZUL, '#fff'], ['#fff', AZUL], [VIVO, '#fff'], [CLARO, AZUL]];
type C = React.FC<{t: number}>;

/** Recorte quadrado com o rosto do gato */
const Rosto: React.FC<{t: number; w: number; h: number; zoom?: number}> = ({t, w, h, zoom = 1}) => {
	const L = Math.min(w, h) * 1.5 * zoom;
	return <div style={{position: 'absolute', inset: 0, overflow: 'hidden', background: VIVO}}><Gato t={t} largura={L} contorno="#fff" style={{position: 'absolute', left: w / 2 - L * 0.64, top: h / 2 - L * 0.36}} /></div>;
};
const Peca: React.FC<{i: number; w: number; h: number; r?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({i, w, h, r = 36, style, children}) => {
	const I = ICONES[i % ICONES.length], [bg, fg] = COR[Math.floor(random(`cor${i}`) * 4)];
	return <div style={{position: 'absolute', width: w, height: h, borderRadius: r, overflow: 'hidden', background: bg, color: fg, display: 'grid', placeItems: 'center', boxShadow: '0 16px 36px rgba(15,28,90,.28)', ...style}}>{children ?? <I size={Math.min(w, h) * 0.5} strokeWidth={2.4} />}</div>;
};

const Gancho: C = ({t}) => {
	const z = 1 + Math.max(0, mola(t, 0.86, 9)) * 0.1 + pulso(t) * 0.015;
	const sobe = mola(t, 1.7, 11);
	return (
		<AbsoluteFill><FundoAzul t={t} y={70} />
			<Texto t={t} fim={1.6} y={300} tam={150} cor="#fff" linhas={[{tam: 262, p: [{w: 'Duvido', t: -1}]}, {p: [{w: 'você', t: 0.62}, {w: 'acertar!', t: 0.86}]}]} />
			<Texto t={t} y={250} tam={138} cor="#fff" linhas={[{p: [{w: 'Quantas', t: 1.78}, {w: 'vezes', t: 2.06}]}, {tam: 200, p: [{w: 'o gatinho', t: 2.36}]}, {p: [{w: 'aparece', t: 2.88}]}, {tam: 116, p: [{w: 'nesse', t: 3.16}, {w: 'vídeo?', t: 3.52}]}]} />
			<Gato t={t} largura={1240} contorno="#fff" lambe={Math.max(0, Math.sin(t * Math.PI * 2)) * 0.7} style={{position: 'absolute', left: -110, top: 960 - sobe * 20, transform: `scale(${z}) rotate(${Math.sin(t * 3) * 1.5}deg)`, transformOrigin: '60% 60%'}} />
			{[0, 1, 2].map((i) => { const s = mola(t, 1.8 + i * 0.12); return <div key={i} style={{position: 'absolute', left: [70, 880, 790][i], top: [1080, 1010, 860][i], fontSize: [200, 170, 120][i], fontWeight: 900, color: '#fff', transform: `scale(${s}) rotate(${[-16, 14, 6][i] + Math.sin(t * 4 + i) * 6}deg)`}}>?</div>; })}
		</AbsoluteFill>
	);
};
const Valendo: C = ({t}) => {
	const s = mola(t, 4.05, 9);
	return (
		<AbsoluteFill style={{background: '#fff'}}>
			{[3, 2, 1, 0].map((i) => { const r = ir(t, 3.95 + i * 0.1, 4.75 + i * 0.12, 0, 2600, fora); return <div key={i} style={{position: 'absolute', left: 540 - r / 2, top: 960 - r / 2, width: r, height: r, borderRadius: '50%', background: [AZUL, VIVO, CLARO, AZUL][3 - i], zIndex: 3 - i}} />; })}
			<div style={{position: 'absolute', zIndex: 9, left: 0, right: 0, top: 830, textAlign: 'center', fontSize: 208, fontWeight: 900, letterSpacing: '-0.045em', color: '#fff', transform: `scale(${s * (1 + ir(t, 4.1, 5) * 0.12)}) rotate(-5deg)`}}>Valendo!</div>
		</AbsoluteFill>
	);
};

const Faixa: React.FC<{t: number; y: number; dir: number; base: number; gato?: number}> = ({t, y, dir, base, gato}) => (
	<div style={{position: 'absolute', left: 0, top: y, transform: `translateX(${(dir > 0 ? -1500 : 0) + dir * (t - 4.8) * 760}px)`}}>
		{Array.from({length: 9}, (_, i) => <Peca key={i} i={base + i * 3} w={310} h={270} style={{left: i * 334}}>{gato === i ? <Rosto t={t} w={310} h={270} /> : undefined}</Peca>)}
	</div>
);
const G1: C = ({t}) => (
	<AbsoluteFill><FundoPapel />
		<Texto t={t} y={340} tam={150} linhas={[{p: [{w: 'Corta', t: 5.16}, {w: 'pra', t: 5.4}, {w: 'cá!', t: 5.52, cor: VIVO}]}]} />
		<div style={{position: 'absolute', inset: 0, transform: 'rotate(-7deg) scale(1.12)'}}>
			<Faixa t={t} y={620} dir={-1} base={1} /><Faixa t={t} y={916} dir={1} base={5} gato={3} /><Faixa t={t} y={1212} dir={-1} base={9} /><Faixa t={t} y={1508} dir={1} base={2} />
		</div>
	</AbsoluteFill>
);
const G2: C = ({t}) => (
	<AbsoluteFill><FundoAzul t={t} />
		<Texto t={t} y={340} tam={150} cor="#fff" linhas={[{p: [{w: 'Corta', t: 6.69}, {w: 'pra', t: 6.91}, {w: 'lá!', t: 7.03}]}]} />
		<div style={{position: 'absolute', left: 50, top: 600, perspective: 1600}}>
			{Array.from({length: 20}, (_, i) => {
				const cx = i % 4, cy = Math.floor(i / 4);
				const g = ir(t, 6.75 + (cx + cy) * 0.09, 7.1 + (cx + cy) * 0.09) * 180 + ir(t, 7.4 + (cx + cy) * 0.05, 7.7 + (cx + cy) * 0.05) * 180;
				const face = Math.floor((g + 90) / 180);
				const gato = i === 14 && face === 1;
				return <Peca key={i} i={i + face * 7 + 3} w={225} h={225} style={{left: cx * 251, top: cy * 243, transform: `rotateY(${g - face * 180}deg)`}}>{gato ? <Rosto t={t} w={225} h={225} /> : undefined}</Peca>;
			})}
		</div>
	</AbsoluteFill>
);
const G3: C = ({t}) => {
	const f = (t - 7.8) * 1.5;
	const cat = 60 * Math.pow(2.15, (t - 8.5) * 1.75);
	const pk = ir(t, 8.55, 8.75, 0, 1, fora) * (1 - ir(t, 9.0, 9.15));
	return (
		<AbsoluteFill style={{background: AZUL}}>
			{Array.from({length: 9}, (_, i) => {
				const k = 8 - i - 4 + 0; // de fora para dentro
				const n = Math.floor(f), s = Math.pow(2.15, k + (f - n));
				const w = 200 * s, c = (((n - k) % 3) + 3) % 3;
				return <div key={n - k} style={{position: 'absolute', left: 540 - w / 2, top: 1080 - w * 0.62, width: w, height: w * 1.24, borderRadius: w * 0.2, background: [AZUL, '#fff', VIVO][c], transform: `rotate(${(k + f - n) * 9}deg)`}} />;
			})}
			{t > 8.5 && t < 10.3 && <Gato t={t} largura={cat} contorno="#fff" style={{position: 'absolute', left: 540 - cat * 0.52, top: 1080 - cat * 0.5}} />}
			<div style={{position: 'absolute', left: 690, top: 1920 - pk * 330, transform: 'rotate(-10deg)'}}><Gato t={t} largura={470} contorno="#fff" /></div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 325, display: 'flex', justifyContent: 'center'}}><div style={{background: '#fff', color: AZUL, borderRadius: 60, padding: '4px 50px 18px', fontSize: 134, fontWeight: 900, letterSpacing: '-0.035em', whiteSpace: 'nowrap', boxShadow: '0 24px 60px rgba(8,16,60,.4)', transform: `scale(${mola(t, 8.12) * (1 + ir(t, 8.3, 10) * 0.12)})`}}>Olha o zoom</div></div>
		</AbsoluteFill>
	);
};

const Quarto: C = ({t}) => (
	<AbsoluteFill style={{background: CLARO}}>
		<div style={{position: 'absolute', left: 0, right: 0, top: 1420, bottom: 0, background: '#b9c8f7'}} />
		{/* quadros: um deles é o gato */}
		<div style={{position: 'absolute', left: 90, top: 640, width: 190, height: 230, border: `14px solid ${AZUL}`, background: '#fff', transform: 'rotate(-3deg)'}}><div style={{position: 'absolute', inset: 0}}><Rosto t={0} w={190} h={230} /></div></div>
		<div style={{position: 'absolute', left: 350, top: 600, width: 250, height: 170, border: `14px solid ${AZUL}`, background: '#fff', display: 'grid', placeItems: 'center', color: VIVO}}><Play size={90} fill={VIVO} /></div>
		{/* estante */}
		<div style={{position: 'absolute', left: 690, top: 780, width: 330, height: 22, background: AZUL, borderRadius: 8}} />
		{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 710 + i * 48, top: 780 - [150, 120, 170, 135, 155][i], width: 42, height: [150, 120, 170, 135, 155][i], background: [VIVO, '#fff', AZUL, '#8fa4ee', '#fff'][i], borderRadius: 6}} />)}
		{/* mesa, monitor, câmera */}
		<div style={{position: 'absolute', left: 430, top: 1340, width: 600, height: 34, borderRadius: 10, background: AZUL}} />
		{[460, 976].map((x) => <div key={x} style={{position: 'absolute', left: x, top: 1370, width: 26, height: 270, background: AZUL}} />)}
		<div style={{position: 'absolute', left: 500, top: 960, width: 460, height: 290, borderRadius: 26, background: AZUL, boxSizing: 'border-box', border: `16px solid ${AZUL}`}}>
			<div style={{position: 'absolute', inset: 0, borderRadius: 12, background: VIVO}} />
			{[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 20 + i * 60, top: 150 + i * 32, width: 210, height: 22, borderRadius: 8, background: i % 2 ? CLARO : '#fff'}} />)}
		</div>
		<div style={{position: 'absolute', left: 700, top: 1250, width: 60, height: 92, background: AZUL}} />
		<div style={{position: 'absolute', left: 640, top: 1322, width: 180, height: 20, borderRadius: 10, background: AZUL}} />
		{/* almofada */}
		<div style={{position: 'absolute', left: 40, top: 1600, width: 380, height: 110, borderRadius: '50%', background: VIVO}} />
	</AbsoluteFill>
);
const G4: C = ({t}) => {
	const escuro = t >= T.apaga && t < T.acende;
	const k = [10.05, 10.5, 10.85, 11.2, 11.55, 11.9];
	const x = interpolate(t, k, [900, 760, 560, 270, 330, 820], {...lim, easing: Easing.inOut(Easing.quad)});
	const y = interpolate(t, k, [700, 1080, 1400, 1480, 1440, 1240], {...lim, easing: Easing.inOut(Easing.quad)});
	return (
		<AbsoluteFill>
			<Quarto t={t} />
			{escuro && <Gato t={t} largura={420} contorno="#fff" style={{position: 'absolute', left: 25, top: 1280}} />}
			{escuro && <AbsoluteFill style={{background: `radial-gradient(circle at ${x}px ${y}px, rgba(9,17,62,0) 190px, rgba(9,17,62,.985) 235px)`}} />}
			{t >= T.acende && <AbsoluteFill style={{background: '#fff', opacity: ir(t, 12, 12.18, 0.9, 0, fora)}} />}
			<Texto t={t} fim={11.9} y={340} tam={150} cor="#fff" linhas={[{p: [{w: 'Apagou', t: 10.13}, {w: 'a luz!', t: 10.48}]}]} />
			<Texto t={t} y={340} tam={190} linhas={[{p: [{w: 'Voltou!', t: 12.1}]}]} />
		</AbsoluteFill>
	);
};

const PALAVRAS = ['corte', 'som', 'cor', 'ritmo', 'zoom', 'legenda'];
const G5: C = ({t}) => {
	const b = Math.floor(t * 2), claro = b % 2 === 1;
	const q = ir(t, 15.0, 15.85, 0, 1, Easing.in(Easing.quad));
	const flash = t >= 14.6 && t < 14.77;
	return (
		<AbsoluteFill>{claro ? <FundoPapel /> : <FundoAzul t={t} />}
			<div style={{position: 'absolute', inset: 0, transform: `rotate(${Math.sin(t * 2.2) * 7}deg) scale(${1 + pulso(t) * 0.06})`}}>
				{Array.from({length: 34}, (_, i) => {
					const u = (((t - 12.6) * 0.75 + random(`f${i}`)) % 1), a = i * 2.4;
					const d = 120 + u * u * 1500, s = 0.25 + u * 1.25;
					const p = i % 5 === 0;
					return (
						<div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * d, top: 1130 + Math.sin(a) * d * 1.15, transform: `scale(${s}) rotate(${(t - 13) * (i % 2 ? 130 : -110) * (p ? 0.12 : 1) + i * 40 * (p ? 0 : 1)}deg)`, opacity: Math.min(1, u * 6), zIndex: Math.round(u * 50)}}>
							{p ? <div style={{position: 'absolute', transform: 'translate(-50%,-50%)', background: claro ? AZUL : '#fff', color: claro ? '#fff' : AZUL, borderRadius: 40, padding: '6px 34px 14px', fontSize: 84, fontWeight: 900, letterSpacing: -3}}>{PALAVRAS[(i / 5) % 6]}</div> : <Peca i={i} w={170} h={170} style={{left: -85, top: -85}} />}
						</div>
					);
				})}
			</div>
			{t > 15 && t < 15.86 && <Gato t={t} largura={340} contorno="#fff" style={{position: 'absolute', left: 190 + q * 420, top: -380 + q * 2400, transform: `rotate(${-40 + q * 400}deg)`}} />}
			<div style={{position: 'absolute', left: 0, right: 0, top: 325, display: 'flex', justifyContent: 'center'}}>
				<div style={{background: claro ? AZUL : '#fff', color: claro ? '#fff' : AZUL, borderRadius: 60, padding: '4px 48px 18px', fontSize: t < 14.22 ? 98 : 160, fontWeight: 900, letterSpacing: '-0.035em', whiteSpace: 'nowrap', transform: `scale(${t < 14.22 ? mola(t, 13.1) : mola(t, 14.24)}) rotate(${t < 14.22 ? -2 : 3}deg)`, boxShadow: '0 24px 60px rgba(8,16,60,.4)'}}>{t < 14.22 ? 'Agora tudo junto...' : 'Não pisca!'}</div>
			</div>
			{flash && <AbsoluteFill style={{background: VIVO}}><Gato t={t} largura={1500} contorno="#fff" style={{position: 'absolute', left: -420, top: 420}} /></AbsoluteFill>}
		</AbsoluteFill>
	);
};
/** Placar do desafio: fica por cima de tudo enquanto vale */
const Placar: C = ({t}) => {
	const s = mola(t, 5.05) * (t < T.tempo ? 1 : 0), r = 1 - (t - 5) / 11;
	if (s <= 0) return null;
	return (
		<div style={{position: 'absolute', left: 140, right: 140, top: 205, height: 92, borderRadius: 46, background: '#fff', boxShadow: '0 16px 44px rgba(8,16,60,.35)', display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px 0 16px', color: AZUL, transform: `scale(${s})`, boxSizing: 'border-box'}}>
			<div style={{width: 62, height: 62, borderRadius: 31, background: AZUL, color: '#fff', display: 'grid', placeItems: 'center', transform: `rotate(${pulso(t) * 18}deg)`}}><Timer size={38} strokeWidth={2.8} /></div>
			<div style={{flex: 1, height: 24, borderRadius: 12, background: CLARO}}><div style={{width: `${r * 100}%`, height: 24, borderRadius: 12, background: VIVO}} /></div>
			<div style={{fontSize: 46, fontWeight: 900, letterSpacing: -1}}>gatos: ?</div>
		</div>
	);
};

const Tempo: C = ({t}) => {
	const s = mola(t, 15.88, 8), tr = Math.exp(-(t - 16) * 6) * 26;
	return (
		<AbsoluteFill style={{background: VIVO, transform: `translate(${Math.sin(t * 90) * tr}px,${Math.cos(t * 80) * tr}px)`}}>
			<AbsoluteFill style={{background: `repeating-conic-gradient(from ${t * 14}deg at 50% 50%, rgba(255,255,255,.1) 0 10deg, transparent 10deg 20deg)`, transform: 'scale(1.5)'}} />
			<div style={{position: 'absolute', left: 390, top: 560, width: 300, height: 300, borderRadius: 150, background: '#fff', color: AZUL, display: 'grid', placeItems: 'center', transform: `scale(${s}) rotate(${Math.sin(t * 60) * tr * 0.6}deg)`}}><Timer size={190} strokeWidth={2.6} /></div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 890, textAlign: 'center', fontSize: 290, fontWeight: 900, letterSpacing: '-0.045em', color: '#fff', transform: `scale(${s})`}}>Tempo!</div>
		</AbsoluteFill>
	);
};
const Conta: C = ({t}) => {
	const n = [2, 5, 3, 7, 4, 6][Math.floor(t * 12) % 6], c = mola(t, 17.35);
	return (
		<AbsoluteFill><FundoPapel />
			<Texto t={t} y={330} tam={170} linhas={[{p: [{w: 'Contou', t: 17.04}]}, {p: [{w: 'quantos?', t: 17.36, cor: VIVO}]}]} />
			<div style={{position: 'absolute', left: 320, top: 740, width: 440, height: 440, borderRadius: 110, background: AZUL, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 330, fontWeight: 900, transform: `scale(${c}) rotate(${Math.sin(t * 5) * 4}deg)`, boxShadow: '0 40px 90px rgba(15,28,90,.4)'}}><span style={{marginTop: -30}}>{t < 18.06 ? n : '?'}</span></div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 1270, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30, transform: `scale(${mola(t, 18.06)})`}}>
				<div style={{background: VIVO, color: '#fff', borderRadius: 80, padding: '14px 60px 28px', fontSize: 128, fontWeight: 900, letterSpacing: '-0.035em'}}>Comenta aí!</div>
				<div style={{color: AZUL, transform: `translateY(${Math.abs(Math.sin(t * Math.PI * 2)) * 30}px)`}}><ArrowDown size={150} strokeWidth={3.4} /></div>
			</div>
		</AbsoluteFill>
	);
};
const Virada: C = ({t}) => {
	const p = ir(t, 21.75, 23.0, 0, 1, Easing.inOut(Easing.quad)), a = ir(t, 21.55, 21.85), lx = 540 + Math.sin(t * 3.4) * 300, ly = 1180 + Math.cos(t * 4.6) * 190;
	return (
		<AbsoluteFill><FundoAzul t={t} />
			<Texto t={t} fim={20.02} y={760} tam={210} cor="#fff" linhas={[{tam: 150, p: [{w: 'Mas', t: 19.12}]}, {p: [{w: 'repara...', t: 19.32}]}]} />
			<Texto t={t} fim={21.6} y={330} tam={136} cor="#fff" linhas={[{p: [{w: 'Enquanto', t: 20.2}, {w: 'você', t: 20.57}]}, {p: [{w: 'procurava', t: 20.79}]}, {tam: 210, p: [{w: 'o gato...', t: 21.27}]}]} />
			{t > 20.1 && a < 1 && <div style={{position: 'absolute', left: lx - 210, top: ly - 180, color: '#fff', opacity: ir(t, 20.15, 20.35) * (1 - a), transform: `rotate(${Math.sin(t * 5) * 9}deg)`}}><Search size={420} strokeWidth={1.8} /></div>}
			<Texto t={t} y={330} tam={150} cor="#fff" linhas={[{p: [{w: 'você', t: 21.77}, {w: 'assistiu', t: 21.93}]}, {tam: 205, p: [{w: 'até', t: 22.41}, {w: 'o fim.', t: 22.65}]}]} />
			<div style={{opacity: a}}>
				<div style={{position: 'absolute', left: 120, top: 1330, width: 840, height: 34, borderRadius: 17, background: 'rgba(255,255,255,.25)'}}><div style={{width: `${p * 100}%`, height: 34, borderRadius: 17, background: '#fff'}} /></div>
				<div style={{position: 'absolute', left: 120 + p * 840 - 34, top: 1313, width: 68, height: 68, borderRadius: 34, background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,.35)'}} />
				<Gato t={t} largura={360} contorno="#fff" style={{position: 'absolute', left: 120 + p * 600 - 50, top: 985 - Math.abs(Math.sin(t * 9)) * 26 * (p > 0 && p < 1 ? 1 : 0), transform: `rotate(${p > 0 && p < 1 ? Math.sin(t * 18) * 4 : 0}deg)`}} />
			</div>
		</AbsoluteFill>
	);
};
const Fatia: C = ({t}) => {
	const k = ir(t, T.fatia, T.fatia + 0.3, 0, 1, fora), risco = ir(t, T.fatia - 0.12, T.fatia + 0.06), z = 1 + ir(t, 23.5, 25, 0, 0.08, Easing.linear);
	const bloco = <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontWeight: 900, color: AZUL, letterSpacing: '-0.045em', lineHeight: 0.98}}><div style={{fontSize: 170}}><span style={{opacity: ir(t, 23.52, 23.68)}}>Isso </span><span style={{opacity: ir(t, 23.8, 23.95)}}>é</span></div><div style={{fontSize: 252, color: VIVO, transform: `scale(${mola(t, 23.98, 11)})`}}>edição!</div></div>;
	return (
		<AbsoluteFill><FundoPapel />
			<AbsoluteFill style={{transform: `scale(${z})`}}>
				<AbsoluteFill style={{clipPath: 'polygon(0 0,100% 0,100% 47%,0 53%)', transform: `translate(${-k * 26}px,${-k * 16}px)`}}>{bloco}</AbsoluteFill>
				<AbsoluteFill style={{clipPath: 'polygon(0 53%,100% 47%,100% 100%,0 100%)', transform: `translate(${k * 26}px,${k * 16}px)`}}>{bloco}</AbsoluteFill>
				<div style={{position: 'absolute', left: -40, top: 955, width: 1160 * risco, height: 9, background: AZUL, transform: 'rotate(-6.1deg)', transformOrigin: '580px 50%', opacity: 1 - ir(t, T.fatia + 0.15, T.fatia + 0.4)}} />
				<div style={{position: 'absolute', left: -120 + risco * 1240, top: 890 + (0.5 - risco) * 120, color: AZUL, opacity: t < T.fatia - 0.14 ? 0 : 1, transform: 'rotate(84deg)'}}><Scissors size={150} strokeWidth={2.4} /></div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
const Final: C = ({t}) => {
	const a = mola(t, 26.3, 11), g = mola(t, 25.7, 12), hit = t > T.logo ? Math.exp(-(t - T.logo) * 7) : 0;
	return (
		<AbsoluteFill><FundoPapel />
			<Texto t={t} y={215} tam={80} linhas={[{p: [{w: 'Eu', t: 25.13}, {w: 'sou', t: 25.27}, {w: 'a', t: 25.45}]}]} />
			<div style={{position: 'absolute', left: 170, top: 285, transform: `scale(${1 + hit * 0.035})`}}><Logo p={ir(t, 25.2, 26.0, 0, 1, Easing.linear)} largura={740} lima={ir(t, 25.85, 26.1, 0, 1, fora)} /></div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 815, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, color: AZUL, fontWeight: 900}}>
				<div style={{background: AZUL, color: '#fff', borderRadius: 70, padding: '20px 46px 24px 34px', display: 'flex', gap: 24, alignItems: 'center', fontSize: 64, letterSpacing: -2, transform: `scale(${a * (1 + hit * 0.08)})`, boxShadow: '0 26px 60px rgba(15,28,90,.4)'}}><svg viewBox="0 0 24 24" width={62} height={62}><path d={siInstagram.path} fill="#fff" /></svg>@gabilimaeditora</div>
			</div>
			<Texto t={t} y={985} tam={92} linhas={[{p: [{w: 'Me', t: 26.45}, {w: 'chama', t: 26.6}, {w: 'no', t: 26.78}, {w: 'direct!', t: 26.92, cor: VIVO}]}, {tam: 52, p: [{w: 'Eu faço isso', t: 27.4}, {w: 'com o seu vídeo', t: 28.05}]}]} />
			<div style={{position: 'absolute', left: 90, top: 1200, width: 900, height: 900, borderRadius: '50%', background: CLARO, transform: `scale(${g})`}} />
			<Gato t={t} largura={960} contorno="#fff" lambe={g * Math.max(0, Math.sin(t * Math.PI * 2)) * 0.9} style={{position: 'absolute', left: 50, top: 1170 + (1 - g) * 800}} />
			{hit > 0 && [0, 3, 3.6, 4.5, 5.4].map((i) => <Brilho key={i} x={540 + Math.cos(i * 1.05) * (430 + (t - 29) * 90)} y={560 + Math.sin(i * 1.05) * (330 + (t - 29) * 90)} s={Math.sin(Math.min(1, (t - 29) / 0.9) * Math.PI) * 1.1} />)}
		</AbsoluteFill>
	);
};

const CENAS: C[] = [Gancho, Valendo, G1, G2, G3, G4, G5, Tempo, Conta, Virada, Fatia, Final];
const DIR: [number, number][] = [[0, -1], [0, -1], [-1, 0], [1, 0], [0, 0], [-1, 0], [0, 0], [0, -1], [0, 1], [-1, 0], [0, -1]];

export const Desafio: React.FC = () => {
	const t = useCurrentFrame() / 30;
	return (
		<AbsoluteFill style={{background: AZUL, fontFamily: 'Nunito, sans-serif', overflow: 'hidden'}}>
			{CENAS.map((Cena, i) => {
				const a = i ? T.cortes[i - 1] : -9, b = i < T.cortes.length ? T.cortes[i] : 99;
				const seco = (k: number) => k >= 0 && k < DIR.length && !DIR[k][0] && !DIR[k][1];
				if (t < a - (seco(i - 1) ? 0 : M) || t >= b + (seco(i) ? 0 : M)) return null;
				const corte = !seco(i - 1) && t < a + M ? {c: a, d: DIR[i - 1], entra: true} : !seco(i) && t > b - M ? {c: b, d: DIR[i], entra: false} : null;
				let x = 0, y = 0, bx = 0, by = 0;
				if (corte) {
					const pos = (s: number) => interpolate(s, [corte.c - M, corte.c + M], [0, 1], {...lim, easing: curva});
					const v = Math.abs(pos(t + 1 / 60) - pos(t - 1 / 60)), k = pos(t) - (corte.entra ? 1 : 0);
					x = corte.d[0] * k * 1080; y = corte.d[1] * k * 1920;
					bx = Math.abs(corte.d[0]) * v * 230; by = Math.abs(corte.d[1]) * v * 330;
				}
				const borra = bx + by > 1;
				return (
					<React.Fragment key={i}>
						{borra && <svg width={0} height={0} style={{position: 'absolute'}}><filter id={`d${i}`} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={`${bx} ${by}`} edgeMode="duplicate" /></filter></svg>}
						<AbsoluteFill style={{transform: `translate(${x}px,${y}px)`, filter: borra ? `url(#d${i})` : undefined, overflow: 'hidden'}}><Cena t={t} /></AbsoluteFill>
					</React.Fragment>
				);
			})}
			<Placar t={t} />
			<Audio src={staticFile('audio/voz-desafio.wav')} />
			<Audio src={staticFile('audio/musica-desafio.mp3')} volume={(f) => interpolate(f / 30, [0, 9.97, 10, 11.97, 12, 15.95, 16, 16.9, 17, 18.9, 19.1, 23.4, 23.5, 25, 25.2, 28.95, 29], [0.2, 0.2, 0.04, 0.04, 0.24, 0.24, 0, 0, 0.18, 0.18, 0.09, 0.09, 0.22, 0.22, 0.17, 0.17, 0.5], lim)} />
			<Audio src={staticFile('audio/efeitos-desafio.wav')} volume={0.45} />
		</AbsoluteFill>
	);
};
