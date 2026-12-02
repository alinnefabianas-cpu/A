// Cenas criadas para o vídeo "How to Get Your First 1,000 Subscribers".
import React from 'react';
import {interpolate} from 'remotion';
import {tw, tws} from './cenas';
import {C, Icone, Rosto, TIT, Thumb, Txt, ap, cor, ease, largura, lin, type Expr} from './prims';
import type {Bloco} from './roteiro';
import type {V} from './tipos';

type P = {b: Bloco; f: number; v: V};
const pop = (k: number, x: number, y: number, s = 1) => `translate(${x} ${y}) scale(${Math.max(0.0001, k * s)})`;
const Rotulo: React.FC<{txt: string; c?: string; tc?: string; tam?: number}> = ({txt, c = C.vermelho, tc = '#fff', tam = 40}) => {
	const w = largura(txt, tam) + 70;
	return (
		<g>
			<rect x={-w / 2} y={-tam * 1.1} width={w} height={tam * 1.9} rx={tam * 0.95} fill={c} />
			<Txt y={tam * 0.36} tam={tam} c={tc}>{txt}</Txt>
		</g>
	);
};

// ---------- meta de inscritos ----------
const meta: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w);
	const festa = !!v.festa;
	const n = festa
		? Math.round(interpolate(ease(lin(f, t, 45)), [0, 1], [87, 1000]))
		: Math.round(interpolate(ease(lin(f, 0, 40)), [0, 1], [0, Number(v.ate)]) + (f > 40 ? Math.floor(Math.sin(f * 0.05) + 1) : 0));
	const pct = n / 1000;
	const tr = tw(b, v.wr);
	const cheio = festa && n >= 1000;
	return (
		<g>
			<g transform={pop(ap(f, 2), 960, 420)}>
				<Txt tam={230} f={TIT} peso={400} c={cheio ? C.verde : C.texto}>{n.toLocaleString('en-US')}</Txt>
				<Txt y={80} tam={52} c={C.cinza}>/ 1,000 subscribers</Txt>
			</g>
			<rect x={360} y={600} width={1200} height={64} rx={32} fill={C.card} />
			<rect x={360} y={600} width={Math.max(64, 1200 * pct)} height={64} rx={32} fill={cheio ? C.verde : festa ? C.amarelo : C.vermelho} />
			{[250, 500, 750].map((m) => <rect key={m} x={360 + 1.2 * m - 2} y={600} width={4} height={64} fill={C.fundo} opacity={0.6} />)}
			<g transform={pop(ap(f, tr), 960, 780)}>
				<Rotulo txt={v.rotulo} c={festa ? C.amarelo : C.vermelho} tc={festa ? C.fundo : '#fff'} />
			</g>
			{cheio &&
				Array.from({length: 40}, (_, i) => {
					const t0 = t + 45;
					const d = f - t0;
					if (d < 0) return null;
					const a = (i / 40) * Math.PI * 2;
					const vel = 9 + (i % 5) * 3;
					const x = 960 + Math.cos(a) * vel * d;
					const y = 420 + Math.sin(a) * vel * d + 0.35 * d * d;
					return <rect key={i} x={x} y={y} width={18} height={10} rx={3} fill={[C.amarelo, C.vermelho, C.verde, C.azul, C.rosa][i % 5]} transform={`rotate(${d * 12 + i * 20} ${x} ${y})`} opacity={Math.max(0, 1 - d / 70)} />;
				})}
		</g>
	);
};

// ---------- três thumbnails rotuladas ----------
const trio: React.FC<P> = ({b, f, v}) => (
	<g>
		{v.itens.map((it: {w: string; rot: string; txt: string; e: Expr; c1: string; c2: string}, i: number) => (
			<g key={i} transform={pop(ap(f, tw(b, it.w)), 410 + i * 550, 470)}>
				<g transform="translate(-240 -135)"><Thumb w={480} h={270} c1={cor(it.c1)} c2={cor(it.c2)} rosto={it.e} txt={it.txt} f={f} /></g>
				<Txt y={210} tam={56} f={TIT} peso={400} c={cor(it.c1)}>{it.rot}</Txt>
			</g>
		))}
	</g>
);

