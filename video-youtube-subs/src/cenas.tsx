import React from 'react';
import {interpolate} from 'remotion';
import {C, CORPO, Cursor, CardVideo, Icone, Pilula, Rosto, TIT, Thumb, Txt, ap, cor, ease, largura, lin, quebrar, type Expr, type IcNome} from './prims';
import {CAPITULOS, em, norm, type Bloco} from './roteiro';
import type {V} from './tipos';

type P = {b: Bloco; f: number; v: V};

/** Frame em que a palavra é dita (ou `d` se não houver palavra). */
export const tw = (b: Bloco, w: string | undefined, d = 6) => (w ? em(b, w) : d);
/** Frames de uma lista de palavras (palavras repetidas contam a ocorrência seguinte). */
export const tws = (b: Bloco, ws: string[]) => {
	const cnt: Record<string, number> = {};
	return ws.map((w) => {
		const k = norm(w);
		const n = cnt[k] ?? 0;
		cnt[k] = n + 1;
		return em(b, w, n);
	});
};
const pop = (k: number, x: number, y: number, s = 1) => `translate(${x} ${y}) scale(${Math.max(0.0001, k * s)})`;
const Titulo: React.FC<{txt: string; f: number; y?: number; c?: string; tam?: number}> = ({txt, f, y = 200, c = C.texto, tam = 64}) => {
	const k = ap(f, 2);
	return (
		<g opacity={k} transform={`translate(0 ${(1 - k) * -20})`}>
			<Txt x={960} y={y} tam={tam} f={TIT} peso={400} c={c} esp={2}>{txt}</Txt>
		</g>
	);
};
const Barra: React.FC<{x: number; y: number; w: number; h: number; c: string; k: number; r?: number}> = ({x, y, w, h, c, k, r = 12}) => <rect x={x} y={y + h * (1 - k)} width={w} height={Math.max(0, h * k)} rx={r} fill={cor(c)} />;

// ======================================================================
const contador: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w);
	const n = f < t ? Math.min(3, Math.floor(f / 12)) : Math.round(interpolate(f, [t, t + 22], [3, Number(v.ate)], {extrapolateRight: 'clamp'}));
	const kc = ap(f, 2);
	const tx = v.extra ? tw(b, v.extra.w) : 9999;
	return (
		<g>
			<g transform={`translate(${200 + (1 - kc) * -80} 300)`} opacity={kc}>
				<g transform="scale(2)">
					<CardVideo w={320} h={180} c1={C.roxo} c2={C.rosa} txt="MY BEST VIDEO!" rosto="feliz" f={f} titulo="My best video ever (took 3 weeks)" canal="You" views="just now" />
				</g>
			</g>
			<g transform={pop(ap(f, t - 4, 9), 1430, 560)}>
				<Txt y={0} tam={300} f={TIT} peso={400} c={f >= t ? C.vermelho : C.texto}>{n}</Txt>
				<Txt y={90} tam={64} c={C.cinza}>{v.rotulo}</Txt>
			</g>
			<g opacity={lin(f, tx, 8)} transform={`translate(1430 ${770 + (1 - ease(lin(f, tx, 12))) * 20})`}>
				<Txt tam={48} c={C.amarelo} peso={700}>{v.extra?.txt}</Txt>
			</g>
		</g>
	);
};

const grafico: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w);
	const x0 = 300, x1 = 1620, y0 = 820, y1 = 230;
	const pts: [number, number][] = [];
	const corte = 0.55;
	const prog = Math.min(1, f / Math.max(1, t)) * corte + lin(f, t, 30) * (1 - corte);
	for (let i = 0; i <= 60; i++) {
		const u = i / 60;
		if (u > prog) break;
		const base = 0.06 + Math.sin(u * 20) * 0.015;
		const boom = u > corte ? Math.pow((u - corte) / (1 - corte), 2.2) * 0.88 : 0;
		pts.push([x0 + u * (x1 - x0), y0 - (base + boom) * (y0 - y1)]);
	}
	const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
	const ult = pts[pts.length - 1] ?? [x0, y0];
	const kl = ap(f, t + 24);
	const lw = largura(v.rotulo, 40) + 70;
	return (
		<g>
			<line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.linha} strokeWidth={4} />
			<line x1={x0} y1={y0} x2={x0} y2={y1 - 30} stroke={C.linha} strokeWidth={4} />
			{[0.25, 0.5, 0.75].map((u) => <line key={u} x1={x0} y1={y0 - u * (y0 - y1)} x2={x1} y2={y0 - u * (y0 - y1)} stroke={C.linha} strokeWidth={2} strokeDasharray="8 10" opacity={0.5} />)}
			<Txt x={x0 - 20} y={y1 - 50} tam={30} anc="start" c={C.cinza} peso={700}>VIEWS</Txt>
			<path d={`${d} L${ult[0]} ${y0} L${x0} ${y0}Z`} fill={C.verde} opacity={0.12} />
			<path d={d} fill="none" stroke={C.verde} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
			<circle cx={ult[0]} cy={ult[1]} r={16} fill={C.verde} />
			<g transform={pop(kl, Math.min(ult[0], 1640 - lw / 2), ult[1] - 70)}>
				<rect x={-lw / 2} y={-50} width={lw} height={84} rx={42} fill={C.verde} />
				<Txt y={8} tam={40} c={C.fundo}>{v.rotulo}</Txt>
			</g>
		</g>
	);
};

const FEED_CORES: [string, string][] = [[C.laranja, C.vermelho], [C.azul, C.ciano], [C.verde, '#118A5C'], [C.rosa, C.roxo], [C.amarelo, C.laranja], [C.roxo, C.azul]];
const FEED_EXPR: Expr[] = ['surpresa', 'feliz', 'curioso', 'medo', 'surpresa', 'feliz'];
const feed: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w);
	const enc = v.encolhe ? ease(lin(f, tw(b, v.encolhe), 20)) : 0;
	const esc = 1 - enc * 0.55;
	const W = 440, H = 248;
	const ks = ap(f, t);
	return (
		<g>
			<Titulo txt={v.titulo} f={f} y={190} c={C.cinza} tam={48} />
			<g transform={`translate(960 560) scale(${esc}) translate(-960 -560)`}>
				{[0, 1, 2, 3, 4, 5].map((i) => {
					const x = 270 + (i % 3) * (W + 50);
					const y = 260 + Math.floor(i / 3) * (H + 110);
					const k = ap(f, i * 3);
					const meu = i === 4;
					const dest = !v.encolhe && meu && ks > 0;
					return (
						<g key={i} transform={`translate(${x} ${y + (1 - k) * 40})`} opacity={k}>
							{dest && <rect x={-14} y={-14} width={W + 28} height={H + 28} rx={24} fill="none" stroke={C.vermelho} strokeWidth={8 * ks} />}
							<CardVideo w={W} h={H} c1={FEED_CORES[i][0]} c2={FEED_CORES[i][1]} rosto={FEED_EXPR[i]} txt={['WHY?!', '$0 vs $1000', 'I QUIT', '24 HOURS', meu && v.encolhe ? 'my video' : 'IT WORKED', 'DAY 30'][i]} f={f} canal={meu ? 'You' : ['Creator', 'Studio', 'Daily', 'Lab', 'You', 'Show'][i]} views={['1.2M views', '840K views', '2.1M views', '96K views', '310K views', '1.5M views'][i]}
								apagada={meu && !!v.encolhe} txtCor={meu && v.encolhe ? '#9AA0B0' : undefined} />
						</g>
					);
				})}
			</g>
			{!v.encolhe && ks > 0 && <Cursor x={interpolate(ks, [0, 1], [1500, 270 + W + 50 + W * 0.55])} y={interpolate(ks, [0, 1], [950, 260 + H + 110 + H * 0.5])} clique={lin(f, t + 22, 14)} />}
			{v.encolhe && enc > 0.5 && (
				<g opacity={lin(f, tw(b, v.encolhe) + 15, 10)}>
					<path d={`M${960 + 70} 700 Q 1180 820 1260 760`} fill="none" stroke={C.amarelo} strokeWidth={6} strokeDasharray="12 10" />
					<Txt x={1290} y={770} tam={38} anc="start" c={C.amarelo}>your video?</Txt>
				</g>
			)}
		</g>
	);
};

const indice: React.FC<P> = ({b, f, v}) => {
	const itens: [string, string, IcNome][] = v.itens ?? [['algorithm', 'ALGORITHM', 'olho'], ['ideas', 'IDEAS', 'lampada'], ['titles', 'TITLES', 'interrogacao'], ['thumbnails', 'THUMBNAILS', 'play'], ['thirty', 'FIRST 30s', 'relogio'], ['retention', 'RETENTION', 'ima'], ['numbers', 'NUMBERS', 'grafico']];
	const fim = v.fim ? 99999 : tw(b, 'end');
	const porLinha = itens.length <= 4 ? itens.length : 4;
	return (
		<g>
			{itens.map(([w, txt, ic], i) => {
				const k = ap(f, tw(b, w));
				const linha = Math.floor(i / porLinha);
				const naLinha = Math.min(porLinha, itens.length - linha * porLinha);
				const x = 960 + ((i % porLinha) - (naLinha - 1) / 2) * 475;
				const y = (itens.length <= 4 ? 480 : 330) + linha * 230;
				return (
					<g key={w} transform={pop(k, x, y)}>
						<rect x={-200} y={-90} width={400} height={180} rx={28} fill={C.card} stroke={C.linha} strokeWidth={3} />
						<Txt x={-155} y={-40} tam={34} f={TIT} peso={400} c={C.vermelho} anc="start">{String(i + 1).padStart(2, '0')}</Txt>
						<g transform="translate(115 -10) scale(0.38)"><Icone n={ic} f={f} /></g>
						<Txt x={-155} y={55} tam={Math.min(40, 330 / (txt.length * 0.6))} anc="start">{txt}</Txt>
					</g>
				);
			})}
			<g transform={pop(ap(f, fim, 9), 960, 820)}>
				<rect x={-430} y={-50} width={860} height={100} rx={50} fill={C.vermelho} />
				<Txt y={15} tam={44}>★ + THE STEP MOST PEOPLE IGNORE</Txt>
			</g>
		</g>
	);
};

