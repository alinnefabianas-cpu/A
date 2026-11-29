// Episódio (EN): Highway hypnosis — por que você chega em casa dirigindo e não lembra do caminho.
// Fontes: Sleep Foundation, Cleveland Clinic, AAA Foundation, FHWA (rumble strips), estudos de "driving without awareness".
// Em estradas monótonas o cérebro passa a direção para o "piloto automático" (memória procedural / hábitos, gânglios da
// base); a atenção consciente divaga e a memória do trajeto não é gravada. Reações a imprevistos podem ficar mais lentas.
// Rumble strips (faixas sonoras) existem para alertar motoristas distraídos/sonolentos que saem da faixa.
// ESTILO NOVO (inspirado no Ricks Clips): tema sobre "você", cenários 3D realistas (Blender + Poly Haven) com o boneco
// 2D por cima, legenda pequena e branca, sem placas, sem capa no 1º quadro, começa direto na ação.
import React from 'react';
import {AbsoluteFill, Loop, OffthreadVideo, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {Personagem, CONTORNO} from '../../Personagem';
import {Sfx, usePop} from '../../Video';
import {DefEpisodio, PropsCena} from '../../Episodio';
import {VozJson, montarCenas} from '../../roteiro';
import {clamp} from '../comum';
import voz from './voz.json';

export const FALAS = [
	"If you've ever driven home and couldn't remember a single second of the drive, you're not crazy. Your brain was on autopilot.",
	"It's called highway hypnosis, and most drivers have experienced it.",
	'On a long, boring road, your brain quietly hands the driving over to autopilot.',
	'The part of your brain that runs habits keeps you steering, braking, and staying in your lane.',
	'Meanwhile, the rest of you is thinking about dinner. Or that embarrassing thing you said in 2014.',
	"And since you weren't paying attention, your brain never saved the memory. So the drive just... vanishes.",
	"Here's the scary part. Autopilot is great at routine, but slow at surprises.",
	'So if something jumps into the road, it can take you longer to snap back.',
	"That's what rumble strips are for. That loud buzz is there to snap you out of it.",
	'So next time you pull into your driveway with no memory of the trip, now you know why.',
];

// duração dos clipes 3D (s, a 15 fps): A e D fazem loop perfeito
const CLIPE: Record<string, number> = {A: 6, B: 4, C: 4, D: 4};
const LOOP = new Set(['A', 'D']);

const Fundo3D: React.FC<{shot: string; dur: number; filtro?: string}> = ({shot, dur, filtro}) => {
	const src = staticFile(`road3d/${shot}.mp4`);
	const estilo: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', filter: filtro};
	return (
		<AbsoluteFill>
			{LOOP.has(shot) ? (
				<Loop durationInFrames={CLIPE[shot] * 30}><OffthreadVideo src={src} muted style={estilo} /></Loop>
			) : (
				<OffthreadVideo src={src} muted playbackRate={Math.min(1, CLIPE[shot] / ((dur + 20) / 30))} style={estilo} />
			)}
		</AbsoluteFill>
	);
};

const Svg: React.FC<{children: React.ReactNode; tremor?: number}> = ({children, tremor = 0}) => {
	const f = useCurrentFrame();
	const dx = tremor ? Math.sin(f * 2.3) * tremor : 0, dy = tremor ? Math.cos(f * 3.1) * tremor : 0;
	return (
		<AbsoluteFill style={{transform: `translate(${dx}px, ${dy}px)`}}>
			<svg viewBox="0 0 1080 1920" width="100%" height="100%">{children}</svg>
		</AbsoluteFill>
	);
};

// painel do carro em primeira pessoa: colunas, painel, volante e mãos do boneco
const Painel: React.FC<{giro?: number; auto?: boolean; noite?: boolean}> = ({giro = 0, auto, noite}) => {
	const f = useCurrentFrame();
	const g = giro + Math.sin(f / 37) * 3;
	const escuro = noite ? '#0d0f12' : '#1e2228';
	return (
		<g>
			<path d="M0 0 H1080 V70 Q540 110 0 70Z" fill={escuro} />
			<path d="M0 0 L130 0 L40 1500 L0 1500Z" fill={escuro} />
			<path d="M1080 0 L950 0 L1040 1500 L1080 1500Z" fill={escuro} />
			<path d="M0 1480 Q540 1400 1080 1480 L1080 1920 L0 1920Z" fill={noite ? '#15181d' : '#2b3038'} stroke={CONTORNO} strokeWidth={8} />
			<g transform="translate(860, 1540)">
				<rect x={-90} y={-34} width={180} height={68} rx={18} fill="#0b0d10" stroke={CONTORNO} strokeWidth={5} />
				<circle cx={-52} cy={0} r={14} fill={auto ? '#5aff7a' : '#2a3a2e'} opacity={auto ? 0.6 + 0.4 * Math.sin(f / 5) : 1} />
				<text x={8} y={10} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={24} fill={auto ? '#5aff7a' : '#3a4a3e'}>AUTO</text>
			</g>
			<g transform={`translate(540, 1760) rotate(${g})`}>
				<circle r={330} fill="none" stroke="#14161a" strokeWidth={62} />
				<circle r={330} fill="none" stroke={CONTORNO} strokeWidth={6} opacity={0.5} />
				<path d="M-300 30 L-90 60 L90 60 L300 30" stroke="#14161a" strokeWidth={56} fill="none" />
				<circle r={110} fill="#22262c" stroke={CONTORNO} strokeWidth={8} />
				{[-1, 1].map((s) => (
					<g key={s} transform={`translate(${s * 300}, -150)`}>
						<path d={`M${s * 40} 160 Q${s * 80} 260 ${s * 60} 420`} stroke="#3f6fb0" strokeWidth={70} fill="none" strokeLinecap="round" />
						<circle r={58} fill="#fff" stroke={CONTORNO} strokeWidth={9} />
					</g>
				))}
			</g>
		</g>
	);
};

// olhos em espiral (hipnose) por cima do rosto do Personagem
const OlhosEspiral: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
	const f = useCurrentFrame();
	return (
		<g transform={`translate(${x}, ${y}) scale(${s})`}>
			{[-48, 48].map((ex) => (
				<g key={ex} transform={`translate(${ex}, -580) rotate(${f * 12})`}>
					<circle r={34} fill="#fff" stroke={CONTORNO} strokeWidth={6} />
					<path d="M0 0 Q6 -6 10 0 Q12 12 0 14 Q-16 12 -16 -2 Q-14 -22 4 -24 Q26 -22 26 2" stroke={CONTORNO} strokeWidth={5} fill="none" strokeLinecap="round" />
				</g>
			))}
		</g>
	);
};