// ---------- diagrama de Venn ----------
const venn: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	const cs = [C.azul, C.rosa, C.amarelo];
	const pos: [number, number][] = [[810, 410], [1110, 410], [960, 640]];
	const lab: [number, number][] = [[560, 230], [1360, 230], [1330, 800]];
	const tc = tw(b, v.centro.w) + (v.centro.atraso ?? 0);
	return (
		<g>
			{pos.map(([x, y], i) => {
				const k = ap(f, ts[i], 12);
				return (
					<g key={i}>
						<circle cx={x} cy={y} r={230 * k} fill={cs[i]} opacity={0.28} />
						<circle cx={x} cy={y} r={230 * k} fill="none" stroke={cs[i]} strokeWidth={5} />
						<g opacity={k}><Txt x={lab[i][0]} y={lab[i][1]} tam={52} f={TIT} peso={400} c={cs[i]}>{v.rotulos[i]}</Txt></g>
					</g>
				);
			})}
			<g transform={pop(ap(f, tc, 9), 960, 495)}>
				<circle r={86} fill="#fff" />
				<Txt y={18} tam={Math.min(56, 150 / (v.centro.txt.length * 0.47))} f={TIT} peso={400} c={C.fundo}>{v.centro.txt}</Txt>
			</g>
		</g>
	);
};

// ---------- pares A → B ----------
const pares: React.FC<P> = ({b, f, v}) => {
	const n = v.itens.length;
	const y0 = 540 - ((n - 1) * 200) / 2 + 30;
	const ok = v.ok !== false;
	return (
		<g>
			<g opacity={ap(f, 2)}>
				<Txt x={530} y={y0 - 140} tam={44} f={TIT} peso={400} c={C.cinza} esp={3}>{v.ca}</Txt>
				<Txt x={1330} y={y0 - 140} tam={44} f={TIT} peso={400} c={ok ? C.verde : C.vermelho} esp={3}>{v.cb}</Txt>
			</g>
			{v.itens.map((it: {wa: string; a: string; wb: string; b: string}, i: number) => {
				const ka = ap(f, tw(b, it.wa)), kb = ap(f, tw(b, it.wb));
				const y = y0 + i * 200;
				return (
					<g key={i}>
						<g transform={pop(ka, 530, y)}>
							<rect x={-330} y={-70} width={660} height={140} rx={30} fill={C.card} stroke={C.linha} strokeWidth={3} />
							<Txt y={16} tam={Math.min(46, 600 / (it.a.length * 0.6))}>{it.a}</Txt>
						</g>
						<path d={`M880 ${y} l90 0 m-26 -26 l26 26 l-26 26`} fill="none" stroke={C.cinza} strokeWidth={8} strokeLinecap="round" opacity={lin(f, tw(b, it.wb) - 8, 8)} />
						<g transform={pop(kb, 1330, y)}>
							<rect x={-330} y={-70} width={660} height={140} rx={30} fill={ok ? C.verde : C.card} stroke={ok ? 'none' : C.vermelho} strokeWidth={5} />
							<Txt y={16} tam={Math.min(46, 560 / (it.b.length * 0.6))} c={ok ? C.fundo : C.texto}>{it.b}</Txt>
							<g transform="translate(330 -70) scale(0.35)"><Icone n={ok ? 'check' : 'xis'} /></g>
						</g>
					</g>
				);
			})}
		</g>
	);
};

// ---------- grade de 20 ideias ----------
const grade: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w);
	const vistos = Math.floor(Math.max(0, f - t) / 3);
	return (
		<g>
			<g opacity={ap(f, 2)}><Txt x={960} y={200} tam={64} f={TIT} peso={400} c={C.amarelo}>{v.rotulo}</Txt></g>
			{Array.from({length: v.n}, (_, i) => {
				const k = i < vistos ? ap(f, t + i * 3, 12) : 0;
				const x = 560 + (i % 5) * 170;
				const y = 290 + Math.floor(i / 5) * 120;
				return (
					<g key={i} transform={pop(k, x, y)}>
						<rect x={-75} y={-48} width={150} height={96} rx={16} fill={C.card} stroke={C.linha} strokeWidth={3} />
						<g transform="translate(-38 0) scale(0.17)"><Icone n="lampada" f={f + i * 7} /></g>
						<Txt x={30} y={14} tam={36} f={TIT} peso={400}>{`#${i + 1}`}</Txt>
					</g>
				);
			})}
			<g transform={pop(ap(f, tw(b, v.wp)), 250, 520)}>
				<Rotulo txt="< 20? TOO SMALL" c={C.vermelho} tam={34} />
			</g>
			<g transform={pop(ap(f, tw(b, v.wb)), 1670, 520)}>
				<Rotulo txt="200+? TOO BROAD" c={C.azul} tam={34} />
			</g>
		</g>
	);
};

