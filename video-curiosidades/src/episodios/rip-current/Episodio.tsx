// Episódio (EN): Rip current — o instinto de nadar de volta contra a corrente é o que cansa e afoga.
// Fontes: NOAA / National Weather Service ("break the grip of the rip"), United States Lifesaving Association, RNLI.
// Corrente de retorno: canal estreito de água saindo da praia; pode passar de 2,4 m/s (mais rápida que um nadador
// olímpico, segundo a NOAA). Não puxa para baixo, puxa para fora. Recomendado: não lutar contra ela, nadar paralelo à
// praia ou boiar (muitas se dissipam logo depois da arrebentação), acenar/gritar por ajuda e voltar em ângulo.
// Da areia: procurar o "buraco" calmo entre as ondas, com água mais escura e lisa.
// ESTILO NOVO (Ricks Clips): tema sobre "você", cenários 3D (Blender + Poly Haven), boneco 2D por cima,
// legenda pequena e branca, sem placas, sem capa, começa direto na ação.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {Personagem, CONTORNO} from '../../Personagem';
import {Sfx} from '../../Video';
import {DefEpisodio, PropsCena} from '../../Episodio';
import {VozJson, montarCenas} from '../../roteiro';
import {clamp} from '../comum';
import voz from './voz.json';

export const FALAS = [
	'If you ever get caught in a rip current, your instinct will tell you to do the one thing that can drown you.',
	'A rip current is a narrow river of water rushing away from the beach. Some move faster than an Olympic swimmer.',
	'So you panic, and you swim straight back to shore. Right against the current.',
	"Even strong swimmers can wear themselves out in minutes. That's when people get in trouble.",
	"But here's what most people don't know: a rip current won't pull you under. It just pulls you out.",
	"So don't fight it. Swim parallel to the shore, until you feel the pull let go.",
	'Or just float and let it carry you. Many rips fade out just past the breaking waves.',
	'Then wave your arm and yell for help, or swim back to the beach at an angle.',
	'And before you go in, look for the calm gap between the waves. That flat, darker water is often the rip.',
	"So if the ocean ever pulls you out, remember: don't fight it. Float.",
];

const CLIPE: Record<string, number> = {A: 5, B: 5, C: 4, D: 4};
const NADADOR = {roupa: 'passageiro' as const, cor: '#e8392f', cabelo: '#3a2a1a'};

const Fundo3D: React.FC<{shot: string; dur: number}> = ({shot, dur}) => (
	<AbsoluteFill>
		<OffthreadVideo src={staticFile(`beach3d/${shot}.mp4`)} muted playbackRate={Math.min(1, CLIPE[shot] / ((dur + 20) / 30))} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
	</AbsoluteFill>
);

const Svg: React.FC<{children: React.ReactNode; tremor?: number}> = ({children, tremor = 0}) => {
	const f = useCurrentFrame();
	const dx = tremor ? Math.sin(f * 2.3) * tremor : 0, dy = tremor ? Math.cos(f * 3.1) * tremor : 0;
	return (
		<AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px)`}}>
			<svg viewBox="0 0 1080 1920" width="100%" height="100%">{children}</svg>
		</AbsoluteFill>
	);
};

// boneco dentro d'água: corta o corpo na linha da água e desenha a marola em volta
type PropsNad = {x: number; y: number; s: number; exp: 'feliz' | 'neutro' | 'assustado' | 'bravo' | 'enjoado' | 'dormindo'; bracos?: 'cima' | 'nadando' | 'aceno' | 'abertos' | 'baixo'; afunda?: number; id: string};
const Nadador: React.FC<PropsNad> = ({x, y, s, exp, bracos = 'baixo', afunda = 0, id}) => {
	const f = useCurrentFrame();
	const bob = Math.sin(f / 9) * 10 * s;
	const yy = y + bob + afunda;
	const linha = y - 450 * s + bob * 0.3;
	const alt = Math.sin(f / 3);
	const b = {
		cima: {bracoD: 160, bracoE: 160, cotoveloD: -20, cotoveloE: -20},
		nadando: {bracoD: 90 + alt * 70, bracoE: 90 - alt * 70, cotoveloD: -40, cotoveloE: -40},
		aceno: {bracoD: 170, bracoE: 0, cotoveloD: -30 + Math.sin(f / 3) * 30, cotoveloE: 0},
		abertos: {bracoD: 95, bracoE: 95, cotoveloD: 0, cotoveloE: 0},
		baixo: {bracoD: 0, bracoE: 0, cotoveloD: 0, cotoveloE: 0},
	}[bracos];
	return (
		<g>
			<defs><clipPath id={id}><rect x={0} y={0} width={1080} height={linha} /></clipPath></defs>
			<g clipPath={`url(#${id})`}>
				<Personagem x={x} y={yy} escala={s} {...NADADOR} expressao={exp} semPernas {...b} />
			</g>
			<ellipse cx={x} cy={linha} rx={200 * s} ry={34 * s} fill="none" stroke="#fff" strokeWidth={10 * s} opacity={0.85} />
			<ellipse cx={x} cy={linha} rx={(260 + Math.sin(f / 6) * 30) * s} ry={46 * s} fill="none" stroke="#fff" strokeWidth={5 * s} opacity={0.45} />
		</g>
	);
};