const capitulo: React.FC<P> = ({b, f, v}) => {
	const k = ap(f, 0, 12);
	const k2 = ap(f, 6, 12);
	const tf = v.fim ? tw(b, v.fim.w) : 9999;
	const kf = ap(f, tf, 11);
	const sobe = ease(lin(f, tf - 4, 16)) * 120;
	const titulo = CAPITULOS[b.cap].toUpperCase();
	const tam = Math.min(140, 1700 / (titulo.length * 0.5));
	return (
		<g transform={`translate(0 ${-sobe})`}>
			<g opacity={k} transform={`translate(0 ${(1 - k) * 40})`}>
				<Txt x={960} y={390} tam={56} f={CORPO} c={C.vermelho} esp={12}>{`CHAPTER ${b.cap}`}</Txt>
			</g>
			<g opacity={k2} transform={`translate(960 ${560 + (1 - k2) * 40}) scale(${0.9 + k2 * 0.1})`}>
				<Txt tam={tam} f={TIT} peso={400}>{titulo}</Txt>
			</g>
			<rect x={960 - 240 * k2} y={610} width={480 * k2} height={12} rx={6} fill={C.vermelho} />
			{v.fim && (
				<g transform={pop(kf, 960, 790)}>
					<g transform={`translate(${-largura(v.fim.txt, 54) / 2 - 80} 0) scale(0.45)`}><Icone n={v.fim.ic} f={f} c={C.amarelo} /></g>
					<Txt x={40} y={20} tam={54} c={C.amarelo}>{v.fim.txt}</Txt>
				</g>
			)}
		</g>
	);
};

const cards: React.FC<P> = ({b, f, v}) => {
	const ki = ap(f, 2, 10);
	const n = v.itens.length;
	const y0 = 560 - ((n - 1) * 130) / 2;
	return (
		<g>
			<g transform={pop(ki, 420, 540, 1.35)}>
				<circle r={170} fill={C.card} />
				<Icone n={v.ic} f={f} />
			</g>
			<g opacity={ap(f, 4)}>
				<Txt x={760} y={y0 - 110} tam={44} anc="start" c={C.cinza} esp={4}>{v.titulo}</Txt>
			</g>
			{v.itens.map((it: {w?: string; txt: string; cor?: string; d?: boolean; ok?: boolean}, i: number) => (
				<g key={i} transform={`translate(760 ${y0 + i * 130})`}>
					<Pilula txt={it.txt} k={ap(f, tw(b, it.w, 10 + i * 8))} c={it.cor ?? 'vermelho'} d={it.d} ok={it.ok} />
				</g>
			))}
		</g>
	);
};

const ondas: React.FC<P> = ({b, f, v}) => {
	const tempos: number[] = v.nivel === 1 ? [tw(b, v.w)] : [-30, ...tws(b, v.ws).slice(0, 3)];
	const tl = v.nivel === 1 ? tw(b, v.w) : tws(b, v.ws)[3];
	const raios = [190, 300, 410, 520];
	return (
		<g>
			{tempos.map((t, r) => {
				const k = ap(f, t, 14);
				const R = raios[r];
				const n = 8 + r * 6;
				return (
					<g key={r} transform="translate(960 530)">
						<ellipse rx={R * k} ry={R * 0.62 * k} fill="none" stroke={C.linha} strokeWidth={3} strokeDasharray="10 12" />
						{Array.from({length: n}, (_, i) => {
							const a = (i / n) * Math.PI * 2 + f * 0.004 * (r % 2 ? -1 : 1);
							const kk = ap(f, t + i * 1.2, 12);
							return (
								<g key={i} transform={`translate(${Math.cos(a) * R} ${Math.sin(a) * R * 0.62}) scale(${0.2 * kk})`}>
									<Icone n="pessoa" c={r === 0 ? C.amarelo : [C.azul, C.verde, C.rosa, C.roxo][r]} />
								</g>
							);
						})}
					</g>
				);
			})}
			<g transform="translate(960 530) scale(0.85)"><Icone n="play" c={C.vermelho} /></g>
			<g transform={pop(ap(f, tl), 960, 140)}>
				<rect x={-largura(v.rotulo, 44) / 2 - 40} y={-46} width={largura(v.rotulo, 44) + 80} height={80} rx={40} fill={C.vermelho} />
				<Txt y={12} tam={44}>{v.rotulo}</Txt>
			</g>
		</g>
	);
};

const funil: React.FC<P> = ({b, f, v}) => {
	const [t1, t2, t3] = tws(b, v.ws);
	const linhas = [
		{t: t1, w: 1100, c: C.azul, txt: v.rotulos[0], num: '10,000'},
		{t: t2, w: 1100 * 0.3, c: C.amarelo, txt: v.rotulos[1], num: '620'},
	];
	return (
		<g>
			{linhas.map((l, i) => {
				const k = ease(lin(f, l.t, 18));
				return (
					<g key={i} opacity={Math.min(1, k * 3)}>
						<Txt x={410} y={300 + i * 210} tam={36} anc="start" c={C.cinza}>{l.txt}</Txt>
						<rect x={410} y={325 + i * 210} width={l.w * k} height={100} rx={20} fill={l.c} />
						<Txt x={410 + l.w * k + 30} y={395 + i * 210} tam={60} f={TIT} peso={400} anc="start">{l.num}</Txt>
					</g>
				);
			})}
			<g transform={pop(ap(f, t3, 10), 960, 790)}>
				<rect x={-470} y={-70} width={940} height={130} rx={30} fill={C.card} stroke={C.vermelho} strokeWidth={5} />
				<Txt x={-430} y={18} tam={56} anc="start" f={TIT} peso={400} c={C.vermelho}>CTR</Txt>
				<Txt x={-300} y={14} tam={40} anc="start" c={C.cinza}>= 620 ÷ 10,000 =</Txt>
				<Txt x={420} y={20} tam={70} anc="end" f={TIT} peso={400} c={C.amarelo}>6.2%</Txt>
			</g>
		</g>
	);
};

/** Curva de retenção (0..1 em x → 0..1 em y). */
const curva = (u: number, marca: string) => {
	if (marca === 'despenca') return u < 0.08 ? 1 - u * 9 : 0.28 - (u - 0.08) * 0.15;
	let r = 1 - 0.35 * (1 - Math.exp(-u * 18)) - u * 0.22;
	if (marca === 'queda' && u > 0.55) r -= Math.min(0.18, (u - 0.55) * 4);
	if (marca === 'pico') r += 0.16 * Math.exp(-Math.pow((u - 0.6) / 0.04, 2));
	return Math.max(0.05, r);
};
const retencao: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w, 0);
	const x0 = 330, x1 = 1600, y0 = 800, y1 = 300;
	const prog = ease(lin(f, t, 50));
	const pts: string[] = [];
	for (let i = 0; i <= 100 * prog; i++) {
		const u = i / 100;
		pts.push(`${i ? 'L' : 'M'}${x0 + u * (x1 - x0)} ${y0 - curva(u, v.marca) * (y0 - y1)}`);
	}
	const d = pts.join(' ');
	const xu = (u: number) => x0 + u * (x1 - x0);
	const yu = (u: number) => y0 - curva(u, v.marca) * (y0 - y1);
	const tm = v.wm ? tw(b, v.wm) : t + 40;
	const km = ap(f, tm, 10);
	const fimX = x0 + prog * (x1 - x0);
	return (
		<g>
			<Titulo txt={v.rotulo} f={f} y={200} c={v.marca === 'despenca' ? C.vermelho : C.texto} />
			<rect x={x0} y={y1 - 20} width={x1 - x0} height={y0 - y1 + 20} rx={10} fill={C.card} opacity={0.5} />
			<line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.linha} strokeWidth={4} />
			<Txt x={x0 - 20} y={y1 + 10} tam={28} anc="end" c={C.cinza} peso={700}>100%</Txt>
			<Txt x={x0 - 20} y={y0} tam={28} anc="end" c={C.cinza} peso={700}>0%</Txt>
			<Txt x={x0} y={y0 + 45} tam={28} anc="start" c={C.cinza} peso={700}>0:00</Txt>
			<Txt x={x1} y={y0 + 45} tam={28} anc="end" c={C.cinza} peso={700}>10:00</Txt>
			{pts.length > 1 && <path d={`${d} L${fimX} ${y0} L${x0} ${y0}Z`} fill={v.marca === 'despenca' ? C.vermelho : C.azul} opacity={0.15} />}
			{pts.length > 1 && <path d={d} fill="none" stroke={v.marca === 'despenca' ? C.vermelho : C.azul} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />}
			{v.marca === 'media' && (
				<g opacity={lin(f, t + 45, 12)}>
					<line x1={x0} y1={y0 - 0.48 * (y0 - y1)} x2={x1} y2={y0 - 0.48 * (y0 - y1)} stroke={C.amarelo} strokeWidth={5} strokeDasharray="16 12" />
					<rect x={x1 - 400} y={y0 - 0.48 * (y0 - y1) - 90} width={400} height={70} rx={35} fill={C.amarelo} />
					<Txt x={x1 - 200} y={y0 - 0.48 * (y0 - y1) - 42} tam={36} c={C.fundo}>avg: 48% watched</Txt>
				</g>
			)}
			{v.marca === 'despenca' && (
				<g transform={pop(ap(f, t + 8), xu(0.08) + 40, yu(0.08) - 120)}>
					<Txt tam={48} c={C.vermelho} anc="start">-72% in 30s</Txt>
				</g>
			)}
			{v.marca === 'queda' && prog > 0.6 && (
				<g transform={pop(km, xu(0.6), yu(0.6))}>
					<circle r={60} fill="none" stroke={C.vermelho} strokeWidth={7} />
					<rect x={-150} y={-170} width={300} height={70} rx={35} fill={C.vermelho} />
					<Txt y={-122} tam={36}>BORING PART?</Txt>
				</g>
			)}
			{v.marca === 'pico' && prog > 0.62 && (
				<g transform={pop(km, xu(0.6), yu(0.6))}>
					<circle r={60} fill="none" stroke={C.verde} strokeWidth={7} />
					<rect x={-160} y={-170} width={320} height={70} rx={35} fill={C.verde} />
					<Txt y={-122} tam={36} c={C.fundo}>REWATCHED! ↺</Txt>
				</g>
			)}
		</g>
	);
};

