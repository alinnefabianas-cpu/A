// Episódio (EN): Phineas Gage — barra de ferro atravessou a cabeça dele em 13/set/1848 (Cavendish, Vermont).
// Fontes: Harvard (Warren Anatomical Museum), Smithsonian Magazine, Britannica, Malcolm Macmillan (pesquisador de Gage).
// Capataz de ferrovia; socava pólvora num furo com a barra ("tamping iron", ~1,1 m, ~6 kg); faísca detonou; a barra
// entrou sob a maçã do rosto esquerda, saiu pelo topo do crânio e caiu a ~25 m (80 pés). Falava em minutos, foi
// sentado num carro de boi até a cidade; ao médico (Edward Williams) teria dito "Here is business enough for you".
// Amigos diziam que ele "não era mais o Gage" (Harlow, 1868); historiadores apontam recuperação parcial depois.
// Morreu em 1860. Crânio e barra estão no Warren Anatomical Museum, em Harvard.
// Dicas aplicadas: estilo próprio (raio-X + medidor de distância da barra); 1º quadro = capa; CTA de 1 palavra.
import React from 'react';
import {interpolate, useCurrentFrame, Easing} from 'remotion';
import {Personagem, CONTORNO} from '../../Personagem';
import {H, W} from '../../Cenarios';
import {Camera, Sfx, usePop} from '../../Video';
import {DefEpisodio, PropsCena} from '../../Episodio';
import {VozJson, montarCenas} from '../../roteiro';
import {Placa} from '../../Placa';
import {Fundo, clamp} from '../comum';
import voz from './voz.json';

export const FALAS = [
	"In 1848, an iron rod shot straight through this man's head. And then he got up and started talking.",
	'Phineas Gage was a railroad foreman in Vermont, blasting rock with gunpowder.',
	'He was packing the powder with an iron rod over a meter long, when a spark set it off.',
	'The rod flew up through his cheek, out the top of his skull, and landed about twenty-five meters away.',
	'Somehow, he was talking within minutes. He reportedly rode to town in an ox cart, sitting up.',
	'When the doctor arrived, Gage reportedly greeted him with: "Here is business enough for you."',
	'He survived. But his friends said his personality changed so much, he was no longer Gage.',
	"Today, his skull and the rod are kept at Harvard. He's one of the most famous cases in brain science.",
	'If you have no idea how he survived, comment one word: HOW.',
];

const GAGE = {roupa: 'campones' as const, cor: '#7a5a3a', cabelo: '#3a2a1a'};

// barra de ferro (comprimento em px), pontuda numa ponta
const Barra: React.FC<{len?: number}> = ({len = 900}) => (
	<g>
		<rect x={-len / 2} y={-14} width={len} height={28} rx={8} fill="#8a9098" stroke={CONTORNO} strokeWidth={7} />
		<path d={`M${len / 2 - 10} -14 L${len / 2 + 70} 0 L${len / 2 - 10} 14Z`} fill="#8a9098" stroke={CONTORNO} strokeWidth={7} strokeLinejoin="round" />
		<rect x={-len / 2 + 30} y={-6} width={len - 80} height={6} rx={3} fill="#c8ccd2" />
	</g>
);