const Cervo: React.FC<{s?: number}> = ({s = 1}) => (
	<g transform={`scale(${s})`}>
		<rect x={-120} y={-230} width={240} height={110} rx={50} fill="#8a5a30" stroke={CONTORNO} strokeWidth={8} />
		{[-90, -40, 40, 90].map((x) => <rect key={x} x={x - 12} y={-140} width={24} height={140} rx={8} fill="#7a4a24" stroke={CONTORNO} strokeWidth={6} />)}
		<path d="M80 -220 L110 -320" stroke="#8a5a30" strokeWidth={40} strokeLinecap="round" />
		<g transform="translate(115, -350)">
			<path d="M-30 -40 L-60 -110 M-45 -75 L-80 -80 M30 -40 L60 -110 M45 -75 L80 -80" stroke="#c8a070" strokeWidth={10} strokeLinecap="round" />
			<ellipse rx={48} ry={56} fill="#8a5a30" stroke={CONTORNO} strokeWidth={8} />
			<circle cx={-18} cy={-8} r={14} fill="#fff" stroke={CONTORNO} strokeWidth={4} /><circle cx={-18} cy={-8} r={6} fill={CONTORNO} />
			<circle cx={18} cy={-8} r={14} fill="#fff" stroke={CONTORNO} strokeWidth={4} /><circle cx={18} cy={-8} r={6} fill={CONTORNO} />
			<ellipse cx={0} cy={34} rx={14} ry={10} fill={CONTORNO} />
		</g>
	</g>
);

const Balao: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
	<g transform={`translate(560, 560) scale(${k})`}>
		<circle cx={-200} cy={330} r={22} fill="#fff" stroke={CONTORNO} strokeWidth={6} />
		<circle cx={-150} cy={260} r={34} fill="#fff" stroke={CONTORNO} strokeWidth={6} />
		<ellipse rx={300} ry={200} fill="#fff" stroke={CONTORNO} strokeWidth={9} />
		{children}
	</g>
);

const Hamburguer: React.FC = () => (
	<g>
		<path d="M-120 -10 Q-120 -110 0 -110 Q120 -110 120 -10Z" fill="#e0a24a" stroke={CONTORNO} strokeWidth={7} />
		<rect x={-130} y={-10} width={260} height={24} rx={10} fill="#5aaa3a" stroke={CONTORNO} strokeWidth={6} />
		<rect x={-125} y={14} width={250} height={40} rx={16} fill="#6a3a1e" stroke={CONTORNO} strokeWidth={7} />
		<path d="M-120 54 H120 Q120 100 0 100 Q-120 100 -120 54Z" fill="#e0a24a" stroke={CONTORNO} strokeWidth={7} />
	</g>
);