const icones: React.FC<P> = ({b, f, v}) => {
	const n = v.itens.length;
	const passo = n === 4 ? 380 : 460;
	const x0 = 960 - ((n - 1) * passo) / 2;
	return (
		<g>
			<Titulo txt={v.titulo} f={f} y={230} />
			{v.itens.map((it: {w: string; ic: IcNome; txt: string}, i: number) => {
				const k = ap(f, tw(b, it.w), 10);
				return (
					<g key={i} transform={pop(k, x0 + i * passo, 520)}>
						<circle r={145} fill={C.card} stroke={C.linha} strokeWidth={3} />
						<g transform="scale(0.85)"><Icone n={it.ic} f={f} c={[C.vermelho, C.azul, C.verde, C.amarelo][i]} /></g>
						<Txt y={230} tam={48}>{it.txt}</Txt>
					</g>
				);
			})}
		</g>
	);
};

const texto: React.FC<P> = ({b, f, v}) => (
	<g>
		{v.linhas.map((l: {txt: string; w?: string; cor?: string; risca?: string}, i: number) => {
			const k = ap(f, tw(b, l.w, 4 + i * 8), 12);
			const y = 340 + i * 190;
			const tam = Math.min(110, 1700 / (l.txt.length * 0.5));
			const r = l.risca ? ease(lin(f, tw(b, l.risca), 12)) : 0;
			const w = largura(l.txt, tam, TIT);
			return (
				<g key={i} opacity={Math.min(1, k * 2) * (r ? 1 - r * 0.5 : 1)} transform={`translate(960 ${y}) scale(${0.85 + 0.15 * k})`}>
					<Txt tam={tam} f={TIT} peso={400} c={l.cor ?? C.texto}>{l.txt}</Txt>
					{r > 0 && <line x1={-w / 2} y1={-tam * 0.33} x2={-w / 2 + w * r} y2={-tam * 0.33} stroke={C.vermelho} strokeWidth={12} strokeLinecap="round" />}
				</g>
			);
		})}
	</g>
);

const busca: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w);
	const n = Math.floor(Math.max(0, f - t) / 2.2);
	const txt = v.consulta.slice(0, n);
	const ts = tw(b, v.ws);
	const kb = ap(f, 2);
	return (
		<g transform={`translate(0 ${(1 - kb) * 30})`} opacity={kb}>
			<rect x={360} y={230} width={1200} height={110} rx={55} fill={C.card} stroke={C.linha} strokeWidth={4} />
			<g transform="translate(430 285) scale(0.28)">
				<circle cx={-15} cy={-15} r={70} fill="none" stroke={C.cinza} strokeWidth={22} />
				<line x1={35} y1={35} x2={95} y2={95} stroke={C.cinza} strokeWidth={26} strokeLinecap="round" />
			</g>
			<Txt x={490} y={302} tam={50} anc="start" peso={700}>{txt}</Txt>
			{Math.floor(f / 15) % 2 === 0 && <rect x={496 + largura(txt, 50) * 0.92} y={255} width={5} height={60} fill={C.texto} />}
			{v.sugestoes.map((s: string, i: number) => {
				const k = ap(f, ts + i * 6, 14);
				return (
					<g key={i} opacity={k} transform={`translate(${(1 - k) * 30} 0)`}>
						<rect x={360} y={370 + i * 110} width={1200} height={96} rx={20} fill={i === 0 ? C.card2 : C.card} />
						<g transform={`translate(430 ${418 + i * 110}) scale(0.18)`}>
							<circle cx={-15} cy={-15} r={70} fill="none" stroke={C.cinza} strokeWidth={22} />
							<line x1={35} y1={35} x2={95} y2={95} stroke={C.cinza} strokeWidth={26} strokeLinecap="round" />
						</g>
						<Txt x={490} y={434 + i * 110} tam={42} anc="start" peso={700} c={C.texto}>
							{v.consulta}
							<tspan fill={C.amarelo}>{s.slice(v.consulta.length)}</tspan>
						</Txt>
					</g>
				);
			})}
			<g transform={pop(ap(f, ts + 30), 1560, 340)}>
				<rect x={-330} y={-40} width={330} height={64} rx={32} fill={C.verde} />
				<Txt x={-165} y={4} tam={30} c={C.fundo}>{v.selo ?? 'REAL SEARCHES'}</Txt>
			</g>
		</g>
	);
};

const outlier: React.FC<P> = ({b, f, v}) => {
	const vals = [0.07, 0.05, 0.09, 0.06, 0.95, 0.08, 0.04, 0.1, 0.06, 0.12];
	const ordem = [...vals.keys()].sort((a, c) => vals[c] - vals[a]);
	const s = v.mostrar ? ease(lin(f, tw(b, v.mostrar), 24)) : 1;
	const tv = tw(b, v.w);
	const td = v.destacar ? tw(b, v.destacar) : 9999;
	const x0 = 330, y0 = 800, H = 520, W = 100, gap = 30;
	return (
		<g>
			<g transform={pop(ap(f, 2), 960, 175)}>
				<rect x={-330} y={-50} width={660} height={90} rx={45} fill={C.card} stroke={C.linha} strokeWidth={3} />
				<Txt y={12} tam={38} c={C.cinza}>
					SORT BY: <tspan fill={s > 0.5 ? C.amarelo : C.texto}>{s > 0.5 ? 'MOST POPULAR' : 'LATEST'}</tspan>
				</Txt>
			</g>
			{vals.map((val, i) => {
				const pos = interpolate(s, [0, 1], [i, ordem.indexOf(i)]);
				const k = ease(lin(f, (v.mostrar ? 0 : tv - 10) + i * 2, 16));
				const big = val > 0.5;
				const hl = big && f >= td;
				return (
					<g key={i}>
						<Barra x={x0 + pos * (W + gap)} y={y0 - H * val} w={W} h={H * val} c={big && (hl || f >= tv) ? C.vermelho : C.card2} k={k} />
						{big && f >= tv && <Txt x={x0 + pos * (W + gap) + W / 2} y={y0 - H * val * k - 25} tam={40} f={TIT} peso={400} c={C.vermelho}>1M</Txt>}
					</g>
				);
			})}
			<line x1={x0 - 20} y1={y0} x2={x0 + 10 * (W + gap)} y2={y0} stroke={C.linha} strokeWidth={4} />
			{v.rotulo && (
				<g transform={pop(ap(f, td), 1130, 450)}>
					<rect x={-20} y={-50} width={largura(v.rotulo, 40) + 40} height={84} rx={20} fill={C.card} stroke={C.vermelho} strokeWidth={4} />
					<Txt x={0} y={7} tam={40} anc="start">{v.rotulo}</Txt>
				</g>
			)}
		</g>
	);
};

const comentarios: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	return (
		<g>
			{v.itens.map((c: string, i: number) => {
				const k = ap(f, ts[i], 12);
				const y = 230 + i * 150;
				return (
					<g key={i} opacity={k} transform={`translate(${380 + (i % 2) * 120 + (1 - k) * 60} ${y})`}>
						<circle cx={40} cy={50} r={40} fill={[C.azul, C.rosa, C.verde, C.laranja][i]} />
						<rect x={100} y={0} width={largura(c, 40) + 80} height={100} rx={26} fill={C.card} />
						<Txt x={130} y={38} tam={24} anc="start" c={C.cinza} peso={700}>{['@maria_edits', '@joao.films', '@vlogwithsam', '@techtom'][i]}</Txt>
						<Txt x={130} y={80} tam={36} anc="start" peso={700}>{c}</Txt>
						<g transform={`translate(${largura(c, 40) + 220} 50) scale(0.3)`}><Icone n="lampada" f={f} /></g>
					</g>
				);
			})}
		</g>
	);
};

const publico: React.FC<P> = ({b, f, v}) => {
	const t1 = tw(b, v.w), t2 = tw(b, v.w2);
	const k2 = ease(lin(f, t2, 20));
	const n = 40;
	return (
		<g>
			{Array.from({length: n}, (_, i) => {
				const x = 300 + (i % 10) * 147;
				const y = 300 + Math.floor(i / 10) * 140;
				const eu = i === 24;
				const k = ap(f, t1 + (i % 10) * 1.5, 12);
				return (
					<g key={i} transform={`translate(${x} ${y}) scale(${0.45 * k * (eu ? 1 + k2 * 0.5 : 1)})`} opacity={eu ? 1 : 1 - k2 * 0.82}>
						<Icone n="pessoa" c={eu && k2 > 0 ? C.amarelo : C.cinza} />
					</g>
				);
			})}
			{k2 > 0 && (
				<g transform={`translate(${300 + 4 * 147} ${300 + 2 * 140})`}>
					<circle r={110 * k2} fill="none" stroke={C.amarelo} strokeWidth={6} />
					<circle r={150 * k2} fill="none" stroke={C.amarelo} strokeWidth={3} opacity={0.5} />
				</g>
			)}
			<g opacity={lin(f, t1, 10) * (1 - k2)}>
				<Txt x={960} y={210} tam={56} f={TIT} peso={400} c={C.cinza}>FOR EVERYONE = FOR NO ONE</Txt>
			</g>
			<g opacity={k2}>
				<Txt x={960} y={210} tam={56} f={TIT} peso={400} c={C.amarelo}>ONE PERSON · ONE PROBLEM</Txt>
			</g>
		</g>
	);
};

