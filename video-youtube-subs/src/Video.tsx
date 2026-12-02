import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {CENAS, tw} from './cenas';
import {CENAS2} from './cenas2';
import {C, CORPO, TIT, Txt, ap, fontesCss, largura, lin} from './prims';
import {BLOCOS, CAPITULOS, DURACAO_TOTAL, norm, type Bloco} from './roteiro';

const ACENTO = [C.vermelho, C.rosa, C.amarelo, C.azul, C.laranja, C.verde, C.ciano, C.roxo, C.vermelho, C.laranja, C.verde];

const Fundo: React.FC<{g: number; ac: string}> = ({g, ac}) => (
	<g>
		<defs>
			<radialGradient id="bg" cx="50%" cy="42%" r="75%">
				<stop offset="0" stopColor="#1A1E2C" />
				<stop offset="1" stopColor={C.fundo} />
			</radialGradient>
			<pattern id="pts" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform={`translate(${(g * 0.3) % 60} ${(g * 0.15) % 60})`}>
				<circle cx="30" cy="30" r="2" fill="#fff" opacity="0.06" />
			</pattern>
		</defs>
		<rect width={1920} height={1080} fill="url(#bg)" />
		<rect width={1920} height={1080} fill="url(#pts)" />
		<circle cx={1700 + Math.sin(g * 0.004) * 60} cy={160} r={380} fill={ac} opacity={0.06} />
		<circle cx={180} cy={960 + Math.cos(g * 0.003) * 40} r={300} fill={ac} opacity={0.05} />
	</g>
);

/** Selo do capítulo no canto superior esquerdo. */
const Cabecalho: React.FC<{b: Bloco; f: number; ac: string}> = ({b, f, ac}) => {
	if (!b.cap || b.v.t === 'capitulo') return null;
	const titulo = CAPITULOS[b.cap];
	const k = BLOCOS[b.n - 1]?.v.t === 'capitulo' ? ap(f, 4) : 1;
	const w = largura(titulo, 28) + 40;
	return (
		<g opacity={k} transform={`translate(${60 - (1 - k) * 40} 54)`}>
			<rect width={64} height={52} rx={12} fill={ac} />
			<Txt x={32} y={38} tam={32} f={TIT} peso={400} c={C.fundo}>{b.cap}</Txt>
			<rect x={74} width={w} height={52} rx={12} fill={C.card} />
			<Txt x={94} y={36} tam={28} anc="start" peso={700} c={C.texto}>{titulo}</Txt>
		</g>
	);
};

/** Faixa de conclusão (`v.fim`), exceto nas cenas que desenham o próprio fim. */
const Fim: React.FC<{b: Bloco; f: number}> = ({b, f}) => {
	const fim = b.v.fim;
	if (!fim || b.v.t === 'capitulo') return null;
	const k = ap(f, tw(b, fim.w), 11);
	if (k <= 0.001) return null;
	const w = largura(fim.txt, 52) + 90;
	return (
		<g transform={`translate(960 905) scale(${k}) rotate(-1.5)`}>
			<rect x={-w / 2} y={-52} width={w} height={96} rx={20} fill={C.amarelo} />
			<Txt y={17} tam={52} c={C.fundo}>{fim.txt}</Txt>
		</g>
	);
};

/** Legenda: até 6 palavras por vez, palavra falada em amarelo. */
const Legenda: React.FC<{b: Bloco; f: number}> = ({b, f}) => {
	if (f > b.fala + 8) return null;
	const grupos: number[][] = [];
	let g: number[] = [];
	b.palavras.forEach((p, i) => {
		g.push(i);
		if (g.length >= 6 || (g.length >= 3 && /[.,?!:]$/.test(p.txt))) {
			grupos.push(g);
			g = [];
		}
	});
	if (g.length) grupos.push(g);
	let atual = grupos[0];
	for (const gr of grupos) if (f >= b.palavras[gr[0]].ini - 2) atual = gr;
	const dest = new Set(b.destaque.map(norm));
	return (
		<text x={960} y={1018} textAnchor="middle" fontFamily={CORPO} fontWeight={900} fontSize={50} stroke="#000" strokeWidth={10} strokeLinejoin="round" paintOrder="stroke">
			{atual.map((i, k) => {
				const p = b.palavras[i];
				const falando = f >= p.ini && (k === atual.length - 1 || f < b.palavras[atual[k + 1]].ini);
				const d = dest.has(norm(p.txt));
				return (
					<tspan key={i} fill={falando ? C.amarelo : d ? '#FF6B78' : '#fff'}>
						{(k ? ' ' : '') + p.txt}
					</tspan>
				);
			})}
		</text>
	);
};

const Cena: React.FC<{b: Bloco}> = ({b}) => {
	const f = useCurrentFrame();
	const Comp = CENAS[b.v.t] ?? CENAS2[b.v.t];
	const ac = ACENTO[b.cap];
	const op = interpolate(f, [0, 8], [0, 1], {extrapolateRight: 'clamp'});
	const zoom = 1 + lin(f, 0, b.total) * 0.025;
	return (
		<AbsoluteFill style={{opacity: op}}>
			<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
				<Fundo g={b.inicio + f} ac={ac} />
				<g transform={`translate(960 520) scale(${zoom}) translate(-960 -520)`}>
					{Comp ? <Comp b={b} f={f} v={b.v} /> : <Txt x={960} y={540} tam={60}>{`cena "${b.v.t}" não existe`}</Txt>}
					<Fim b={b} f={f} />
				</g>
				<Cabecalho b={b} f={f} ac={ac} />
				<Legenda b={b} f={f} />
			</svg>
		</AbsoluteFill>
	);
};

/** Barra de progresso no rodapé, com marcas de capítulo (como num player). */
const Progresso: React.FC = () => {
	const f = useCurrentFrame();
	const marcas = BLOCOS.filter((b) => b.novoCap && b.n > 0).map((b) => (b.inicio / DURACAO_TOTAL) * 1920);
	return (
		<svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
			<rect x={0} y={1072} width={1920} height={8} fill="#fff" opacity={0.15} />
			<rect x={0} y={1072} width={(f / DURACAO_TOTAL) * 1920} height={8} fill={C.vermelho} />
			{marcas.map((x) => <rect key={x} x={x - 2} y={1072} width={4} height={8} fill={C.fundo} />)}
		</svg>
	);
};

export const Video: React.FC = () => (
	<AbsoluteFill style={{background: C.fundo}}>
		<style>{fontesCss}</style>
		<Audio src={staticFile('audio/trilha.wav')} loop volume={(f) => interpolate(f, [0, 20, DURACAO_TOTAL - 60, DURACAO_TOTAL], [0, 0.1, 0.1, 0], {extrapolateRight: 'clamp'})} />
		{BLOCOS.map((b, i) => (
			<Sequence key={b.n} from={b.inicio} durationInFrames={i === BLOCOS.length - 1 ? DURACAO_TOTAL - b.inicio : b.total + 8}>
				<Cena b={b} />
				{b.temVoz && <Audio src={staticFile(b.arquivo)} />}
				{b.novoCap && b.n > 0 && <Audio src={staticFile('audio/whoosh.wav')} volume={0.35} />}
				{b.novoCap && (
					<Sequence from={6}>
						<Audio src={staticFile('audio/pop.wav')} volume={0.35} />
					</Sequence>
				)}
			</Sequence>
		))}
		<Progresso />
	</AbsoluteFill>
);