// 0 — dirigindo; "não lembra de um segundo"; piloto automático
const C0: React.FC<PropsCena> = ({dur, m}) => {
	const tAuto = m('autopilot');
	return (
		<>
			<Fundo3D shot="A" dur={dur} />
			<Svg><Painel auto={useCurrentFrame() >= tAuto} /></Svg>
			<Sfx src="aviao" em={0} vol={0.12} />
			<Sfx src="ding" em={tAuto} vol={0.3} />
		</>
	);
};

// 1 — "highway hypnosis": boneco na beira da estrada, olhos em espiral
const C1: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tHip = m('hypnosis');
	const hip = f >= tHip;
	return (
		<>
			<Fundo3D shot="B" dur={dur} />
			<Svg>
				<Personagem x={600} y={2180} escala={1.15} roupa="passageiro" cor="#3f6fb0" cabelo="#3a2a1a" expressao={hip ? 'neutro' : 'feliz'} bracoD={hip ? 0 : 140} cotoveloD={-40} fase={1} />
				{hip && <OlhosEspiral x={600} y={2180} s={1.15} />}
			</Svg>
			<Sfx src="whoosh" em={tHip} vol={0.35} />
		</>
	);
};

// 2 — estrada longa e chata: o cérebro passa a direção ao piloto automático
const C2: React.FC<PropsCena> = ({dur, m}) => {
	const tAuto = m('autopilot');
	return (
		<>
			<Fundo3D shot="A" dur={dur} />
			<Svg><Painel auto={useCurrentFrame() >= tAuto} /></Svg>
			<Sfx src="ding" em={tAuto} vol={0.3} />
		</>
	);
};

// 3 — a parte do cérebro dos hábitos: cérebro com engrenagem girando
const C3: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tHab = m('habits');
	const kC = usePop(tHab - 4, 10);
	return (
		<>
			<Fundo3D shot="B" dur={dur} />
			<Svg>
				<Personagem x={600} y={2180} escala={1.15} roupa="passageiro" cor="#3f6fb0" cabelo="#3a2a1a" expressao="neutro" fase={2} />
				<OlhosEspiral x={600} y={2180} s={1.15} />
				<g transform={`translate(600, 1080) scale(${kC})`}>
					<path d="M-150 40 Q-190 -60 -110 -110 Q-80 -170 0 -150 Q80 -175 120 -110 Q195 -60 150 40 Q130 100 0 100 Q-130 100 -150 40Z" fill="#f4a6b8" stroke={CONTORNO} strokeWidth={9} />
					<path d="M0 -150 V95 M-90 -90 Q-60 -40 -100 10 M90 -90 Q60 -40 100 10" stroke="#c87088" strokeWidth={7} fill="none" />
					<g transform={`rotate(${f * 6})`}>
						{Array.from({length: 8}).map((_, i) => <rect key={i} x={-12} y={-62} width={24} height={26} rx={4} fill="#5aff7a" stroke={CONTORNO} strokeWidth={4} transform={`rotate(${i * 45})`} />)}
						<circle r={44} fill="#5aff7a" stroke={CONTORNO} strokeWidth={6} />
						<circle r={16} fill="#f4a6b8" stroke={CONTORNO} strokeWidth={5} />
					</g>
				</g>
			</Svg>
			<Sfx src="pop" em={tHab - 4} vol={0.35} />
		</>
	);
};

// 4 — enquanto isso você pensa no jantar... ou na vergonha de 2014
const C4: React.FC<PropsCena> = ({dur, m}) => {
	const tJan = m('dinner'), tVerg = m('embarrassing');
	const kB = usePop(tJan - 6, 10);
	const vergonha = useCurrentFrame() >= tVerg;
	return (
		<>
			<Fundo3D shot="A" dur={dur} />
			<Svg>
				<Painel auto />
				<Balao k={kB}>
					{!vergonha ? (
						<Hamburguer />
					) : (
						<g>
							<text x={0} y={-100} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={90} fill="#1d1d1d">2014</text>
							<g transform="translate(0, 250) scale(0.42)"><Personagem x={0} y={0} escala={1} roupa="passageiro" cor="#3f6fb0" cabelo="#3a2a1a" expressao="pidao" semPernas /></g>
						</g>
					)}
				</Balao>
			</Svg>
			<Sfx src="pop" em={tJan - 6} vol={0.35} />
			<Sfx src="uhoh" em={tVerg} vol={0.35} />
		</>
	);
};