const titulos: React.FC<P> = ({b, f, v}) => {
	const kr = ap(f, tw(b, v.wr)), kb = ap(f, tw(b, v.wb));
	const W = 600, H = 338;
	return (
		<g>
			<g transform={pop(kr, 230, 260)} opacity={kr}>
				<CardVideo w={W} h={H} apagada txt="" titulo={v.ruim} canal="You" views="212 views" />
				<g transform={`translate(${W - 10} 0) scale(0.4)`}><Icone n="xis" /></g>
				<Txt x={W / 2} y={H + 225} tam={48} c={C.vermelho}>CTR 1.8%</Txt>
			</g>
			<g transform={pop(kb, 1090, 260)} opacity={kb}>
				<CardVideo w={W} h={H} c1={C.laranja} c2={C.vermelho} rosto="surpresa" txt="3 WAYS?" titulo={v.bom} canal="You" views="48K views" f={f} />
				<g transform={`translate(${W - 10} 0) scale(0.4)`}><Icone n="check" /></g>
				<Txt x={W / 2} y={H + 225} tam={48} c={C.verde}>CTR 9.4%</Txt>
			</g>
		</g>
	);
};

const icone: React.FC<P> = ({b, f, v}) => {
	const k = ap(f, 2, 9);
	const tc = v.cursor ? tw(b, v.cursor) : 99999;
	const kc = ease(lin(f, tc - 20, 20));
	return (
		<g>
			<g transform={pop(k, 960, 480, 1.6 * (1 - lin(f, tc, 6) * 0.1 + lin(f, tc + 6, 6) * 0.1))}>
				<Icone n={v.ic} f={f} />
			</g>
			<g opacity={k}>
				<Txt x={960} y={800} tam={Math.min(90, 1700 / (v.rotulo.length * 0.47))} f={TIT} peso={400} c={C.amarelo}>{v.rotulo}</Txt>
			</g>
			{kc > 0 && <Cursor x={interpolate(kc, [0, 1], [1500, 1000])} y={interpolate(kc, [0, 1], [900, 500])} clique={lin(f, tc, 14)} />}
		</g>
	);
};

const formulas: React.FC<P> = ({b, f, v}) => (
	<g>
		{v.itens.map((it: {w: string; rot: string; ex: string}, i: number) => {
			const k = ap(f, tw(b, it.w), 11);
			const x = 360 + i * 600;
			const c = [C.amarelo, C.azul, C.rosa][i];
			return (
				<g key={i} transform={pop(k, x, 520)}>
					<rect x={-270} y={-260} width={540} height={520} rx={32} fill={C.card} stroke={c} strokeWidth={5} />
					<Txt y={-170} tam={60} f={TIT} peso={400} c={c}>{it.rot}</Txt>
					<g transform="translate(-200 -110)">
						<Thumb w={400} h={225} c1={c} c2={C.fundo2} txt={(it as {th?: string}).th ?? ['5', '30 DAYS', '$ vs $$$'][i]} rosto={(['surpresa', 'medo', 'curioso'] as Expr[])[i]} f={f} />
					</g>
					{quebrar(it.ex, 20).map((l, j) => <Txt key={j} y={170 + j * 48} tam={40} peso={700}>{l}</Txt>)}
				</g>
			);
		})}
	</g>
);

const celular: React.FC<P> = ({b, f, v}) => {
	const k = ap(f, 2);
	const tc = tw(b, v.w);
	const corta = lin(f, tc, 10);
	const full = 'I Edited The Same Video 3 Ways And The Result Surprised Me (You Won’t Believe The Last One)';
	const vis = corta > 0.5 ? 'I Edited The Same Video 3 Ways And The Result Surprised…' : full;
	return (
		<g>
			<g transform={`translate(${560} ${(1 - k) * 200})`} opacity={k}>
				<rect x={-230} y={140} width={460} height={860} rx={60} fill="#000" stroke={C.linha} strokeWidth={8} />
				<rect x={-60} y={160} width={120} height={22} rx={11} fill={C.card2} />
				<g transform="translate(-205 260)">
					<Thumb w={410} h={230} c1={C.laranja} c2={C.vermelho} rosto="surpresa" txt="3 WAYS?" f={f} />
					{quebrar(vis, 26).slice(0, 3).map((l, i) => <Txt key={i} x={0} y={280 + i * 34} tam={26} anc="start" peso={700}>{l}</Txt>)}
					<rect x={0} y={400} width={410} height={230} rx={14} fill={C.card} />
				</g>
			</g>
			<g opacity={lin(f, tc + 12, 12)}>
				<rect x={900} y={300} width={760} height={110} rx={28} fill={C.card} stroke={C.vermelho} strokeWidth={4} />
				<Txt x={940} y={372} tam={44} anc="start">✂ titles get cut off at ~60</Txt>
				<rect x={900} y={450} width={760} height={110} rx={28} fill={C.card} stroke={C.verde} strokeWidth={4} />
				<Txt x={940} y={522} tam={44} anc="start">★ key words first</Txt>
			</g>
			<g transform={pop(ap(f, tc + 25), 1280, 700)}>
				<Txt tam={90} f={TIT} peso={400} c={C.amarelo}>{v.rotulo}</Txt>
			</g>
		</g>
	);
};

const versus: React.FC<P> = ({b, f, v}) => {
	const ka = ap(f, tw(b, v.a.w)), kb = ap(f, tw(b, v.b.w));
	return (
		<g>
			{[[v.a, ka, cor(v.corA ?? v.cor ?? (v.a.ic && v.a.ic !== 'xis' && v.a.ic !== 'olho' ? 'verde' : 'vermelho')), 520, v.a.ic ?? 'xis'], [v.b, kb, cor(v.corB ?? v.cor ?? (v.b.ic === 'xis' ? 'vermelho' : 'verde')), 1400, v.b.ic ?? 'check']].map(([it, k, c, x, ic], i) => (
				<g key={i} transform={pop(k as number, x as number, 520)}>
					<rect x={-400} y={-300} width={800} height={600} rx={40} fill={C.card} stroke={c as string} strokeWidth={6} />
					<g transform="translate(0 -140) scale(0.8)"><Icone n={ic as string} c={c as string} f={f} /></g>
					<Txt y={60} tam={Math.min(64, 720 / ((it as {txt: string}).txt.length * 0.47))} f={TIT} peso={400} c={c as string}>{(it as {txt: string}).txt}</Txt>
					<Txt y={160} tam={Math.min(44, 720 / ((it as {sub: string}).sub.length * 0.6))}>{(it as {sub: string}).sub}</Txt>
				</g>
			))}
			<g opacity={kb}><Txt x={960} y={545} tam={60} f={TIT} peso={400} c={C.cinza}>VS</Txt></g>
		</g>
	);
};

const thumbs: React.FC<P> = ({b, f, v}) => {
	const W = 640, H = 360;
	const ka = ap(f, 2), kb = ap(f, tw(b, v.wa));
	const tm = tw(b, v.wb);
	let esq: React.ReactNode, dir: React.ReactNode, rotE = '', rotD = '';
	if (v.modo === 'poluida') {
		esq = <Thumb w={W} h={H} c1={C.verde} c2={C.azul} poluida txt="WATCH THIS NOW!!! INSANE TIPS" rosto="feliz" f={f} />;
		dir = <Thumb w={W} h={H} c1={C.vermelho} c2="#5A0D18" rosto="surpresa" contorno f={f} />;
		rotE = 'TOO MUCH'; rotD = 'ONE IDEA';
	} else if (v.modo === 'texto') {
		esq = <Thumb w={W} h={H} c1={C.azul} c2={C.roxo} poluida={false} txt="MY VIDEO ABOUT EDITING TIPS" rosto={undefined} f={f} />;
		dir = <Thumb w={W} h={H} c1={C.laranja} c2={C.vermelho} txt="3 WAYS?" rosto="curioso" f={f} />;
		rotE = 'REPEATS THE TITLE'; rotD = '≤ 4 WORDS';
	} else {
		esq = <Thumb w={W} h={H} c1="#6F7486" c2="#4E5263" rosto="neutro" apagada txt="tips" txtCor="#8D92A3" f={f} />;
		dir = <Thumb w={W} h={H} c1={C.amarelo} c2={C.laranja} rosto="surpresa" contorno txt="WOW" txtCor="#fff" f={f} />;
		rotE = 'LOW CONTRAST'; rotD = 'HIGH CONTRAST';
	}
	return (
		<g>
			<g transform={pop(ka, 200, 260)}>
				{esq}
				<g opacity={lin(f, tm, 8)}>
					<g transform={`translate(${W - 10} 0) scale(0.4)`}><Icone n="xis" /></g>
					<Txt x={W / 2} y={H + 80} tam={50} f={TIT} peso={400} c={C.vermelho}>{rotE}</Txt>
				</g>
			</g>
			<g transform={pop(kb, 1080, 260)}>
				{dir}
				<g transform={`translate(${W - 10} 0) scale(0.4)`}><Icone n="check" /></g>
				<Txt x={W / 2} y={H + 80} tam={50} f={TIT} peso={400} c={C.verde}>{rotD}</Txt>
			</g>
			{v.modo === 'texto' && (
				<g opacity={lin(f, tm, 12)}>
					<Txt x={1400} y={790} tam={34} peso={700} c={C.cinza}>title: “I edited the same video 3 ways…”</Txt>
					<Txt x={1400} y={850} tam={40} c={C.amarelo}>thumbnail + title = one story</Txt>
				</g>
			)}
			{v.itens && v.itens.map((it: {w: string; txt: string}, i: number) => (
				<g key={i} transform={pop(ap(f, tw(b, it.w)), 1180 + i * 0, 0)}>
					<g transform={`translate(${-60 + i * 230} ${760})`}>
						<rect x={0} y={-36} width={210} height={64} rx={32} fill={C.card} stroke={C.amarelo} strokeWidth={3} />
						<Txt x={105} y={8} tam={26} c={C.amarelo}>{it.txt}</Txt>
					</g>
				</g>
			))}
		</g>
	);
};