// ---------- página do canal ----------
const Avatar: React.FC<{r: number; detalhado?: boolean; f?: number}> = ({r, detalhado, f = 0}) =>
	detalhado ? (
		<g>
			<circle r={r} fill="#6A5D7B" />
			{Array.from({length: 14}, (_, i) => <circle key={i} cx={Math.cos(i * 1.7) * r * 0.5} cy={Math.sin(i * 2.3) * r * 0.5} r={r * 0.18} fill={[C.verde, C.amarelo, C.rosa, C.azul, C.laranja][i % 5]} opacity={0.7} />)}
		</g>
	) : (
		<g>
			<circle r={r} fill={C.vermelho} />
			<Txt y={r * 0.36} tam={r * 1.05} f={TIT} peso={400} c="#fff">S</Txt>
			<circle r={r} fill="none" stroke="#fff" strokeWidth={r * 0.06} opacity={0.0 + Math.max(0, Math.sin(f * 0.1)) * 0} />
		</g>
	);
const canal: React.FC<P> = ({b, f, v}) => {
	const ts = tws(b, v.ws);
	const foco: string = v.foco;
	const kIn = ap(f, 0, 14);
	const bannerTxt = foco !== 'banner' || f >= ts[1];
	const bannerSub = foco !== 'banner' || f >= ts[2];
	const hl = (alvo: string) => (foco === alvo ? ap(f, ts[0], 12) : 0);
	const hb = hl('banner'), ha = hl('avatar'), ht = hl('trailer'), hp = hl('playlists');
	const dim = (alvo: string) => (foco === alvo ? 1 : 0.22 + 0.78 * (1 - Math.max(hb, ha, ht, hp)));
	return (
		<g opacity={kIn}>
			<rect x={240} y={140} width={1440} height={800} rx={26} fill="#121522" stroke={C.linha} strokeWidth={3} />
			{/* banner */}
			<g opacity={dim('banner')}>
				<defs>
					<linearGradient id="bnr" x1="0" x2="1">
						<stop offset="0" stopColor={C.vermelho} />
						<stop offset="1" stopColor={C.laranja} />
					</linearGradient>
				</defs>
				<rect x={270} y={170} width={1380} height={200} rx={18} fill="url(#bnr)" />
				{bannerTxt && <Txt x={960} y={262} tam={54} f={TIT} peso={400} op={foco === 'banner' ? lin(f, ts[1], 8) : 1}>EDITING TUTORIALS FOR BEGINNERS</Txt>}
				{bannerSub && <Txt x={960} y={330} tam={36} c={C.fundo} op={foco === 'banner' ? lin(f, ts[2], 8) : 1}>NEW VIDEO EVERY THURSDAY</Txt>}
				{hb > 0 && <rect x={262} y={162} width={1396} height={216} rx={22} fill="none" stroke={C.amarelo} strokeWidth={8 * hb} />}
			</g>
			{/* identidade */}
			<g opacity={dim('avatar')}>
				<g transform={`translate(380 470) scale(${1 + ha * 0.18})`}><Avatar r={70} f={f} /></g>
				{ha > 0 && <circle cx={380} cy={470} r={70 * (1 + ha * 0.18) + 12} fill="none" stroke={C.amarelo} strokeWidth={7} />}
				<Txt x={490} y={455} tam={46} anc="start">Edit With Sam</Txt>
				<Txt x={490} y={505} tam={28} anc="start" c={C.cinza} peso={700}>@editwithsam · 214 subscribers · 38 videos</Txt>
				<rect x={1420} y={435} width={220} height={66} rx={33} fill="#fff" />
				<Txt x={1530} y={479} tam={30} c={C.fundo}>Subscribe</Txt>
			</g>
			{/* trailer + prateleiras */}
			<g opacity={dim('trailer')}>
				<g transform="translate(290 580)">
					<Thumb w={500} h={281} c1={C.vermelho} c2={C.roxo} rosto="feliz" txt="HI, I'M SAM" dur="0:58" f={f} />
					<g transform="translate(250 140) scale(0.35)" opacity={0.9}><Icone n="play" /></g>
				</g>
				{ht > 0 && <rect x={280} y={570} width={520} height={301} rx={22} fill="none" stroke={C.amarelo} strokeWidth={8 * ht} />}
			</g>
			<g opacity={dim('playlists')}>
				<Txt x={850} y={600} tam={30} anc="start" peso={900}>Start here: beginner guides ▸</Txt>
				{[0, 1, 2].map((i) => <g key={i} transform={`translate(${850 + i * 265} 625)`}><Thumb w={245} h={138} c1={C.vermelho} c2={C.laranja} rosto={(['surpresa', 'feliz', 'curioso'] as Expr[])[i]} txt={['STEP 1', 'STEP 2', 'STEP 3'][i]} f={f} /></g>)}
				<Txt x={850} y={810} tam={30} anc="start" peso={900} c={C.cinza}>Older videos ▸</Txt>
				{[0, 1, 2].map((i) => <g key={i} transform={`translate(${850 + i * 265} 830)`}><rect width={245} height={90} rx={12} fill={C.card} /></g>)}
				{hp > 0 && <rect x={838} y={570} width={810} height={210} rx={20} fill="none" stroke={C.amarelo} strokeWidth={8 * hp} />}
			</g>
			{/* extras por foco */}
			{foco === 'playlists' && (
				<>
					<g transform={pop(ap(f, ts[1]), 1250, 555)}><Rotulo txt="STRONGEST FIRST" c={C.verde} tc={C.fundo} tam={30} /></g>
					<g opacity={lin(f, ts[2], 8)}><line x1={845} y1={875} x2={1625} y2={875} stroke={C.vermelho} strokeWidth={8} /><Txt x={1235} y={930} tam={30} c={C.vermelho}>not your oldest experiment</Txt></g>
				</>
			)}
			{foco === 'trailer' && ['WHO YOU ARE', 'WHAT YOU MAKE', 'WHY SUBSCRIBE'].map((t, i) => (
				<g key={t} transform={pop(ap(f, ts[i + 1]), 1250, 630 + i * 100)}><Rotulo txt={t} c={[C.azul, C.amarelo, C.verde][i]} tc={C.fundo} tam={34} /></g>
			))}
			{foco === 'avatar' && (
				<g>
					<g transform={pop(ap(f, ts[1]), 1180, 640)}>
						<rect x={-170} y={-120} width={340} height={260} rx={24} fill={C.card} stroke={C.verde} strokeWidth={5} />
						<g transform="translate(-50 -10)"><Avatar r={30} /></g>
						<g transform="translate(50 -10) scale(0.38)"><Rosto e="feliz" /></g>
						<Txt y={95} tam={30} c={C.verde}>clear at tiny size ✓</Txt>
					</g>
					<g transform={pop(ap(f, ts[2]), 1530, 640)}>
						<rect x={-150} y={-120} width={300} height={260} rx={24} fill={C.card} stroke={C.vermelho} strokeWidth={5} />
						<g transform="translate(0 -10)"><Avatar r={30} detalhado /></g>
						<Txt y={95} tam={30} c={C.vermelho}>too detailed ✗</Txt>
					</g>
				</g>
			)}
		</g>
	);
};