// crânio estilo raio-X (frente); a barra entra sob a maçã esquerda e sai no topo
const Cranio: React.FC<{s?: number; barra?: number; xray?: boolean}> = ({s = 1, barra = 1, xray = true}) => {
	const osso = xray ? '#dff4ff' : '#efe6cf';
	const linha = xray ? '#9fd8ff' : CONTORNO;
	// trajeto: de (-120, 230) a (60, -330); barra desliza ao longo da reta
	const ang = (Math.atan2(-330 - 230, 60 + 120) * 180) / Math.PI;
	const cx = interpolate(barra, [0, 1], [-260, -30]), cy = interpolate(barra, [0, 1], [660, -50]);
	return (
		<g transform={`scale(${s})`}>
			<path d="M-230 -40 Q-240 -330 0 -350 Q240 -330 230 -40 Q225 90 170 150 L150 260 Q0 320 -150 260 L-170 150 Q-225 90 -230 -40Z" fill={osso} fillOpacity={xray ? 0.25 : 1} stroke={linha} strokeWidth={10} />
			<ellipse cx={-90} cy={0} rx={62} ry={56} fill={xray ? '#0b1a3a' : '#2a2a2a'} stroke={linha} strokeWidth={8} />
			<ellipse cx={90} cy={0} rx={62} ry={56} fill={xray ? '#0b1a3a' : '#2a2a2a'} stroke={linha} strokeWidth={8} />
			<path d="M0 60 L-28 130 L28 130Z" fill={xray ? '#0b1a3a' : '#2a2a2a'} stroke={linha} strokeWidth={7} />
			{[-90, -45, 0, 45, 90].map((x) => <rect key={x} x={x - 20} y={190} width={40} height={50} rx={6} fill={osso} fillOpacity={xray ? 0.4 : 1} stroke={linha} strokeWidth={5} />)}
			{barra > 0 && (
				<g transform={`translate(${cx}, ${cy}) rotate(${ang})`}><Barra len={1000} /></g>
			)}
		</g>
	);
};

const Trilhos: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<g>
		<rect width={W} height={H} fill="#bfe0f2" />
		<path d="M0 900 Q200 760 420 840 Q640 700 860 820 Q980 760 1080 800 L1080 1300 L0 1300Z" fill="#8a9a7a" stroke={CONTORNO} strokeWidth={8} />
		<path d="M-40 1300 L240 860 L420 860 L560 1300Z" fill="#a89070" />
		{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={140 - i * 40 + 100} y={900 + i * 85} width={140 + i * 70} height={22} fill="#6a4a2a" stroke={CONTORNO} strokeWidth={4} />)}
		<line x1={250} y1={870} x2={30} y2={1300} stroke="#4a4a52" strokeWidth={12} />
		<line x1={400} y1={870} x2={520} y2={1300} stroke="#4a4a52" strokeWidth={12} />
		<path d="M640 1300 Q660 980 820 960 Q1000 950 1080 1060 L1080 1300Z" fill="#9a948a" stroke={CONTORNO} strokeWidth={9} />
		<rect y={1240} width={W} height={680} fill="#8a7458" />
		{children}
	</g>
);

const FundoXray: React.FC = () => (
	<g>
		<rect width={W} height={H} fill="#0b1a3a" />
		{Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={i * 170} x2={W} y2={i * 170} stroke="#14284f" strokeWidth={4} />)}
	</g>
);

const Medidor: React.FC<{m: number; pulso?: number}> = ({m: v, pulso = 0}) => (
	<g transform={`translate(540, 1120) scale(${1 + pulso * 0.15})`}>
		<rect x={-260} y={-60} width={520} height={120} rx={28} fill="#000" stroke="#ffd23f" strokeWidth={8} />
		<text x={0} y={24} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={70} fill="#fff">{v} METERS</text>
	</g>
);

// faixa de curativo na testa do personagem (x, y, escala iguais aos do Personagem)
const Curativo: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<g transform={`translate(${x}, ${y}) scale(${s})`}>
		<path d="M-118 -630 Q0 -700 118 -630 L110 -592 Q0 -660 -110 -592Z" fill="#fff" stroke={CONTORNO} strokeWidth={7} />
		<circle cx={-40} cy={-646} r={14} fill="#e8262f" opacity={0.7} />
	</g>
);

const Boi: React.FC<{s?: number}> = ({s = 1}) => (
	<g transform={`scale(${s})`}>
		<rect x={-180} y={-240} width={360} height={170} rx={70} fill="#8a5a34" stroke={CONTORNO} strokeWidth={9} />
		{[-140, -60, 60, 140].map((x) => <rect key={x} x={x - 20} y={-90} width={40} height={90} rx={10} fill="#7a4a28" stroke={CONTORNO} strokeWidth={7} />)}
		<g transform="translate(200, -230)">
			<path d="M-20 -60 Q-60 -110 -30 -130 M40 -60 Q80 -110 50 -130" stroke="#efe6cf" strokeWidth={16} fill="none" strokeLinecap="round" />
			<ellipse rx={80} ry={70} fill="#8a5a34" stroke={CONTORNO} strokeWidth={9} />
			<ellipse cx={30} cy={30} rx={50} ry={34} fill="#d8a888" stroke={CONTORNO} strokeWidth={7} />
			<circle cx={-10} cy={-20} r={10} fill={CONTORNO} />
		</g>
	</g>
);