const rostos: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	const ex: Expr[] = ['surpresa', 'curioso', 'medo'];
	const rot = ['SURPRISE', 'CURIOSITY', 'FEAR'];
	const cs: [string, string][] = [[C.amarelo, C.laranja], [C.azul, C.roxo], [C.roxo, '#2A0F4A']];
	return (
		<g>
			{ex.map((e, i) => (
				<g key={e} transform={pop(ap(f, ts[i]), 160 + i * 560 + 250, 440)}>
					<g transform="translate(-250 -141)"><Thumb w={500} h={282} c1={cs[i][0]} c2={cs[i][1]} rosto={e} contorno txt={['NO WAY', '???', "DON'T"][i]} f={f} /></g>
					<Txt y={230} tam={56} f={TIT} peso={400} c={[C.amarelo, C.azul, C.roxo][i]}>{rot[i]}</Txt>
				</g>
			))}
		</g>
	);
};

const abtest: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const vals = [0.31, 0.52, 0.17];
	return (
		<g>
			<Titulo txt="THUMBNAIL TEST" f={f} y={200} c={C.cinza} tam={50} />
			{['A', 'B', 'C'].map((l, i) => {
				const k = ap(f, t + i * 5);
				const kv = ease(lin(f, t + 25 + i * 4, 40));
				const win = i === 1 && f > t2 + 20;
				const x = 230 + i * 520;
				return (
					<g key={l} transform={`translate(${x} ${300 + (1 - k) * 40})`} opacity={k}>
						{win && <rect x={-14} y={-14} width={488} height={281} rx={24} fill="none" stroke={C.verde} strokeWidth={8} />}
						<Thumb w={460} h={253} c1={[C.azul, C.vermelho, C.verde][i]} c2={C.fundo2} rosto={(['neutro', 'surpresa', 'feliz'] as Expr[])[i]} contorno={i === 1} txt={['tips', 'WHY?!', 'easy'][i]} f={f} />
						<Txt x={-10} y={-30} tam={44} f={TIT} peso={400} anc="start" c={C.cinza}>{l}</Txt>
						<rect x={0} y={300} width={460} height={50} rx={25} fill={C.card} />
						<rect x={0} y={300} width={460 * vals[i] * kv * 1.6} height={50} rx={25} fill={win ? C.verde : C.cinza} />
						<Txt x={230} y={430} tam={60} f={TIT} peso={400} c={win ? C.verde : C.texto}>{`${Math.round(vals[i] * 100 * kv)}%`}</Txt>
						{win && <g transform={pop(ap(f, t2 + 20), 230, 520)}><Txt tam={40} c={C.verde}>★ WINNER</Txt></g>}
					</g>
				);
			})}
		</g>
	);
};

const intro_lenta: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const prog = lin(f, t, t2 - t + 10);
	const pct = Math.round(100 - prog * 58);
	return (
		<g>
			<g transform="translate(260 230)">
				<rect width={760} height={428} rx={24} fill="#202435" />
				<g transform="translate(380 260)"><Rosto e="feliz" s={1.4} f={f} /></g>
				<g transform={pop(ap(f, t), 380, 70)}>
					<rect x={-300} y={-45} width={600} height={80} rx={40} fill="#fff" />
					<Txt y={10} tam={34} c={C.fundo}>“Hey guys, how is it going…”</Txt>
				</g>
				<rect y={450} width={760} height={12} rx={6} fill={C.card2} />
				<rect y={450} width={760 * prog * 0.35} height={12} rx={6} fill={C.vermelho} />
				<Txt x={0} y={500} tam={30} anc="start" c={C.cinza} peso={700}>{`0:${String(Math.round(prog * 30)).padStart(2, '0')}`}</Txt>
			</g>
			<g transform="translate(1400 420)">
				<Txt y={-120} tam={40} c={C.cinza}>STILL WATCHING</Txt>
				<Txt y={60} tam={200} f={TIT} peso={400} c={pct < 70 ? C.vermelho : C.texto}>{`${pct}%`}</Txt>
			</g>
			<g transform={pop(ap(f, t2), 1400, 720)}>
				<rect x={-250} y={-50} width={500} height={90} rx={45} fill={C.vermelho} />
				<Txt y={12} tam={40}>← BACK TO THE FEED</Txt>
			</g>
		</g>
	);
};

const gancho: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	const rot = ['PROMISE', 'CONFLICT', 'PAYOFF'];
	const ex = v.exemplo ? ['“0 → 100K subscribers in 1 year”', '“…but one mistake almost ruined it”', '“…today: how to avoid it”'] : ['confirm what the title promised', 'a problem or a question', 'what they gain by staying'];
	const cs = [C.verde, C.vermelho, C.amarelo];
	return (
		<g>
			<Titulo txt={v.exemplo ? 'EXAMPLE' : 'THE HOOK IN 3 PARTS'} f={f} y={200} c={C.cinza} tam={50} />
			{rot.map((r, i) => {
				const k = ap(f, ts[i], 12);
				const x = 360 + i * 600;
				return (
					<g key={r} transform={pop(k, x, 520)}>
						<rect x={-270} y={-230} width={540} height={460} rx={32} fill={C.card} stroke={cs[i]} strokeWidth={5} />
						<circle cy={-150} r={50} fill={cs[i]} />
						<Txt y={-130} tam={56} f={TIT} peso={400} c={C.fundo}>{i + 1}</Txt>
						<Txt y={-20} tam={64} f={TIT} peso={400} c={cs[i]}>{r}</Txt>
						{quebrar(ex[i], 20).map((l, j) => <Txt key={j} y={70 + j * 50} tam={40} peso={700}>{l}</Txt>)}
					</g>
				);
			})}
			{[0, 1].map((i) => <path key={i} d={`M${650 + i * 600} 520 l40 0 m-16 -16 l16 16 l-16 16`} fill="none" stroke={C.cinza} strokeWidth={6} opacity={lin(f, ts[i + 1], 8)} />)}
		</g>
	);
};

const antesdepois: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const sl = ease(lin(f, t2, 22));
	const W = 900, H = 506;
	return (
		<g>
			<g transform={`translate(160 230) scale(${ap(f, t)})`}>
				<defs>
					<clipPath id="ad">
						<rect x={W * (1 - sl)} y={0} width={W * sl} height={H} />
					</clipPath>
				</defs>
				<Thumb w={W} h={H} apagada rosto="neutro" txt="BEFORE" txtCor="#aaa" f={f} />
				<g clipPath="url(#ad)"><Thumb w={W} h={H} c1={C.amarelo} c2={C.vermelho} rosto="surpresa" contorno txt="AFTER" txtCor="#fff" f={f} /></g>
				<rect x={W * (1 - sl) - 4} y={0} width={8} height={H} fill="#fff" opacity={sl > 0 && sl < 1 ? 1 : 0} />
			</g>
			{v.itens.map((it: {w: string; txt: string}, i: number) => (
				<g key={i} transform={`translate(1130 ${380 + i * 140})`}>
					<Pilula txt={it.txt} k={ap(f, tw(b, it.w))} c={i ? 'azul' : 'amarelo'} maxW={650} tam={38} />
				</g>
			))}
		</g>
	);
};

const cortes: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	const segs = [{w: 1, cut: -1}, {w: 0.6, cut: 1}, {w: 1.2, cut: -1}, {w: 0.7, cut: 0}, {w: 1, cut: -1}, {w: 0.5, cut: 2}, {w: 1.1, cut: -1}];
	let x = 260;
	return (
		<g>
			<Titulo txt="CUT IT" f={f} y={220} c={C.cinza} tam={50} />
			{segs.map((s, i) => {
				const cut = s.cut >= 0 ? ease(lin(f, ts[s.cut] + 10, 14)) : 0;
				const w = s.w * 200 * (1 - cut);
				const x0 = x;
				x += w + 14 * (1 - cut);
				const isCut = s.cut >= 0;
				const marca = isCut ? lin(f, ts[s.cut], 6) : 0;
				return (
					<g key={i} opacity={1 - cut}>
						<rect x={x0} y={460} width={Math.max(0, w)} height={140} rx={16} fill={isCut && marca > 0 ? C.vermelho : C.azul} opacity={isCut ? 0.9 : 0.75} />
						{isCut && marca > 0 && (
							<g>
								<Txt x={x0 + w / 2} y={420} tam={34} c={C.vermelho}>{v.itens[s.cut]}</Txt>
								<g transform={`translate(${x0 + w / 2} 680) scale(0.4)`}><Icone n="tesoura" c={C.vermelho} /></g>
							</g>
						)}
					</g>
				);
			})}
			<line x1={260} y1={630} x2={1660} y2={630} stroke={C.linha} strokeWidth={3} />
		</g>
	);
};

const ciclo: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const fecha = ease(lin(f, t2, 20));
	const ang = 270 + fecha * 90;
	const R = 190;
	const a1 = (-90 * Math.PI) / 180, a2 = ((ang - 90) * Math.PI) / 180;
	const d = `M${Math.cos(a1) * R} ${Math.sin(a1) * R} A${R} ${R} 0 ${ang > 180 ? 1 : 0} 1 ${Math.cos(a2) * R} ${Math.sin(a2) * R}`;
	const kd = ease(lin(f, 2, 25));
	return (
		<g>
			<g transform="translate(560 520)">
				<path d={d} fill="none" stroke={fecha >= 1 ? C.verde : C.amarelo} strokeWidth={34} strokeLinecap="round" strokeDasharray={`${kd * 1300} 2000`} />
				<Txt y={30} tam={80} f={TIT} peso={400} c={fecha >= 1 ? C.verde : C.amarelo}>{fecha >= 1 ? 'CLOSED' : 'OPEN'}</Txt>
				<Txt y={-260} tam={40} c={C.cinza}>CURIOSITY LOOP</Txt>
			</g>
			<g transform={pop(ap(f, t), 1300, 480)}>
				<rect x={-430} y={-140} width={860} height={260} rx={40} fill="#fff" />
				<path d="M-300 115 L-360 190 L-230 115Z" fill="#fff" />
				{quebrar(v.frase, 28).map((l, i) => <Txt key={i} y={-55 + i * 60} tam={44} c={C.fundo}>{l}</Txt>)}
			</g>
		</g>
	);
};