// ---------- estilo consistente ----------
const estilo: React.FC<P> = ({b, f, v}) => {
	const ka = ap(f, tw(b, v.wa)), kb = ap(f, tw(b, v.wb));
	const rnd: [string, string, string, Expr | undefined][] = [[C.verde, C.ciano, 'vlog #3', undefined], ['#888', '#444', '', 'neutro'], [C.amarelo, C.rosa, 'WOW', 'feliz'], [C.azul, C.fundo2, 'tutorial', undefined], [C.rosa, C.verde, '', 'medo'], ['#B5651D', '#333', 'Q&A', undefined]];
	const grid = (rand: boolean) =>
		[0, 1, 2, 3, 4, 5].map((i) => (
			<g key={i} transform={`translate(${(i % 2) * 330} ${Math.floor(i / 2) * 200})`}>
				{rand ? <Thumb w={310} h={174} c1={rnd[i][0]} c2={rnd[i][1]} txt={rnd[i][2] || undefined} rosto={rnd[i][3]} f={f} /> : <Thumb w={310} h={174} c1={C.vermelho} c2={C.laranja} txt={['STEP 1', 'CUTS', 'COLOR', 'AUDIO', 'TEXT', 'EXPORT'][i]} rosto={(['surpresa', 'feliz', 'curioso', 'surpresa', 'feliz', 'curioso'] as Expr[])[i]} contorno f={f} />}
			</g>
		));
	return (
		<g>
			<g transform={pop(ka, 600, 520)}>
				<g transform="translate(-320 -290)">{grid(true)}</g>
				<Txt y={360} tam={56} f={TIT} peso={400} c={C.vermelho}>RANDOM COLLECTION</Txt>
			</g>
			<g transform={pop(kb, 1330, 520)}>
				<g transform="translate(-320 -290)">{grid(false)}</g>
				<Txt y={360} tam={56} f={TIT} peso={400} c={C.verde}>LOOKS LIKE A SERIES</Txt>
			</g>
		</g>
	);
};