// setas tracejadas que andam (corrente)
const Setas: React.FC<{x: number; y0: number; y1: number; cor?: string; n?: number; larg?: number}> = ({x, y0, y1, cor = '#fff', n = 3, larg = 1}) => {
	const f = useCurrentFrame();
	return (
		<g>
			{Array.from({length: n}).map((_, i) => {
				const t = ((f / 40 + i / n) % 1);
				const y = y0 + (y1 - y0) * t;
				const dir = y1 < y0 ? -1 : 1;
				return (
					<g key={i} transform={`translate(${x}, ${y}) scale(${larg})`} opacity={Math.sin(t * Math.PI)}>
						<path d={`M-50 ${-dir * 30} L0 ${dir * 30} L50 ${-dir * 30}`} stroke={cor} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
					</g>
				);
			})}
		</g>
	);
};

// 0 — pego pela corrente, sendo levado para longe da praia
const C0: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tAf = m('drown');
	return (
		<>
			<Fundo3D shot="B" dur={dur} />
			<Svg tremor={f >= tAf ? 5 : 0}>
				<Nadador id="n0" x={540} y={2120} s={1.15} exp="assustado" bracos="cima" />
			</Svg>
			<Sfx src="whoosh" em={0} vol={0.3} />
			<Sfx src="uhoh" em={tAf} vol={0.35} />
		</>
	);
};

// 1 — vista aérea: rio estreito saindo da praia
const C1: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tRio = m('river'), tOli = m('olympic');
	const yN = interpolate(f, [tRio, dur], [1060, 560], {...clamp, easing: Easing.in(Easing.quad)});
	return (
		<>
			<Fundo3D shot="C" dur={dur} />
			<Svg>
				{f >= tRio - 4 && <Setas x={540} y0={1100} y1={480} n={4} />}
				{f >= tOli - 6 && (
					<g transform={`translate(540, ${yN})`}>
						<circle r={26} fill="#e8392f" stroke="#fff" strokeWidth={8} />
					</g>
				)}
			</Svg>
			<Sfx src="whoosh" em={tRio - 4} vol={0.35} />
		</>
	);
};

// 2 — pânico: nada direto de volta, contra a corrente
const C2: React.FC<PropsCena> = ({dur, m}) => {
	const tPan = m('panic'), tContra = m('against');
	const f = useCurrentFrame();
	return (
		<>
			<Fundo3D shot="B" dur={dur} />
			<Svg tremor={f >= tPan ? 3 : 0}>
				{f >= tContra - 4 && [380, 700].map((x) => <Setas key={x} x={x} y0={1250} y1={1650} n={3} cor="rgba(255,255,255,0.8)" larg={0.8} />)}
				<Nadador id="n2" x={540} y={2120} s={1.15} exp={f >= tPan ? 'bravo' : 'assustado'} bracos={f >= tPan ? 'nadando' : 'cima'} />
			</Svg>
			<Sfx src="whoosh" em={tPan} vol={0.35} />
		</>
	);
};

// 3 — até bons nadadores cansam em minutos
const C3: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tCansa = m('wear'), tProb = m('trouble');
	const afunda = interpolate(f, [tCansa, dur], [0, 90], clamp);
	const gota = (f % 24) / 24;
	return (
		<>
			<Fundo3D shot="B" dur={dur} />
			<Svg>
				<Nadador id="n3" x={540} y={2120} s={1.15} exp={f >= tCansa ? 'enjoado' : 'bravo'} bracos={f >= tProb ? 'baixo' : 'nadando'} afunda={afunda} />
				{f >= tCansa && <path d={`M${680} ${1340 + afunda + gota * 60} q14 24 0 34 q-14 -10 0 -34`} fill="#8fd0ff" stroke={CONTORNO} strokeWidth={4} opacity={1 - gota} />}
			</Svg>
			<Sfx src="uhoh" em={tProb} vol={0.35} />
		</>
	);
};