const ritmo: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	const rot = ['CUT', 'ZOOM', 'TEXT', 'IMAGE', 'SFX'];
	const ics: IcNome[] = ['tesoura', 'olho', 'balao', 'presente', 'sino'];
	let att = 1 - Math.min(1, f / 400) * 0.6;
	for (const t of ts) if (f >= t) att = Math.min(1, 0.45 + Math.max(0, 1 - (f - t) / 120) * 0.55);
	return (
		<g>
			{rot.map((r, i) => (
				<g key={r} transform={pop(ap(f, ts[i], 10), 330 + i * 315, 450)}>
					<rect x={-130} y={-130} width={260} height={260} rx={36} fill={C.card} stroke={[C.vermelho, C.azul, C.amarelo, C.verde, C.roxo][i]} strokeWidth={5} />
					<g transform="translate(0 -20) scale(0.6)"><Icone n={ics[i]} f={f} c={[C.vermelho, C.azul, C.amarelo, C.verde, C.roxo][i]} /></g>
					<Txt y={95} tam={40} f={TIT} peso={400}>{r}</Txt>
				</g>
			))}
			<Txt x={330} y={720} tam={34} anc="start" c={C.cinza}>ATTENTION</Txt>
			<rect x={560} y={688} width={1100} height={44} rx={22} fill={C.card} />
			<rect x={560} y={688} width={1100 * att} height={44} rx={22} fill={att > 0.7 ? C.verde : att > 0.5 ? C.amarelo : C.vermelho} />
		</g>
	);
};

const duracao: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const k1 = ease(lin(f, t, 20)), k2 = ease(lin(f, t + 12, 20));
	const segA = [1, 0, 1, 0, 0, 1, 0, 1, 0, 1];
	return (
		<g>
			<Txt x={260} y={340} tam={44} anc="start" peso={700}>10:00 video</Txt>
			{segA.map((s, i) => <rect key={i} x={260 + i * 140} y={370} width={130 * k1} height={110} rx={12} fill={s ? C.azul : C.card2} />)}
			<g opacity={k1}><Txt x={1660} y={340} tam={34} anc="end" c={C.cinza}>▇ content  ▇ filler</Txt></g>
			<Txt x={260} y={600} tam={44} anc="start" peso={700}>5:00 video</Txt>
			{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={260 + i * 140} y={630} width={130 * k2} height={110} rx={12} fill={C.verde} />)}
			<g transform={pop(ap(f, t2), 1180, 690)}>
				<rect x={-150} y={-50} width={300} height={90} rx={45} fill={C.verde} />
				<Txt y={12} tam={44} c={C.fundo}>WINS ★</Txt>
			</g>
		</g>
	);
};

const blocos: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	const tb = tw(b, v.w);
	const pos = interpolate(ease(lin(f, tb + 10, 25)), [0, 1], [0, 2]);
	const rot = ['BEGINNING', 'MIDDLE', 'END'];
	return (
		<g>
			{rot.map((r, i) => (
				<g key={r} transform={pop(ap(f, ts[i] - 4), 420 + i * 540, 560)}>
					<rect x={-250} y={-120} width={500} height={240} rx={30} fill={C.card} stroke={C.linha} strokeWidth={4} />
					<Txt y={20} tam={64} f={TIT} peso={400}>{r}</Txt>
				</g>
			))}
			<g transform={pop(ap(f, tb), 420 + pos * 540 + (pos > 1.5 ? 100 : 0), 340)}>
				<g transform="scale(0.55)"><Icone n="estrela" c={C.amarelo} /></g>
				<Txt y={-80} tam={36} c={C.amarelo}>BEST POINT</Txt>
			</g>
		</g>
	);
};

const telafinal: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w);
	const k = ap(f, t - 6);
	return (
		<g>
			<rect x={260} y={200} width={1400} height={700} rx={30} fill="#1A1D2A" />
			<Txt x={960} y={290} tam={44} c={C.cinza} op={1 - k * 0.6}>end screen</Txt>
			<g transform={`translate(${380} ${370 + (1 - k) * 60})`} opacity={k}>
				<Txt x={0} y={-20} tam={36} anc="start" c={C.amarelo}>▶ WATCH NEXT</Txt>
				<CardVideo w={560} h={315} c1={C.vermelho} c2={C.laranja} rosto="surpresa" txt="PART 2" f={f} titulo="Part 2: the mistake nobody talks about" canal="You" views="next" />
			</g>
			<g transform={`translate(${1000} ${370 + (1 - k) * 80})`} opacity={k}>
				<CardVideo w={560} h={315} c1={C.azul} c2={C.roxo} rosto="curioso" txt="DAY 30" f={f} titulo="I tried this for 30 days" canal="You" views="playlist" />
			</g>
			{k > 0.5 && <Cursor x={interpolate(lin(f, t + 5, 20), [0, 1], [1500, 700])} y={interpolate(lin(f, t + 5, 20), [0, 1], [900, 540])} clique={lin(f, t + 28, 14)} />}
		</g>
	);
};

const studio: React.FC<P> = ({b, f, v}) => {
	const [t1, t2] = tws(b, v.ws);
	const tiles = v.foco === 'ctr'
		? [{r: 'Impressions', n: '48.2K', t: t1, c: C.azul}, {r: 'Impressions CTR', n: '6.8%', t: t2, c: C.amarelo}, {r: 'Views', n: '3.3K', t: -1, c: C.cinza}, {r: 'Avg view duration', n: '4:12', t: -1, c: C.cinza}]
		: [{r: 'Views', n: '3.3K', t: -1, c: C.cinza}, {r: 'Impressions CTR', n: '6.8%', t: -1, c: C.cinza}, {r: 'Avg view duration', n: '4:12', t: t1, c: C.verde}, {r: 'Avg % viewed', n: '47%', t: t2, c: C.roxo}];
	return (
		<g>
			<rect x={200} y={180} width={1520} height={700} rx={30} fill="#151826" stroke={C.linha} strokeWidth={3} />
			<Txt x={250} y={250} tam={36} anc="start" c={C.cinza}>Channel analytics · last 28 days</Txt>
			{tiles.map((ti, i) => {
				const on = ti.t >= 0 && f >= ti.t;
				const k = on ? ap(f, ti.t, 10) : 0;
				return (
					<g key={i} transform={`translate(${250 + i * 360} 300)`} opacity={ap(f, i * 3)}>
						<rect width={330} height={190} rx={22} fill={on ? C.card2 : C.card} stroke={on ? ti.c : C.linha} strokeWidth={on ? 6 : 3} transform={`translate(165 95) scale(${1 + k * 0.06}) translate(-165 -95)`} />
						<Txt x={28} y={55} tam={28} anc="start" c={C.cinza} peso={700}>{ti.r}</Txt>
						<Txt x={28} y={150} tam={76} f={TIT} peso={400} anc="start" c={on ? ti.c : C.texto}>{ti.n}</Txt>
					</g>
				);
			})}
			<polyline points={Array.from({length: 28}, (_, i) => `${270 + i * 52},${820 - (60 + Math.sin(i * 0.7) * 30 + i * 6) * ease(lin(f, 4 + i, 12))}`).join(' ')} fill="none" stroke={C.azul} strokeWidth={6} strokeLinejoin="round" />
		</g>
	);
};

const barras: React.FC<P> = ({b, f, v}) => {
	const vals = [4.1, 5.6, 3.8, 7.9, 5.0, 4.4, 8.6, 6.1];
	const t = tw(b, v.w), tm = tw(b, v.media);
	const med = vals.reduce((a, c) => a + c, 0) / vals.length;
	const y0 = 800, esc = 55;
	return (
		<g>
			<Titulo txt="CTR · YOUR LAST 8 VIDEOS" f={f} y={200} c={C.cinza} tam={50} />
			{vals.map((val, i) => {
				const k = ease(lin(f, t - 10 + i * 3, 18));
				const acima = f >= tm + 10 && val > med;
				return (
					<g key={i}>
						<Barra x={380 + i * 150} y={y0 - val * esc} w={110} h={val * esc} c={acima ? C.verde : C.card2} k={k} />
						<Txt x={435 + i * 150} y={y0 - val * esc * k - 20} tam={34} op={k} c={acima ? C.verde : C.texto}>{`${val}%`}</Txt>
					</g>
				);
			})}
			<g opacity={lin(f, tm, 12)}>
				<line x1={350} y1={y0 - med * esc} x2={1600} y2={y0 - med * esc} stroke={C.amarelo} strokeWidth={5} strokeDasharray="16 12" />
				<Txt x={1610} y={y0 - med * esc + 12} tam={34} anc="start" c={C.amarelo}>{`your avg ${med.toFixed(1)}%`}</Txt>
			</g>
		</g>
	);
};

const diagnostico: React.FC<P> = ({b, f}) => {
	const t1 = tw(b, 'low'), t1b = tw(b, 'title'), t2 = tw(b, 'good'), t2b = tw(b, 'intro');
	const linha = (y: number, ta: number, tb: number, a: string, sub: string, z: string, c: string) => (
		<g>
			<g transform={pop(ap(f, ta), 520, y)}>
				<rect x={-330} y={-100} width={660} height={200} rx={30} fill={C.card} stroke={c} strokeWidth={5} />
				<Txt y={-5} tam={56} f={TIT} peso={400} c={c}>{a}</Txt>
				<Txt y={60} tam={34} c={C.cinza}>{sub}</Txt>
			</g>
			<path d={`M880 ${y} l120 0 m-28 -28 l28 28 l-28 28`} fill="none" stroke={C.cinza} strokeWidth={8} opacity={lin(f, tb - 6, 8)} />
			<g transform={pop(ap(f, tb), 1350, y)}>
				<rect x={-320} y={-80} width={640} height={160} rx={30} fill={c} />
				<Txt y={20} tam={52} f={TIT} peso={400} c={C.fundo}>{z}</Txt>
			</g>
		</g>
	);
	return (
		<g>
			{linha(370, t1, t1b, 'LOW CTR', '', 'FIX TITLE / THUMBNAIL', C.amarelo)}
			{linha(680, t2, t2b, 'GOOD CTR', '+ low retention', 'FIX INTRO / PACING', C.azul)}
		</g>
	);
};