// 0 — CAPA no frame 0 + gancho
const C0: React.FC<PropsCena> = ({dur, m}) => {
	const tAno = m('1848'), tFala = m('talking');
	return (
		<>
			<Camera de={[540, 960, 1.0]} para={[540, 980, 1.08]} dur={dur} soco={tFala}>
				<FundoXray />
				<g transform="translate(540, 900)"><Cranio s={1.15} barra={1} /></g>
				<Placa x={540} y={230} k={1} txt="AN IRON ROD WENT" tam={80} rot={-4} />
				<g transform="translate(540, 430) rotate(4)">
					<rect x={-420} y={-92} width={840} height={176} rx={30} fill="#e8262f" stroke="#000" strokeWidth={12} />
					<text x={0} y={34} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={80} fill="#fff" stroke="#000" strokeWidth={14} paintOrder="stroke">THROUGH HIS HEAD</text>
				</g>
				<Placa x={200} y={1200} k={usePop(tAno, 10)} txt="1848" tam={70} cor="#fff" rot={-8} />
				<Placa x={720} y={1200} k={usePop(tFala, 9)} txt="...AND HE TALKED" tam={64} cor="#5aff7a" rot={6} />
			</Camera>
			<Sfx src="boom" em={0} vol={0.4} />
			<Sfx src="pop" em={tAno} vol={0.35} />
			<Sfx src="ding" em={tFala} vol={0.4} />
		</>
	);
};

// 1 — Phineas Gage, capataz de ferrovia em Vermont, explodindo rocha
const C1: React.FC<PropsCena> = ({dur, m}) => {
	const tNome = m('phineas'), tFerro = m('railroad'), tPol = m('gunpowder');
	return (
		<>
			<Camera de={[540, 1150, 1.12]} para={[540, 1100, 1.0]} dur={dur} soco={tNome}>
				<Trilhos>
					<Personagem x={540} y={2150} escala={1.15} {...GAGE} expressao="feliz" bracoD={110} cotoveloD={-30} />
					{[0, 1, 2].map((i) => <rect key={i} x={830 + i * 50} y={1440 - i * 20} width={40} height={90} rx={8} fill="#c81e26" stroke={CONTORNO} strokeWidth={6} />)}
				</Trilhos>
				<Placa x={540} y={260} k={usePop(tNome, 9)} txt="PHINEAS GAGE" tam={110} />
				<Placa x={540} y={450} k={usePop(tFerro, 10)} txt="RAILROAD FOREMAN" tam={78} cor="#fff" rot={4} />
				<Placa x={830} y={1180} k={usePop(tPol, 10)} txt="GUNPOWDER" tam={60} cor="#e8262f" corTxt="#fff" rot={-5} />
			</Camera>
			<Sfx src="ding" em={tNome} vol={0.4} />
			<Sfx src="pop" em={tFerro} vol={0.35} />
			<Sfx src="pop" em={tPol} vol={0.35} />
		</>
	);
};