// ---------- conversão ----------
const conversao: React.FC<P> = ({b, f, v}) => {
	const [t1, t2, t3] = tws(b, v.ws);
	return (
		<g>
			<g transform={pop(ap(f, t1), 470, 470)}>
				<rect x={-260} y={-150} width={520} height={300} rx={30} fill={C.card} stroke={C.verde} strokeWidth={5} />
				<Txt y={10} tam={130} f={TIT} peso={400} c={C.verde}>{`+${v.subs}`}</Txt>
				<Txt y={90} tam={36} c={C.cinza}>subscribers gained</Txt>
			</g>
			<g transform={pop(ap(f, t2), 960, 470)}><Txt y={30} tam={120} f={TIT} peso={400} c={C.cinza}>÷</Txt></g>
			<g transform={pop(ap(f, t2 + 6), 1450, 470)}>
				<rect x={-260} y={-150} width={520} height={300} rx={30} fill={C.card} stroke={C.azul} strokeWidth={5} />
				<Txt y={10} tam={130} f={TIT} peso={400} c={C.azul}>{v.views}</Txt>
				<Txt y={90} tam={36} c={C.cinza}>views</Txt>
			</g>
			<g transform={pop(ap(f, t3, 9), 960, 790)}>
				<rect x={-380} y={-75} width={760} height={140} rx={70} fill={C.amarelo} />
				<Txt y={22} tam={64} f={TIT} peso={400} c={C.fundo}>{`= ${v.pct} CONVERSION`}</Txt>
			</g>
		</g>
	);
};

// ---------- tabela ----------
const tabela: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), td = tw(b, v.wd);
	const cols: string[] = v.colunas ?? ['VIDEO', 'VIEWS', 'SUBS / 1K VIEWS'];
	const n = v.linhas.length;
	const y0 = 540 - (n * 120) / 2 + 40;
	const kd = ap(f, td, 11);
	return (
		<g>
			<g opacity={ap(f, 2)}><Txt x={960} y={y0 - 140} tam={50} f={TIT} peso={400} c={C.cinza}>{v.titulo}</Txt></g>
			{cols.map((c, i) => <Txt key={c} x={[330, 1130, 1580][i]} y={y0 - 50} tam={28} anc={i ? 'end' : 'start'} c={C.cinza} peso={700} op={ap(f, 4)}>{c}</Txt>)}
			{v.linhas.map((l: string[], i: number) => {
				const k = ap(f, t + i * 6, 12);
				const dest = i === v.destaque && kd > 0;
				return (
					<g key={i} opacity={Math.min(1, k * 2) * (kd > 0 && !dest ? 0.5 : 1)} transform={`translate(${(1 - k) * 40} ${y0 + i * 120})`}>
						<rect x={290} y={-10} width={1340} height={100} rx={20} fill={dest ? C.card2 : C.card} stroke={dest ? C.verde : 'none'} strokeWidth={6 * kd} />
						<Txt x={330} y={55} tam={38} anc="start" peso={700}>{l[0]}</Txt>
						<Txt x={1130} y={55} tam={40} anc="end" f={TIT} peso={400} c={C.cinza}>{l[1]}</Txt>
						<Txt x={1580} y={55} tam={48} anc="end" f={TIT} peso={400} c={dest ? C.verde : C.texto}>{l[2]}</Txt>
						{dest && <g transform={`translate(1640 40) scale(${0.28 * kd})`}><Icone n="estrela" c={C.amarelo} /></g>}
					</g>
				);
			})}
		</g>
	);
};