const trafego: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2), t3 = tw(b, v.w3);
	const it = [['Browse (home page)', 46, true], ['Suggested videos', 31, true], ['YouTube search', 14, false], ['External', 9, false]] as const;
	return (
		<g>
			<Titulo txt="TRAFFIC SOURCES" f={f} y={200} c={C.cinza} tam={50} />
			{it.map(([r, p, bom], i) => {
				const k = ease(lin(f, t + i * 5, 20));
				const hl = bom && f >= t2;
				return (
					<g key={r} transform={`translate(300 ${310 + i * 130})`}>
						<Txt x={0} y={0} tam={34} anc="start" peso={700} c={hl ? C.verde : C.texto}>{r}</Txt>
						<rect x={0} y={20} width={1000} height={60} rx={30} fill={C.card} />
						<rect x={0} y={20} width={1000 * (p / 50) * k} height={60} rx={30} fill={hl ? C.verde : C.card2} />
						<Txt x={1030} y={68} tam={50} f={TIT} peso={400} anc="start" c={hl ? C.verde : C.texto}>{`${Math.round(p * k)}%`}</Txt>
					</g>
				);
			})}
			<g transform={pop(ap(f, t3), 1530, 420)}>
				<g transform="rotate(8)">
					<rect x={-160} y={-110} width={320} height={220} rx={30} fill={C.verde} />
					<Txt y={-20} tam={44} f={TIT} peso={400} c={C.fundo}>THE ALGORITHM</Txt>
					<Txt y={40} tam={44} f={TIT} peso={400} c={C.fundo}>LIKES YOU ✓</Txt>
				</g>
			</g>
		</g>
	);
};

const linhas24: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const x0 = 330, x1 = 1500, y0 = 800, y1 = 300;
	const linha = (alt: number, prog: number) =>
		Array.from({length: Math.max(2, Math.floor(prog * 48) + 1)}, (_, i) => {
			const u = i / 48;
			return `${x0 + u * (x1 - x0)},${y0 - alt * (1 - Math.exp(-u * 3)) * (y0 - y1)}`;
		}).join(' ');
	const p1 = ease(lin(f, t - 10, 30)), p2 = ease(lin(f, t2 - 10, 30));
	return (
		<g>
			<Titulo txt="FIRST 24 HOURS" f={f} y={200} c={C.cinza} tam={50} />
			<line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.linha} strokeWidth={4} />
			<Txt x={x0} y={y0 + 45} tam={28} anc="start" c={C.cinza} peso={700}>0h</Txt>
			<Txt x={x1} y={y0 + 45} tam={28} anc="end" c={C.cinza} peso={700}>24h</Txt>
			{[0.35, 0.42, 0.3, 0.38].map((a, i) => <polyline key={i} points={linha(a, p1)} fill="none" stroke={C.cinza} strokeWidth={5} opacity={0.5} />)}
			<polyline points={linha(0.95, p2)} fill="none" stroke={C.vermelho} strokeWidth={9} strokeLinejoin="round" />
			<g transform={pop(ap(f, t2 + 20), 1640, 330)}>
				<Txt tam={44} c={C.vermelho}>ABOVE NORMAL</Txt>
				<Txt y={60} tam={36} c={C.amarelo}>→ make more!</Txt>
			</g>
			<g opacity={p1}><Txt x={1520} y={y0 - 0.38 * 0.95 * (y0 - y1)} tam={30} anc="start" c={C.cinza}>your usual</Txt></g>
		</g>
	);
};

const ciclo_exp: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	const rot = ['TEST', 'LEARN', 'ADJUST'];
	const ics: IcNome[] = ['play', 'grafico', 'ferramenta'];
	const gira = f * 0.3;
	return (
		<g transform="translate(960 540)">
			<circle r={280} fill="none" stroke={C.linha} strokeWidth={6} strokeDasharray="20 18" transform={`rotate(${gira})`} />
			{rot.map((r, i) => {
				const a = ((-90 + i * 120) * Math.PI) / 180;
				return (
					<g key={r} transform={pop(ap(f, ts[i]), Math.cos(a) * 280, Math.sin(a) * 280)}>
						<circle r={120} fill={C.card} stroke={[C.vermelho, C.azul, C.verde][i]} strokeWidth={6} />
						<g transform="translate(0 -20) scale(0.4)"><Icone n={ics[i]} f={f} c={[C.vermelho, C.azul, C.verde][i]} /></g>
						<Txt y={70} tam={40} f={TIT} peso={400}>{r}</Txt>
					</g>
				);
			})}
			<Txt y={20} tam={48} f={TIT} peso={400} c={C.cinza}>REPEAT</Txt>
		</g>
	);
};

const calendario: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const dias = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
	return (
		<g>
			<g transform={pop(ap(f, 2), 330, 520)}>
				<rect x={-200} y={-230} width={400} height={460} rx={30} fill={C.card} stroke={C.vermelho} strokeWidth={4} />
				<Txt y={-160} tam={40} f={TIT} peso={400} c={C.vermelho}>3 RUSHED / WEEK</Txt>
				<rect x={-90} y={-90} width={160} height={260} rx={20} fill="none" stroke={C.cinza} strokeWidth={10} />
				<rect x={-30} y={-110} width={40} height={24} rx={6} fill={C.cinza} />
				<rect x={-75} y={110} width={130} height={45} rx={10} fill={C.vermelho} opacity={0.5 + Math.sin(f * 0.3) * 0.5} />
				<Txt y={210} tam={34} c={C.cinza}>burnout</Txt>
			</g>
			<g transform="translate(700 260)">
				{dias.map((d, i) => <Txt key={d} x={i * 150 + 65} y={0} tam={30} c={i === 3 ? C.amarelo : C.cinza}>{d}</Txt>)}
				{[0, 1, 2, 3].map((s) =>
					dias.map((d, i) => {
						const marcado = i === 3 && f >= (s === 0 ? t : t2 + s * 8);
						return (
							<g key={`${s}${d}`} transform={`translate(${i * 150} ${30 + s * 140})`}>
								<rect width={130} height={120} rx={18} fill={marcado ? C.vermelho : C.card} />
								{marcado && <g transform={`translate(65 60) scale(${0.28 * ap(f, s === 0 ? t : t2 + s * 8)})`}><Icone n="play" c="#fff" /></g>}
							</g>
						);
					}),
				)}
			</g>
		</g>
	);
};

const serie: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const subs = Math.round(interpolate(f, [t2 - 20, t2 + 30], [1200, 1850], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
	return (
		<g>
			{[0, 1, 2].map((i) => (
				<g key={i} transform={pop(ap(f, t + i * 10), 250 + i * 520, 330)}>
					<Thumb w={440} h={248} c1={C.roxo} c2={C.azul} rosto={(['surpresa', 'curioso', 'feliz'] as Expr[])[i]} txt={`EP. ${i + 1}`} f={f} />
					{i < 2 && <path d="M455 124 l40 0 m-16 -16 l16 16 l-16 16" fill="none" stroke={C.cinza} strokeWidth={6} />}
				</g>
			))}
			<g transform={pop(ap(f, t2 - 20), 960, 760)}>
				<rect x={-330} y={-80} width={660} height={160} rx={40} fill={C.card} />
				<g transform="translate(-240 0) scale(0.45)"><Icone n="pessoa" c={C.vermelho} /></g>
				<Txt x={40} y={22} tam={70} f={TIT} peso={400}>{`${subs.toLocaleString('en-US')} subs`}</Txt>
			</g>
		</g>
	);
};

const shorts: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const k = ap(f, t - 4);
	return (
		<g>
			<g transform={`translate(560 ${540 + (1 - k) * 300})`} opacity={k}>
				<rect x={-210} y={-380} width={420} height={760} rx={50} fill="#000" stroke={C.linha} strokeWidth={8} />
				<g transform="translate(-190 -350)"><Thumb w={380} h={680} c1={C.rosa} c2={C.roxo} rosto="surpresa" txt="" dur="0:42" f={f} /></g>
				<Txt y={-230} tam={50} f={TIT} peso={400} c={C.amarelo} borda="#000">QUICK TIP #3</Txt>
				<rect x={-190} y={330} width={380 * ((f % 90) / 90)} height={8} fill={C.vermelho} />
			</g>
			<path d="M820 540 Q 960 420 1100 540" fill="none" stroke={C.amarelo} strokeWidth={8} strokeDasharray="16 12" opacity={lin(f, t2 - 10, 10)} />
			<g transform={pop(ap(f, t2 - 5), 1400, 540)}>
				<rect x={-280} y={-200} width={560} height={400} rx={36} fill={C.card} />
				<circle cy={-80} r={70} fill={C.vermelho} />
				<Txt y={30} tam={50} f={TIT} peso={400}>YOUR CHANNEL</Txt>
				<rect x={-130} y={80} width={260} height={70} rx={35} fill={C.vermelho} />
				<Txt y={127} tam={30}>SUBSCRIBE</Txt>
			</g>
		</g>
	);
};