// 5 — o cérebro não gravou a memória; o trajeto some
const C5: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tMem = m('memory'), tSome = m('vanishes');
	const blur = interpolate(f, [tMem, tSome + 10], [0, 14], clamp);
	const branco = interpolate(f, [tSome - 4, tSome + 16], [0, 0.9], {...clamp, easing: Easing.in(Easing.quad)});
	const rec = f < tMem ? Math.sin(f / 5) > 0 : false;
	return (
		<>
			<Fundo3D shot="A" dur={dur} filtro={`blur(${blur}px) saturate(${1 - blur / 20})`} />
			<Svg>
				<Painel auto />
				<g transform="translate(150, 190)">
					<circle r={22} fill={f < tMem ? (rec ? '#e8262f' : '#5a1a1a') : '#444'} />
					<text x={40} y={14} fontFamily="Nunito" fontWeight={900} fontSize={44} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">{f < tMem ? 'REC' : 'NOT SAVED'}</text>
				</g>
				<rect width={1080} height={1920} fill="#fff" opacity={branco} />
			</Svg>
			<Sfx src="buzz" em={tMem} vol={0.25} />
			<Sfx src="whoosh" em={tSome - 4} vol={0.4} />
		</>
	);
};

// 6 — a parte assustadora: noite; piloto automático é lento para surpresas
const C6: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tMedo = m('scary'), tSurp = m('surprises');
	const pulso = f >= tMedo ? 0.12 + 0.1 * Math.sin(f / 6) : 0;
	return (
		<>
			<Fundo3D shot="D" dur={dur} />
			<Svg>
				<Painel auto noite />
				<rect width={1080} height={1920} fill="#8a0000" opacity={pulso} />
			</Svg>
			<Sfx src="uhoh" em={tMedo} vol={0.35} />
			<Sfx src="pop" em={tSurp} vol={0.3} />
		</>
	);
};

// 7 — algo pula na estrada (cervo nos faróis): demora mais para reagir
const C7: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tPula = m('jumps'), tVolta = m('snap');
	const kC = interpolate(f, [tPula - 4, tPula + 6], [0.2, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
	const xC = interpolate(f, [tPula - 4, tPula + 6], [1100, 560], {...clamp, easing: Easing.out(Easing.cubic)});
	const giro = f >= tVolta ? interpolate(f, [tVolta, tVolta + 8], [0, -28], clamp) : 0;
	const tremor = f >= tVolta ? Math.max(0, 14 - (f - tVolta)) : 0;
	return (
		<>
			<Fundo3D shot="D" dur={dur} />
			<Svg tremor={tremor}>
				{f >= tPula - 4 && <g transform={`translate(${xC}, 1060)`}><Cervo s={kC * 0.75} /></g>}
				<Painel auto={f < tVolta} giro={giro} noite />
			</Svg>
			<Sfx src="whoosh" em={tPula - 4} vol={0.4} />
			<Sfx src="boom" em={tVolta} vol={0.45} />
		</>
	);
};

// 8 — rumble strips: o barulho alto existe para te acordar
const C8: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tBuzz = m('buzz'), tAcorda = m('snap');
	const tremor = f >= tBuzz ? 7 : 2;
	const flash = interpolate(f, [tAcorda, tAcorda + 3, tAcorda + 12], [0, 0.7, 0], clamp);
	return (
		<>
			<AbsoluteFill style={{transform: `translate(${Math.sin(f * 2.7) * tremor}px, ${Math.cos(f * 3.3) * tremor}px) scale(1.04)`}}>
				<Fundo3D shot="C" dur={dur} />
			</AbsoluteFill>
			<Svg>
				<rect width={1080} height={1920} fill="#fff" opacity={flash} />
			</Svg>
			{[0, 1, 2, 3].map((i) => <Sfx key={i} src="buzz" em={tBuzz + i * 10} vol={0.35} />)}
			<Sfx src="ding" em={tAcorda} vol={0.35} />
		</>
	);
};

// 9 — próxima vez que chegar em casa sem lembrar da viagem: agora você sabe por quê
const C9: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tSabe = m('know');
	return (
		<>
			<Fundo3D shot="B" dur={dur} />
			<Svg>
				<Personagem x={600} y={2180} escala={1.15} roupa="passageiro" cor="#3f6fb0" cabelo="#3a2a1a" expressao={f >= tSabe ? 'feliz' : 'confuso'} bracoD={f >= tSabe ? 140 : 100} bracoE={f >= tSabe ? 140 : 0} cotoveloD={-40} cotoveloE={-40} fase={3} />
			</Svg>
			<Sfx src="ding" em={tSabe} vol={0.3} />
		</>
	);
};

const ep: DefEpisodio = {
	id: 'HighwayHypnosis',
	pastaVoz: 'voz-highway-hypnosis',
	cenas: montarCenas(FALAS, voz as unknown as VozJson),
	componentes: [C0, C1, C2, C3, C4, C5, C6, C7, C8, C9],
	destaques: new Set(),
	volumeTrilha: 0.08,
	estiloLegenda: 'limpo',
};
export default ep;