// ---------- curvas: tendência x evergreen ----------
const curvas: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w, 0), tm = tw(b, v.wm);
	const x0 = 330, x1 = 1600, y0 = 800, y1 = 280;
	const trend = (u: number) => Math.exp(-Math.pow((u - 0.15) / 0.06, 2)) * 0.95 + (u > 0.15 ? 0.04 : 0);
	const ever = (u: number) => 0.12 + u * 0.08 + Math.sin(u * 30) * 0.015 + 0.25 * (1 - Math.exp(-u * 3));
	const prog = ease(lin(f, t - 15, 50));
	const path = (fn: (u: number) => number, p: number) => Array.from({length: Math.max(2, Math.floor(p * 80) + 1)}, (_, i) => `${i ? 'L' : 'M'}${x0 + (i / 80) * (x1 - x0)} ${y0 - fn(i / 80) * (y0 - y1)}`).join(' ');
	const ev = v.modo === 'evergreen';
	return (
		<g>
			<line x1={x0} y1={y0} x2={x1} y2={y0} stroke={C.linha} strokeWidth={4} />
			<Txt x={x0} y={y0 + 45} tam={28} anc="start" c={C.cinza} peso={700}>upload</Txt>
			<Txt x={x1} y={y0 + 45} tam={28} anc="end" c={C.cinza} peso={700}>{ev ? '2 years later' : '3 months later'}</Txt>
			<Txt x={x0} y={y1 - 30} tam={28} anc="start" c={C.cinza} peso={700}>DAILY VIEWS</Txt>
			<path d={path(trend, ev ? 1 : prog)} fill="none" stroke={ev ? C.cinza : C.laranja} strokeWidth={ev ? 5 : 9} opacity={ev ? 0.45 : 1} strokeLinejoin="round" />
			{ev && <path d={path(ever, prog)} fill="none" stroke={C.verde} strokeWidth={10} strokeLinejoin="round" />}
			{ev && <g opacity={0.6}><Txt x={x0 + 0.22 * (x1 - x0)} y={y1 + 30} tam={28} anc="start" c={C.cinza}>trend video</Txt></g>}
			<g transform={pop(ap(f, tm), ev ? 1240 : 1000, ev ? 470 : 420)}>
				<Rotulo txt={v.rotulo} c={ev ? C.verde : C.laranja} tc={C.fundo} />
			</g>
		</g>
	);
};

// ---------- quando pedir a inscrição ----------
const pedido: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const cedo = v.modo === 'cedo';
	const pos = cedo ? 0.02 : 0.36;
	const x0 = 260, W = 1400;
	const c = cedo ? C.vermelho : C.verde;
	return (
		<g>
			<g transform="translate(0 0)" opacity={ap(f, 2)}>
				<rect x={x0} y={600} width={W} height={36} rx={18} fill={C.card} />
				{!cedo && <rect x={x0} y={600} width={W * 0.34 * ease(lin(f, 4, 30))} height={36} rx={18} fill={C.azul} />}
				{!cedo && <Txt x={x0 + W * 0.17} y={700} tam={36} c={C.azul}>VALUE DELIVERED</Txt>}
				<Txt x={x0} y={570} tam={28} anc="start" c={C.cinza} peso={700}>0:00</Txt>
				<Txt x={x0 + W} y={570} tam={28} anc="end" c={C.cinza} peso={700}>10:00</Txt>
			</g>
			<g transform={pop(ap(f, t), x0 + W * pos + (cedo ? 30 : 0), 618)}>
				<circle r={34} fill={c} />
				<line x1={0} y1={-34} x2={0} y2={-150} stroke={c} strokeWidth={6} />
				<g transform="translate(0 -210)"><Rotulo txt={cedo ? '"PLEASE SUBSCRIBE"' : '"SUBSCRIBE FOR MORE"'} c={c} tc={cedo ? '#fff' : C.fundo} tam={36} /></g>
			</g>
			<g transform={pop(ap(f, t2), cedo ? 1250 : 1300, 340)}>
				<g transform="translate(-260 0) scale(0.55)"><Rosto e={cedo ? 'curioso' : 'feliz'} /></g>
				<rect x={-170} y={-70} width={560} height={120} rx={30} fill="#fff" />
				<Txt x={110} y={8} tam={34} c={C.fundo}>{cedo ? '“Who are you, though?”' : '“This channel is good!”'}</Txt>
			</g>
		</g>
	);
};