// 2 — socando a pólvora com a barra de 1 metro... faísca!
const C2: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tBarra = m('rod'), tMetro = m('meter'), tFa = m('spark');
	const soca = f < tFa ? Math.abs(Math.sin(f / 6)) * 40 : 0;
	const flash = interpolate(f, [tFa, tFa + 3, tFa + 14], [0, 1, 0], clamp);
	return (
		<>
			<Camera de={[540, 1000, 1.02]} para={[540, 1000, 1.06]} dur={dur} soco={tFa}>
				<Trilhos>
					<ellipse cx={540} cy={1250} rx={120} ry={30} fill="#3a2a1a" stroke={CONTORNO} strokeWidth={6} />
					<g transform={`translate(540, ${880 - soca}) rotate(90)`}><Barra len={700} /></g>
					<Personagem x={330} y={2150} escala={1.1} {...GAGE} expressao={f >= tFa ? 'assustado' : 'serio'} olhar={1} bracoD={150} cotoveloD={-20} />
					{f >= tFa - 2 && f < tFa + 16 && <path d="M540 1240 l20 -40 l10 30 l30 -20 l-10 40 l30 10 l-40 10Z" fill="#ffd23f" stroke={CONTORNO} strokeWidth={5} />}
				</Trilhos>
				<rect width={W} height={H} fill="#fff7c0" opacity={flash} />
				<Placa x={540} y={260} k={usePop(tBarra, 10)} txt="IRON ROD" tam={110} />
				<Placa x={540} y={450} k={usePop(tMetro, 9)} txt="1.1 m · 6 kg" tam={86} cor="#fff" rot={4} />
				<Placa x={820} y={1150} k={usePop(tFa, 7)} txt="SPARK!" tam={86} cor="#e8262f" corTxt="#fff" rot={-6} />
			</Camera>
			<Sfx src="pop" em={tBarra} vol={0.35} />
			<Sfx src="pop" em={tMetro} vol={0.35} />
			<Sfx src="boom" em={tFa} vol={0.55} />
		</>
	);
};

// 3 — a barra atravessa (raio-X) e cai a 25 m (medidor)
const C3: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tBoch = m('cheek'), tTopo = m('top'), tCai = m('landed');
	const barra = interpolate(f, [tBoch - 6, tTopo + 6], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const voa = f >= tTopo + 10;
	const dist = Math.round(interpolate(f, [tTopo + 10, tCai + 12], [0, 25], {...clamp, easing: Easing.out(Easing.quad)}));
	const pulso = dist === 25 ? Math.exp(-(f - tCai - 12) / 6) : 0;
	const xb = interpolate(f, [tTopo + 10, tCai + 12], [540, 900], clamp);
	const yb = interpolate(f, [tTopo + 10, (tTopo + tCai) / 2 + 11, tCai + 12], [700, 380, 900], clamp);
	return (
		<>
			<Camera de={[540, 960, 1.04]} para={[540, 960, 1.0]} dur={dur} soco={tTopo}>
				<FundoXray />
				{!voa ? (
					<g transform="translate(540, 860)"><Cranio s={1.1} barra={barra} /></g>
				) : (
					<g>
						<g transform="translate(320, 960)"><Cranio s={0.55} barra={0} /></g>
						<g transform={`translate(${xb}, ${yb}) rotate(${f * 18})`}><Barra len={420} /></g>
						<Medidor m={dist} pulso={pulso} />
					</g>
				)}
				<Placa x={540} y={260} k={usePop(tBoch, 10)} txt={voa ? 'IT FLEW 25 METERS' : 'IN THE CHEEK...'} tam={86} />
				<Placa x={540} y={450} k={usePop(tTopo, 9)} txt="...OUT THE TOP" tam={86} cor="#e8262f" corTxt="#fff" rot={4} />
			</Camera>
			<Sfx src="whoosh" em={tBoch - 6} vol={0.4} />
			<Sfx src="whoosh" em={tTopo + 10} vol={0.4} />
			<Sfx src="ding" em={tCai + 12} vol={0.45} />
		</>
	);
};

// 4 — falando em minutos; foi sentado num carro de boi até a cidade
const C4: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tFala = m('talking'), tCarro = m('cart'), tSent = m('sitting');
	const x = interpolate(f, [tCarro - 10, dur], [760, 560], clamp);
	return (
		<>
			<Camera de={[540, 1000, 1.03]} para={[540, 1000, 1.0]} dur={dur} soco={tSent}>
				<Fundo cor="#bfe0f2" />
				<path d="M0 1000 Q300 900 600 960 Q850 1000 1080 940 L1080 1920 L0 1920Z" fill="#9ac07a" />
				<rect y={1300} width={W} height={620} fill="#c8a878" />
				<g transform={`translate(${x}, 0)`}>
					<g transform="translate(-380, 1660) scale(-1, 1)"><Boi s={0.85} /></g>
					<Personagem x={0} y={1980} escala={1.0} {...GAGE} expressao={f >= tFala ? 'feliz' : 'neutro'} bracoD={f >= tSent ? 120 : 0} cotoveloD={-30} />
					<Curativo x={0} y={1980} s={1.0} />
					<rect x={-230} y={1560} width={460} height={130} rx={10} fill="#8a6a44" stroke={CONTORNO} strokeWidth={9} />
					{[-150, 150].map((cx) => <circle key={cx} cx={cx} cy={1710} r={70} fill="#6a4a2a" stroke={CONTORNO} strokeWidth={9} />)}
				</g>
				<Placa x={540} y={260} k={usePop(tFala, 9)} txt="TALKING IN MINUTES" tam={84} />
				<Placa x={540} y={450} k={usePop(tSent, 9)} txt="SITTING UP!" tam={96} cor="#5aff7a" rot={4} />
			</Camera>
			<Sfx src="ding" em={tFala} vol={0.4} />
			<Sfx src="pop" em={tCarro} vol={0.3} />
			<Sfx src="pop" em={tSent} vol={0.35} />
		</>
	);
};