// 4 — a corrente não puxa para baixo, puxa para fora
const C4: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tBaixo = m('under'), tFora = m('out');
	return (
		<>
			<Fundo3D shot="D" dur={dur} />
			<Svg>
				{f >= tFora - 2 && <Setas x={760} y0={1250} y1={980} n={3} larg={0.8} />}
				<Nadador id="n4" x={500} y={2120} s={1.15} exp={f >= tBaixo ? 'feliz' : 'neutro'} bracos="abertos" />
			</Svg>
			<Sfx src="ding" em={tBaixo} vol={0.3} />
			<Sfx src="whoosh" em={tFora} vol={0.3} />
		</>
	);
};

// 5 — não lute: nade paralelo à praia até sair da corrente (vista aérea)
const C5: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tPar = m('parallel'), tSolta = m('go');
	const x = interpolate(f, [tPar, tSolta + 6], [540, 820], {...clamp, easing: Easing.inOut(Easing.quad)});
	const livre = f >= tSolta;
	return (
		<>
			<Fundo3D shot="C" dur={dur} />
			<Svg>
				<Setas x={540} y0={1100} y1={480} n={4} cor="rgba(255,255,255,0.7)" />
				{f >= tPar && <path d={`M560 820 L${x - 30} 820`} stroke="#5aff7a" strokeWidth={12} strokeDasharray="26 18" strokeLinecap="round" />}
				<circle cx={x} cy={820} r={26} fill={livre ? '#5aff7a' : '#e8392f'} stroke="#fff" strokeWidth={8} />
			</Svg>
			<Sfx src="pop" em={tPar} vol={0.3} />
			<Sfx src="ding" em={tSolta} vol={0.35} />
		</>
	);
};

// 6 — ou boie e deixe levar; muitas somem logo depois da arrebentação
const C6: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tBoia = m('float');
	return (
		<>
			<Fundo3D shot="D" dur={dur} />
			<Svg>
				<Nadador id="n6" x={540} y={2120} s={1.15} exp={f >= tBoia ? 'dormindo' : 'neutro'} bracos="abertos" />
			</Svg>
			<Sfx src="ding" em={tBoia} vol={0.3} />
		</>
	);
};

// 7 — acene e grite por ajuda, ou volte em ângulo
const C7: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tAcena = m('wave'), tAng = m('angle');
	return (
		<>
			<Fundo3D shot="B" dur={dur} />
			<Svg>
				{f >= tAng - 4 && <path d="M760 1500 L330 1060" stroke="#5aff7a" strokeWidth={14} strokeDasharray="30 20" strokeLinecap="round" />}
				{f >= tAng - 4 && <path d="M330 1060 l70 10 M330 1060 l10 70" stroke="#5aff7a" strokeWidth={14} strokeLinecap="round" />}
				<Nadador id="n7" x={620} y={2120} s={1.15} exp={f >= tAcena ? 'assustado' : 'neutro'} bracos={f >= tAcena && f < tAng ? 'aceno' : 'baixo'} />
			</Svg>
			<Sfx src="pop" em={tAcena} vol={0.35} />
			<Sfx src="whoosh" em={tAng} vol={0.3} />
		</>
	);
};

// 8 — da areia: procure o buraco calmo entre as ondas
const C8: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tBuraco = m('gap'), tRip = m('rip');
	const k = interpolate(f, [tBuraco - 4, tBuraco + 6], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});
	return (
		<>
			<Fundo3D shot="A" dur={dur} />
			<Svg>
				{f >= tBuraco - 4 && (
					<g transform={`translate(470, 1075) scale(${k})`}>
						<ellipse rx={150} ry={46} fill="none" stroke={f >= tRip ? '#e8262f' : '#ffd23f'} strokeWidth={10} strokeDasharray="24 14" />
					</g>
				)}
				<Personagem x={800} y={2150} escala={1.1} {...NADADOR} expressao="serio" olhar={-1} bracoE={110} cotoveloE={-10} />
			</Svg>
			<Sfx src="pop" em={tBuraco} vol={0.35} />
			<Sfx src="uhoh" em={tRip} vol={0.3} />
		</>
	);
};

// 9 — não lute. Boie.
const C9: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tBoie = m('float');
	return (
		<>
			<Fundo3D shot="D" dur={dur} />
			<Svg>
				<Nadador id="n9" x={540} y={2120} s={1.15} exp={f >= tBoie ? 'feliz' : 'neutro'} bracos="abertos" />
			</Svg>
			<Sfx src="ding" em={tBoie} vol={0.35} />
		</>
	);
};

const ep: DefEpisodio = {
	id: 'RipCurrent',
	pastaVoz: 'voz-rip-current',
	cenas: montarCenas(FALAS, voz as unknown as VozJson),
	componentes: [C0, C1, C2, C3, C4, C5, C6, C7, C8, C9],
	destaques: new Set(),
	volumeTrilha: 0.08,
	estiloLegenda: 'limpo',
};
export default ep;