const playlist: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const atual = f < t ? 0 : Math.min(3, 1 + Math.floor((f - t) / 45));
	const tempo = Math.round(4 + f / 8);
	return (
		<g>
			<rect x={330} y={200} width={900} height={700} rx={30} fill={C.card} />
			<Txt x={380} y={270} tam={40} anc="start" f={TIT} peso={400}>PLAYLIST · EDITING BASICS</Txt>
			{[0, 1, 2, 3].map((i) => (
				<g key={i} transform={`translate(380 ${310 + i * 145})`}>
					<rect x={-20} y={-10} width={860} height={135} rx={18} fill={i === atual ? C.card2 : 'none'} stroke={i === atual ? C.vermelho : 'none'} strokeWidth={4} />
					<Thumb w={200} h={112} c1={[C.azul, C.verde, C.laranja, C.roxo][i]} c2={C.fundo2} rosto={(['feliz', 'curioso', 'surpresa', 'medo'] as Expr[])[i]} f={f} dur={`${8 + i}:0${i}`} />
					<Txt x={230} y={50} tam={34} anc="start" peso={700}>{`Part ${i + 1}: ${['Cuts', 'Color', 'Sound', 'Export'][i]}`}</Txt>
					{i === atual && <Txt x={230} y={95} tam={28} anc="start" c={C.vermelho} peso={700}>▶ NOW PLAYING</Txt>}
				</g>
			))}
			<g transform={pop(ap(f, t2 - 10), 1480, 540)}>
				<Txt y={-60} tam={40} c={C.cinza}>WATCH TIME</Txt>
				<Txt y={60} tam={130} f={TIT} peso={400} c={C.verde}>{`${tempo} min`}</Txt>
			</g>
		</g>
	);
};

const comunidade: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const k2 = ease(lin(f, t2, 30));
	const nos = Array.from({length: 9}, (_, i) => [1350 + Math.cos(i * 0.7) * 240, 520 + Math.sin(i * 0.7) * 240] as [number, number]);
	return (
		<g>
			{[0, 1, 2].map((i) => {
				const k = ap(f, t + i * 12, 12);
				const resp = i % 2 === 1;
				return (
					<g key={i} opacity={k} transform={`translate(${(resp ? 380 : 260) + (1 - k) * 40} ${290 + i * 170})`}>
						<circle cx={40} cy={50} r={40} fill={resp ? C.vermelho : [C.azul, C.verde, C.rosa][i]} />
						<rect x={100} y={0} width={560} height={110} rx={26} fill={resp ? C.card2 : C.card} />
						<Txt x={130} y={42} tam={24} anc="start" c={resp ? C.vermelho : C.cinza} peso={700}>{resp ? '@you · creator' : ['@ana', '', '@leo'][i]}</Txt>
						<Txt x={130} y={84} tam={32} anc="start" peso={700}>{['Loved this, part 2 please!', 'Thank you! Part 2 is coming 🙌', 'Best tutorial so far'][i]}</Txt>
						<g transform="translate(630 25) scale(0.14)"><Icone n="like" c={C.vermelho} /></g>
					</g>
				);
			})}
			{nos.map((a, i) => nos.slice(i + 1).filter((_, j) => (i + j) % 3 === 0).map((c, j) => <line key={`${i}${j}`} x1={a[0]} y1={a[1]} x2={a[0] + (c[0] - a[0]) * k2} y2={a[1] + (c[1] - a[1]) * k2} stroke={C.linha} strokeWidth={3} />))}
			{nos.map((n, i) => <g key={i} transform={`translate(${n[0]} ${n[1]}) scale(${0.22 * ap(f, t2 + i * 2)})`}><Icone n="pessoa" c={[C.azul, C.verde, C.rosa, C.amarelo][i % 4]} /></g>)}
			<g opacity={k2}><Txt x={1350} y={540} tam={44} f={TIT} peso={400} c={C.amarelo}>COMMUNITY</Txt></g>
		</g>
	);
};

const escada: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	const tg = tw(b, v.w);
	const rot: string[] = v.rot ?? ['HOOK', 'THUMBNAIL', 'PACING'];
	return (
		<g>
			{rot.map((r, i) => {
				const k = ap(f, ts[i] - 4, 12);
				return (
					<g key={r} opacity={Math.min(1, k * 2)} transform={`translate(${330 + i * 330} ${780 - i * 150 + (1 - k) * 40})`}>
						<rect width={330} height={150 + i * 150} rx={12} fill={[C.azul, C.roxo, C.rosa][i]} />
						<Txt x={165} y={70} tam={44} f={TIT} peso={400}>{r}</Txt>
						<Txt x={165} y={120} tam={30} c={C.fundo} peso={700}>{v.sub?.[i] ?? '+1%'}</Txt>
					</g>
				);
			})}
			<g transform={pop(ap(f, tg, 9), 1450, 330)}>
				<g transform="scale(0.9)"><Icone n={v.ic ?? 'estrela'} c={C.amarelo} f={f} /></g>
				<Txt y={170} tam={70} f={TIT} peso={400} c={C.amarelo}>{v.fimTxt ?? 'BIG RESULTS'}</Txt>
			</g>
		</g>
	);
};

const RECAP = [
	['People click', 'They keep watching', 'They are satisfied'],
	['Proven demand', 'Curious + honest titles', 'Simple, high-contrast thumbnails'],
	['Straight to the point', 'Curiosity loops', 'Cut the boring parts', 'Use your data'],
];
const checklist: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	const itens: string[] = v.itens ?? RECAP[v.parte];
	const y0 = 540 - ((itens.length - 1) * 130) / 2;
	return (
		<g>
			<Titulo txt={v.titulo ?? ['THE ALGORITHM MEASURES', 'BEFORE THE CLICK', 'AFTER THE CLICK'][v.parte]} f={f} y={y0 - 120} c={C.cinza} tam={50} />
			{itens.map((it, i) => {
				const k = ap(f, ts[i] - 3, 12);
				return (
					<g key={it} transform={`translate(560 ${y0 + i * 130})`} opacity={Math.min(1, k * 2)}>
						<rect x={0} y={-50} width={800} height={100} rx={24} fill={C.card} />
						<g transform={`translate(50 0) scale(${0.27 * k})`}><Icone n="check" /></g>
						<Txt x={100} y={16} tam={44} anc="start">{it}</Txt>
					</g>
				);
			})}
		</g>
	);
};

const pergunta: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w);
	const txt: string = v.resposta ?? 'The first tip I will try is...';
	const n = Math.floor(Math.max(0, f - t - 10) / 2.5);
	return (
		<g>
			<g transform={pop(ap(f, 2), 960, 330, 1.1)}>
				<Txt tam={76} f={TIT} peso={400} c={C.amarelo}>{v.titulo ?? 'WHICH TIP WILL YOU TRY FIRST?'}</Txt>
			</g>
			<g transform={pop(ap(f, t - 4), 960, 580)}>
				<rect x={-600} y={-90} width={1200} height={180} rx={30} fill={C.card} stroke={C.linha} strokeWidth={3} />
				<circle cx={-510} cy={0} r={46} fill={C.azul} />
				<Txt x={-440} y={-20} tam={28} anc="start" c={C.cinza} peso={700}>Add a comment...</Txt>
				<Txt x={-440} y={40} tam={44} anc="start" peso={700}>{txt.slice(0, n)}</Txt>
				{Math.floor(f / 15) % 2 === 0 && <rect x={-436 + largura(txt.slice(0, n), 44, CORPO) * 0.92} y={5} width={4} height={48} fill={C.texto} />}
				<rect x={380} y={-10} width={190} height={70} rx={35} fill={C.azul} />
				<Txt x={475} y={36} tam={30}>Comment</Txt>
			</g>
		</g>
	);
};

const cta: React.FC<P> = ({b, f, v}) => {
	const [t1, t2, t3] = tws(b, v.ws);
	const sub = f >= t2 + 10;
	const kc = ap(f, t3 - 5);
	const curX = f < t1 ? 1600 : f < t2 ? interpolate(lin(f, t1 - 15, 15), [0, 1], [1600, 470]) : f < t3 ? interpolate(lin(f, t2 - 12, 12), [0, 1], [470, 830]) : interpolate(lin(f, t3, 18), [0, 1], [830, 1420]);
	const curY = f < t3 ? 560 : interpolate(lin(f, t3, 18), [0, 1], [560, 520]);
	const clique = f >= t3 ? lin(f, t3 + 20, 14) : f >= t2 ? lin(f, t2, 14) : lin(f, t1, 14);
	return (
		<g>
			<g transform={pop(ap(f, 2), 440, 530)}>
				<rect x={-170} y={-70} width={340} height={140} rx={70} fill={f >= t1 ? C.texto : C.card} />
				<g transform="translate(-75 5) scale(0.42)"><Icone n="like" c={f >= t1 ? C.azul : C.cinza} /></g>
				<Txt x={40} y={22} tam={56} f={TIT} peso={400} c={f >= t1 ? C.fundo : C.texto}>LIKE</Txt>
			</g>
			<g transform={pop(ap(f, 6), 850, 530)}>
				<rect x={-200} y={-70} width={400} height={140} rx={70} fill={sub ? C.card2 : C.vermelho} />
				<Txt y={22} tam={50} f={TIT} peso={400}>{sub ? 'SUBSCRIBED' : 'SUBSCRIBE'}</Txt>
				{sub && <g transform={`translate(240 0) scale(${0.35 * ap(f, t2 + 10)})`}><Icone n="sino" c={C.amarelo} f={f} /></g>}
			</g>
			<g transform={`translate(1190 ${360 + (1 - kc) * 60})`} opacity={kc}>
				<Txt x={0} y={-25} tam={34} anc="start" c={C.amarelo}>▶ WATCH NEXT</Txt>
				<CardVideo w={540} h={304} c1={C.vermelho} c2={C.amarelo} rosto="surpresa" txt={v.prox?.txt ?? 'DAY 30'} f={f} titulo={v.prox?.titulo ?? 'I posted every week for 30 weeks'} canal="This channel" views="next up" />
			</g>
			<Cursor x={curX} y={curY} clique={clique} />
		</g>
	);
};

export const CENAS: Record<string, React.FC<P>> = {contador, grafico, feed, indice, capitulo, cards, ondas, funil, retencao, icones, texto, busca, outlier, comentarios, publico, titulos, icone, formulas, celular, versus, thumbs, rostos, abtest, intro_lenta, gancho, antesdepois, cortes, ciclo, ritmo, duracao, blocos, telafinal, studio, barras, diagnostico, trafego, linhas24, ciclo_exp, calendario, serie, shorts, playlist, comunidade, escada, checklist, pergunta, cta};