// 5 — ao médico: "Here is business enough for you."
const C5: React.FC<PropsCena> = ({dur, m}) => {
	const tDoc = m('doctor'), tFrase = m('business');
	const kB = usePop(tFrase - 4, 10);
	return (
		<>
			<Camera de={[540, 1100, 1.08]} para={[540, 1080, 1.0]} dur={dur} soco={tFrase}>
				<Fundo cor="#f2e3c0" />
				<rect y={1500} width={W} height={420} fill="#b8946a" />
				<Personagem x={300} y={2150} escala={1.05} {...GAGE} expressao="feliz" olhar={1} bracoD={130} cotoveloD={-30} />
				<Curativo x={300} y={2150} s={1.05} />
				<Personagem x={800} y={2150} escala={1.05} roupa="medico" cabelo="#6a6a6a" expressao="assustado" olhar={-1} />
				<g transform={`translate(540, 820) scale(${kB})`}>
					<path d="M-440 -200 H440 Q470 -200 470 -170 V150 Q470 180 440 180 H-120 L-240 290 L-220 180 H-440 Q-470 180 -470 150 V-170 Q-470 -200 -440 -200Z" fill="#fff" stroke={CONTORNO} strokeWidth={12} />
					<text x={0} y={-60} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={74} fill="#1d1d1d">“HERE IS BUSINESS</text>
					<text x={0} y={60} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={74} fill="#e8262f">ENOUGH FOR YOU”</text>
				</g>
				<Placa x={540} y={260} k={usePop(tDoc, 10)} txt="THE DOCTOR ARRIVES" tam={84} cor="#fff" />
			</Camera>
			<Sfx src="pop" em={tDoc} vol={0.35} />
			<Sfx src="ding" em={tFrase - 4} vol={0.4} />
		</>
	);
};

// 6 — sobreviveu; mas a personalidade mudou: "não era mais o Gage"
const C6: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tSob = m('survived'), tPers = m('personality'), tGage = m('gage');
	const mudou = f >= tPers;
	return (
		<>
			<Camera de={[540, 1000, 1.02]} para={[540, 1000, 1.05]} dur={dur} soco={tGage}>
				<Fundo cor={mudou ? '#d8c8e8' : '#d8f0d0'} />
				<rect y={1500} width={W} height={420} fill="#9a8a78" />
				<Personagem x={540} y={2150} escala={1.15} {...GAGE} expressao={mudou ? 'bravo' : 'feliz'} bracoD={mudou ? 150 : 0} cotoveloD={mudou ? -60 : 0} />
				<Curativo x={540} y={2150} s={1.15} />
				{mudou && [0, 1].map((i) => <Personagem key={i} x={i ? 940 : 140} y={2200} escala={0.8} roupa={i ? 'camponesa' : 'campones'} cor={i ? '#5a8f6a' : '#4a6a8a'} cabelo="#6b3a1f" expressao="confuso" olhar={i ? -1 : 1} />)}
				<Placa x={540} y={260} k={usePop(tSob, 9)} txt="HE SURVIVED" tam={110} cor="#5aff7a" />
				<Placa x={540} y={460} k={usePop(tGage, 9)} txt="“NO LONGER GAGE”" tam={86} cor="#fff" rot={4} />
			</Camera>
			<Sfx src="ding" em={tSob} vol={0.4} />
			<Sfx src="uhoh" em={tPers} vol={0.35} />
			<Sfx src="pop" em={tGage} vol={0.4} />
		</>
	);
};