// ---------- marca d'água ----------
const marca: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2);
	const k = ap(f, t, 10);
	const k2 = ap(f, t2, 11);
	return (
		<g>
			<g transform="translate(260 180)">
				<Thumb w={1400} h={700} c1="#2B3350" c2="#14182A" rosto="feliz" dur="" f={f} />
				<rect x={0} y={690} width={1400} height={10} fill="#ffffff33" />
				<rect x={0} y={690} width={1400 * ((f % 300) / 300)} height={10} fill={C.vermelho} />
				<g transform={`translate(1310 600) scale(${k * (1 + k2 * 0.6)})`}>
					<Avatar r={42} />
				</g>
				{k2 > 0 && <circle cx={1310} cy={600} r={90} fill="none" stroke={C.amarelo} strokeWidth={8 * k2} />}
			</g>
			<g transform={pop(k2, 1000, 330)}>
				<Rotulo txt="ONE-CLICK SUBSCRIBE · ON EVERY VIDEO" c={C.amarelo} tc={C.fundo} tam={38} />
			</g>
		</g>
	);
};

// ---------- mistura busca x recomendação ----------
const mix: React.FC<P> = ({b, f, v}) => {
	const ka = ease(lin(f, tw(b, v.wa), 22)), kb = ease(lin(f, tw(b, v.wb), 22));
	const kc = ap(f, tw(b, v.wc));
	const W = 1300, x0 = 310, pa = v.pa / 100;
	return (
		<g>
			<rect x={x0} y={420} width={W} height={150} rx={30} fill={C.card} />
			<rect x={x0} y={420} width={W * pa * ka} height={150} rx={30} fill={C.verde} />
			<rect x={x0 + W * pa + 10} y={420} width={(W * (1 - pa) - 10) * kb} height={150} rx={30} fill={C.roxo} />
			<g opacity={ka}><Txt x={x0 + (W * pa) / 2} y={520} tam={64} f={TIT} peso={400} c={C.fundo}>{`${v.a} ${v.pa}%`}</Txt></g>
			<g opacity={kb}><Txt x={x0 + W * pa + (W * (1 - pa)) / 2} y={520} tam={60} f={TIT} peso={400}>{`${v.b} ${100 - v.pa}%`}</Txt></g>
			<g transform={pop(kc, x0 + (W * pa) / 2, 700)}><Rotulo txt="builds the BASE" c={C.verde} tc={C.fundo} tam={38} /></g>
			<g transform={pop(ap(f, tw(b, v.wc) + 18), x0 + W * pa + (W * (1 - pa)) / 2, 700)}><Rotulo txt="brings SPIKES" c={C.roxo} tam={38} /></g>
		</g>
	);
};

