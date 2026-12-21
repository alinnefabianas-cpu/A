import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONTE, MONO} from './tema';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Mola de entrada a partir de um frame. */
export const useMola = (inicio: number, cfg: {damping?: number; mass?: number} = {}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return spring({frame: frame - inicio, fps, config: {damping: cfg.damping ?? 14, mass: cfg.mass ?? 0.7}});
};

/** Fundo com gradiente, grade em perspectiva e manchas de luz se movendo. */
export const Fundo: React.FC<{tom?: 'normal' | 'alerta'}> = ({tom = 'normal'}) => {
	const f = useCurrentFrame();
	const a = tom === 'alerta' ? C.vermelho : C.violeta;
	const b = tom === 'alerta' ? '#7C2D12' : C.verde;
	return (
		<AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 120%, ${C.fundo2}, ${C.fundo} 70%)`, overflow: 'hidden'}}>
			<div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', left: 200 + Math.sin(f / 90) * 160, top: -300 + Math.cos(f / 110) * 90, background: a, opacity: 0.16, filter: 'blur(160px)'}} />
			<div style={{position: 'absolute', width: 800, height: 800, borderRadius: '50%', right: 100 + Math.cos(f / 100) * 160, bottom: -350 + Math.sin(f / 80) * 80, background: b, opacity: 0.13, filter: 'blur(160px)'}} />
			<div
				style={{
					position: 'absolute', inset: -200,
					backgroundImage: `linear-gradient(${C.borda}33 1px, transparent 1px), linear-gradient(90deg, ${C.borda}33 1px, transparent 1px)`,
					backgroundSize: '80px 80px', backgroundPosition: `0 ${(f * 0.6) % 80}px`,
					maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
				}}
			/>
		</AbsoluteFill>
	);
};

/** Entrada/saída suave de cada cena. */
export const Transicao: React.FC<{duracao: number; children: React.ReactNode}> = ({duracao, children}) => {
	const f = useCurrentFrame();
	const ent = interpolate(f, [0, 12], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	const sai = interpolate(f, [duracao - 10, duracao], [1, 0], {...clamp, easing: Easing.in(Easing.cubic)});
	const o = Math.min(ent, sai);
	return <AbsoluteFill style={{opacity: o, transform: `scale(${0.96 + 0.04 * ent + 0.03 * (1 - sai)})`, filter: `blur(${(1 - o) * 8}px)`}}>{children}</AbsoluteFill>;
};

/** Texto que entra palavra por palavra, subindo. */
export const TextoCinetico: React.FC<{texto: string; inicio: number; tamanho?: number; cor?: string; peso?: number; destaque?: string[]; atraso?: number; style?: React.CSSProperties}> = ({texto, inicio, tamanho = 72, cor = C.texto, peso = 800, destaque = [], atraso = 3, style}) => {
	const f = useCurrentFrame();
	return (
		<div style={{fontFamily: FONTE, fontSize: tamanho, fontWeight: peso, color: cor, lineHeight: 1.15, letterSpacing: -tamanho * 0.025, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: `0 ${tamanho * 0.28}px`, ...style}}>
			{texto.split(' ').map((p, i) => {
				const t = f - inicio - i * atraso;
				const o = interpolate(t, [0, 8], [0, 1], clamp);
				const y = interpolate(t, [0, 12], [tamanho * 0.5, 0], {...clamp, easing: Easing.out(Easing.back(1.6))});
				const d = destaque.some((x) => p.toLowerCase().includes(x.toLowerCase()));
				return (
					<span key={i} style={{opacity: o, transform: `translateY(${y}px)`, display: 'inline-block', color: d ? C.verde : undefined}}>
						{p}
					</span>
				);
			})}
		</div>
	);
};

/** Etiqueta arredondada que surge com mola. */
export const Pilula: React.FC<{inicio: number; cor?: string; children: React.ReactNode; tamanho?: number; style?: React.CSSProperties}> = ({inicio, cor = C.verde, children, tamanho = 34, style}) => {
	const m = useMola(inicio, {damping: 12});
	return (
		<div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: `${tamanho * 0.45}px ${tamanho * 0.9}px`, borderRadius: 999, background: `${cor}1F`, border: `2px solid ${cor}`, color: C.texto, fontFamily: FONTE, fontWeight: 700, fontSize: tamanho, transform: `scale(${m})`, opacity: Math.min(1, m * 1.5), boxShadow: `0 0 40px ${cor}33`, whiteSpace: 'nowrap', ...style}}>
			{children}
		</div>
	);
};

/** Cartão com ícone e rótulo. */
export const Cartao: React.FC<{inicio: number; icone: string; titulo: string; sub?: string; cor?: string; largura?: number}> = ({inicio, icone, titulo, sub, cor = C.verde, largura = 400}) => {
	const f = useCurrentFrame();
	const m = useMola(inicio, {damping: 13});
	const brilho = interpolate(f - inicio, [0, 10, 40], [0, 1, 0.25], clamp);
	return (
		<div style={{width: largura, padding: '36px 34px', borderRadius: 32, background: `linear-gradient(160deg, ${C.painel2}, ${C.painel})`, border: `2px solid ${cor}${brilho > 0.3 ? 'CC' : '55'}`, boxShadow: `0 20px 60px #0008, 0 0 ${60 * brilho}px ${cor}55`, transform: `translateY(${(1 - m) * 80}px) scale(${0.7 + 0.3 * m})`, opacity: Math.min(1, m * 1.4), fontFamily: FONTE}}>
			<div style={{width: 92, height: 92, borderRadius: 26, background: `${cor}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, marginBottom: 22}}>{icone}</div>
			<div style={{color: C.texto, fontSize: 38, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.15}}>{titulo}</div>
			{sub && <div style={{color: C.suave, fontSize: 26, fontWeight: 500, marginTop: 10, lineHeight: 1.3}}>{sub}</div>}
		</div>
	);
};

/** Risco animado por cima de um texto. */
export const Riscado: React.FC<{inicio: number; children: React.ReactNode; cor?: string}> = ({inicio, children, cor = C.vermelho}) => {
	const f = useCurrentFrame();
	const w = interpolate(f - inicio, [0, 10], [0, 100], {...clamp, easing: Easing.out(Easing.cubic)});
	const apaga = interpolate(f - inicio, [6, 16], [1, 0.4], clamp);
	return (
		<span style={{position: 'relative', display: 'inline-block', opacity: apaga}}>
			{children}
			<span style={{position: 'absolute', left: -10, top: '52%', height: 10, width: `calc(${w}% + 20px)`, background: cor, borderRadius: 6, transform: 'rotate(-3deg)'}} />
		</span>
	);
};

/** Marca de "ok" desenhada. */
export const Check: React.FC<{inicio: number; tamanho?: number; cor?: string}> = ({inicio, tamanho = 44, cor = C.ok}) => {
	const f = useCurrentFrame();
	const p = interpolate(f - inicio, [0, 12], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	const m = useMola(inicio, {damping: 10});
	return (
		<svg width={tamanho} height={tamanho} viewBox="0 0 48 48" style={{transform: `scale(${m})`, flexShrink: 0}}>
			<circle cx="24" cy="24" r="22" fill={`${cor}26`} stroke={cor} strokeWidth="3" />
			<path d="M14 25 L21 32 L35 17" fill="none" stroke={cor} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="40" strokeDashoffset={40 * (1 - p)} />
		</svg>
	);
};

/** Cronômetro digital que conta de 0 até "ate" segundos. */
export const Cronometro: React.FC<{inicio: number; fim: number; ate: number; style?: React.CSSProperties}> = ({inicio, fim, ate, style}) => {
	const f = useCurrentFrame();
	const m = useMola(inicio);
	const s = interpolate(f, [inicio, fim], [0, ate], clamp);
	const pronto = f >= fim;
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 30px', borderRadius: 22, background: C.painel, border: `2px solid ${pronto ? C.ok : C.ambar}`, fontFamily: MONO, fontSize: 46, color: pronto ? C.ok : C.ambar, transform: `scale(${m})`, boxShadow: `0 10px 40px #0009, 0 0 40px ${pronto ? C.ok : C.ambar}33`, ...style}}>
			<span style={{fontSize: 40}}>⏱</span>
			{`00:${String(Math.floor(s)).padStart(2, '0')}`}
		</div>
	);
};

/** Selo que "carimba" na tela. */
export const Carimbo: React.FC<{inicio: number; texto: string; cor?: string; rot?: number; style?: React.CSSProperties}> = ({inicio, texto, cor = C.ambar, rot = -6, style}) => {
	const f = useCurrentFrame();
	const t = f - inicio;
	const s = interpolate(t, [0, 6, 10], [2.4, 0.92, 1], clamp);
	const o = interpolate(t, [0, 4], [0, 1], clamp);
	return (
		<div style={{padding: '18px 40px', border: `6px solid ${cor}`, borderRadius: 18, color: cor, fontFamily: FONTE, fontWeight: 900, fontSize: 56, letterSpacing: 2, textTransform: 'uppercase', transform: `rotate(${rot}deg) scale(${s})`, opacity: o, background: `${C.fundo}CC`, ...style}}>
			{texto}
		</div>
	);
};

export const Centro: React.FC<{children: React.ReactNode; gap?: number; style?: React.CSSProperties}> = ({children, gap = 40, style}) => (
	<AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap, padding: '0 120px 120px', ...style}}>{children}</AbsoluteFill>
);

/** Rótulo pequeno de seção (ex.: "AULA 1"). */
export const Rotulo: React.FC<{inicio: number; children: React.ReactNode; cor?: string}> = ({inicio, children, cor = C.verde}) => {
	const f = useCurrentFrame();
	const o = interpolate(f - inicio, [0, 10], [0, 1], clamp);
	const ls = interpolate(f - inicio, [0, 20], [16, 6], clamp);
	return <div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 30, color: cor, letterSpacing: ls, opacity: o, textTransform: 'uppercase'}}>{children}</div>;
};