// 7 — hoje o crânio e a barra estão em Harvard; caso famoso da neurociência
const C7: React.FC<PropsCena> = ({dur, m}) => {
	const tHarv = m('harvard'), tCien = m('science');
	const kV = usePop(2, 10);
	return (
		<>
			<Camera de={[540, 1000, 1.08]} para={[540, 1000, 1.0]} dur={dur} soco={tHarv}>
				<Fundo cor="#e9e2d0" />
				<rect y={1420} width={W} height={500} fill="#7a5a3a" />
				<g transform={`translate(540, 1000) scale(${kV})`}>
					<rect x={-420} y={-360} width={840} height={620} rx={20} fill="#dff4ff" fillOpacity={0.5} stroke={CONTORNO} strokeWidth={10} />
					<g transform="translate(-130, -40)"><Cranio s={0.62} barra={0} xray={false} /></g>
					<g transform="translate(250, -40) rotate(90)"><Barra len={480} /></g>
					<rect x={-460} y={260} width={920} height={110} fill="#5a3f2a" stroke={CONTORNO} strokeWidth={9} />
					<line x1={-380} y1={-320} x2={-300} y2={-240} stroke="#fff" strokeWidth={10} opacity={0.7} />
				</g>
				<Placa x={540} y={260} k={usePop(tHarv, 9)} txt="HARVARD" tam={130} cor="#b5121b" corTxt="#fff" />
				<Placa x={540} y={460} k={usePop(tCien, 9)} txt="BRAIN SCIENCE LEGEND" tam={74} rot={4} />
			</Camera>
			<Sfx src="ding" em={tHarv} vol={0.4} />
			<Sfx src="pop" em={tCien} vol={0.35} />
		</>
	);
};

// 8 — CTA de uma palavra: comente HOW
const C8: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tCom = m('comment'), tHow = m('how', 2);
	const kB = usePop(tCom - 4, 10), kZ = usePop(tHow, 7);
	return (
		<>
			<Camera de={[540, 1000, 1.1]} para={[540, 1000, 1.0]} dur={dur} soco={tHow}>
				<FundoXray />
				<g transform="translate(540, 1500)"><Cranio s={0.6} barra={1} /></g>
				<g transform={`translate(540, 760) scale(${kB * 0.88})`}>
					<path d="M-420 -220 H420 Q460 -220 460 -180 V160 Q460 200 420 200 H-160 L-260 300 L-240 200 H-420 Q-460 200 -460 160 V-180 Q-460 -220 -420 -220Z" fill="#fff" stroke={CONTORNO} strokeWidth={12} />
					<text x={0} y={-100} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={70} fill="#5a6070">COMMENT</text>
					<g transform={`scale(${kZ * (1 + 0.06 * Math.sin(f / 4))})`}>
						<text x={0} y={100} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={220} fill="#ffd23f" stroke={CONTORNO} strokeWidth={16} paintOrder="stroke">HOW?</text>
					</g>
				</g>
				<Placa x={540} y={1150} k={usePop(tCom, 10)} txt="JUST ONE WORD" tam={84} cor="#fff" />
			</Camera>
			<Sfx src="pop" em={tCom - 4} vol={0.4} />
			<Sfx src="boom" em={tHow} vol={0.45} />
		</>
	);
};

const ep: DefEpisodio = {
	id: 'PhineasGage',
	pastaVoz: 'voz-phineas-gage',
	cenas: montarCenas(FALAS, voz as unknown as VozJson),
	componentes: [C0, C1, C2, C3, C4, C5, C6, C7, C8],
	destaques: new Set(['1848', 'iron', 'rod', 'head', 'talking', 'phineas', 'gage', 'railroad', 'gunpowder', 'meter', 'spark', 'cheek', 'skull', 'twentyfive', 'meters', 'minutes', 'sitting', 'doctor', 'business', 'survived', 'personality', 'harvard', 'brain', 'comment', 'how']),
	volumeTrilha: 0.1,
};
export default ep;