// ---------- posts da comunidade ----------
const post: React.FC<P> = ({b, f, v}) => {
	const [t1, t2, t3] = tws(b, v.ws);
	const votos = [0.58, 0.29, 0.13];
	return (
		<g>
			<g transform={pop(ap(f, t1), 470, 520)}>
				<rect x={-280} y={-270} width={560} height={540} rx={30} fill={C.card} />
				<Txt x={-240} y={-200} tam={30} anc="start" c={C.cinza} peso={700}>POLL</Txt>
				<Txt x={-240} y={-145} tam={36} anc="start" peso={700}>Next video?</Txt>
				{['Color grading', 'Sound design', 'Text effects'].map((o, i) => {
					const k = ease(lin(f, t1 + 15 + i * 5, 30));
					return (
						<g key={o} transform={`translate(-240 ${-80 + i * 110})`}>
							<rect width={480} height={80} rx={18} fill={C.card2} />
							<rect width={480 * votos[i] * k} height={80} rx={18} fill={i === 0 ? C.vermelho : C.linha} />
							<Txt x={20} y={50} tam={30} anc="start" peso={700}>{o}</Txt>
							<Txt x={460} y={50} tam={30} anc="end" peso={900}>{`${Math.round(votos[i] * 100 * k)}%`}</Txt>
						</g>
					);
				})}
			</g>
			<g transform={pop(ap(f, t2), 1060, 520)}>
				<rect x={-260} y={-270} width={520} height={540} rx={30} fill={C.card} />
				<Txt x={-220} y={-200} tam={30} anc="start" c={C.cinza} peso={700}>BEHIND THE SCENES</Txt>
				<g transform="translate(-220 -160)"><Thumb w={440} h={300} c1={C.azul} c2={C.roxo} rosto="feliz" txt="MY DESK" dur="📷" f={f} /></g>
				<Txt x={-220} y={210} tam={30} anc="start" peso={700}>Setting up for Thursday 🎬</Txt>
			</g>
			<g transform={pop(ap(f, t3), 1620, 520)}>
				<rect x={-250} y={-270} width={500} height={540} rx={30} fill={C.card} />
				<Txt x={-210} y={-200} tam={30} anc="start" c={C.cinza} peso={700}>PREVIEW</Txt>
				<g transform="translate(-210 -160)"><Thumb w={420} h={236} c1={C.vermelho} c2={C.laranja} rosto="surpresa" txt="SOON" f={f} /></g>
				<Txt x={0} y={170} tam={40} f={TIT} peso={400} c={C.amarelo}>OUT THURSDAY</Txt>
			</g>
		</g>
	);
};

// ---------- collab ----------
const collab: React.FC<P> = ({b, f, v}) => {
	const t = tw(b, v.w), t2 = tw(b, v.w2), t3 = tw(b, v.w3);
	const k = ap(f, t);
	const troca = ease(lin(f, t3, 45));
	const lados: [number, string, string][] = [[420, C.vermelho, 'S'], [1500, C.azul, 'M']];
	return (
		<g>
			{lados.map(([x, c, l], s) => (
				<g key={s}>
					{Array.from({length: 14}, (_, i) => {
						const a = (i / 14) * Math.PI * 2 + f * 0.01;
						const vai = i % 2 === 0;
						const xx = x + Math.cos(a) * 190 + (vai ? troca * (s ? -1 : 1) * 1080 * (0.5 - Math.abs(0.5 - (i / 14))) : 0);
						const destino = vai ? interpolate(troca, [0, 1], [x + Math.cos(a) * 190, lados[1 - s][0] + Math.cos(a) * 230]) : xx;
						return <g key={i} transform={`translate(${destino} ${580 + Math.sin(a) * 190}) scale(${0.16 * ap(f, t + i)})`}><Icone n="pessoa" c={c} /></g>;
					})}
					<g transform={pop(k, x, 580)}>
						<circle r={95} fill={c} />
						<Txt y={36} tam={100} f={TIT} peso={400}>{l}</Txt>
						<Txt y={260} tam={32} c={C.cinza} peso={700}>{s ? '1.1K subs · fitness' : '900 subs · nutrition'}</Txt>
					</g>
				</g>
			))}
			<g transform={pop(ap(f, t2), 960, 400)}>
				<g transform="translate(-200 -112)"><Thumb w={400} h={225} c1={C.vermelho} c2={C.azul} rosto="feliz" txt="WE TRIED IT" f={f} /></g>
				<Txt y={150} tam={36} f={TIT} peso={400} c={C.amarelo}>COLLAB VIDEO</Txt>
			</g>
			<g transform={pop(ap(f, t3 + 30), 960, 870)}><Rotulo txt="NEW AUDIENCE THAT ALREADY TRUSTS" c={C.verde} tc={C.fundo} tam={36} /></g>
		</g>
	);
};

export const CENAS2: Record<string, React.FC<P>> = {meta, trio, venn, pares, grade, canal, estilo, conversao, tabela, curvas, pedido, marca, mix, post, collab};
