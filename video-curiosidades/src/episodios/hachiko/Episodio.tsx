// Episódio (EN): Hachiko esperou o dono na estação de Shibuya por quase 10 anos (1925–1935).
// Fontes: Universidade de Tóquio, National Geographic, Smithsonian, Museu Nacional de Ciência do Japão.
// Akita do professor Hidesaburo Ueno (Universidade Imperial de Tóquio); ia à estação de Shibuya buscá-lo; Ueno morreu
// de repente no trabalho em maio/1925; Hachiko voltou à estação diariamente por ~9 anos e 9 meses (até mar/1935);
// estátua de bronze inaugurada em 1934 com ele presente; em 2015 a Universidade de Tóquio fez a estátua do reencontro.
// Dicas aplicadas: estilo próprio (contador de anos + estações); 1º quadro = capa; CTA de 1 palavra no fim.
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
	'This dog waited for his owner at a train station. Every single day, for almost ten years.',
	'His name was Hachiko, and in the 1920s he lived in Tokyo with a university professor.',
	'Every afternoon, Hachiko went to Shibuya Station to meet him when his train came home.',
	"But one day in 1925, the professor didn't come back. He had died suddenly at work.",
	"Hachiko didn't understand. So the next day, he went back to the station. And the next. And the next.",
	'For almost ten years, he showed up every day, right when the train arrived.',
	'People were so moved that they built a statue of him at the station, while he was still alive.',
	'Today, millions of people meet at that statue. And in 2015, a new statue finally reunited Hachiko with his owner.',
	'If this made you emotional, comment one word: LOYAL.',
];

const PROF = {roupa: 'executivo' as const, cor: '#4a4f5a', cabelo: '#9a9a9a'};
const CREME = '#f2dcb0', CREME_E = '#d9b47a';

// Akita sentado (origem nas patas); bronze = estátua; feliz abana o rabo; triste baixa as orelhas
export const Cao: React.FC<{s?: number; feliz?: boolean; triste?: boolean; bronze?: boolean; pula?: number; olhar?: 1 | -1}> = ({s = 1, feliz, triste, bronze, pula = 0, olhar = 1}) => {
	const f = useCurrentFrame();
	const c = bronze ? '#a8763a' : CREME, ce = bronze ? '#7a5228' : CREME_E;
	const rabo = feliz ? Math.sin(f / 2) * 18 : 0;
	return (
		<g transform={`scale(${s * olhar}, ${s}) translate(0, ${-pula})`}>
			<path d={`M-110 -150 Q-230 ${-230 + rabo} -170 ${-310 + rabo} Q-120 ${-330 + rabo} -110 ${-260 + rabo}`} stroke={c} strokeWidth={46} fill="none" strokeLinecap="round" />
			<path d={`M-110 -150 Q-230 ${-230 + rabo} -170 ${-310 + rabo} Q-120 ${-330 + rabo} -110 ${-260 + rabo}`} stroke={CONTORNO} strokeWidth={56} fill="none" strokeLinecap="round" opacity={0.12} />
			<ellipse cx={-20} cy={-130} rx={150} ry={130} fill={c} stroke={CONTORNO} strokeWidth={9} />
			<rect x={30} y={-200} width={80} height={200} rx={36} fill={c} stroke={CONTORNO} strokeWidth={9} />
			<rect x={-110} y={-80} width={90} height={80} rx={36} fill={c} stroke={CONTORNO} strokeWidth={9} />
			<path d="M30 -170 Q50 -230 80 -250 L160 -250 Q175 -210 120 -160Z" fill={c} stroke={CONTORNO} strokeWidth={9} />
			<g transform="translate(115, -300)">
				<path d={triste ? 'M-70 -10 L-110 40 L-40 10Z' : 'M-70 -40 L-80 -130 L-20 -70Z'} fill={c} stroke={CONTORNO} strokeWidth={8} strokeLinejoin="round" />
				<path d={triste ? 'M40 -10 L80 40 L10 10Z' : 'M30 -60 L60 -140 L80 -40Z'} fill={c} stroke={CONTORNO} strokeWidth={8} strokeLinejoin="round" />
				<circle r={95} fill={c} stroke={CONTORNO} strokeWidth={9} />
				<ellipse cx={60} cy={30} rx={70} ry={50} fill={bronze ? '#c8964a' : '#fff6e6'} stroke={CONTORNO} strokeWidth={7} />
				<ellipse cx={105} cy={12} rx={20} ry={15} fill={CONTORNO} />
				<circle cx={20} cy={-20} r={11} fill={CONTORNO} />
				{triste && <path d="M0 -42 l34 10" stroke={CONTORNO} strokeWidth={5} />}
				{feliz && <path d="M50 60 Q75 80 100 55" stroke={CONTORNO} strokeWidth={6} fill="none" strokeLinecap="round" />}
				<path d="M-40 40 q20 10 40 0" stroke={ce} strokeWidth={6} fill="none" />
			</g>
		</g>
	);
};

// estação de Shibuya (anos 1920), entardecer
const Estacao: React.FC<{ceu?: string; children?: React.ReactNode; neve?: boolean; chuva?: boolean}> = ({ceu = '#f2b880', children, neve, chuva}) => {
	const f = useCurrentFrame();
	return (
		<g>
			<rect width={W} height={H} fill={ceu} />
			<rect x={60} y={600} width={960} height={620} fill="#c8a07a" stroke={CONTORNO} strokeWidth={10} />
			<path d="M20 610 L540 420 L1060 610Z" fill="#7a3a2a" stroke={CONTORNO} strokeWidth={10} />
			<rect x={300} y={650} width={480} height={110} rx={12} fill="#f6ead0" stroke={CONTORNO} strokeWidth={8} />
			<text x={540} y={732} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={76} fill="#7a3a2a">SHIBUYA</text>
			{[160, 420, 680, 900].map((x) => <rect key={x} x={x} y={820} width={120} height={180} fill="#f6e3a8" stroke={CONTORNO} strokeWidth={7} />)}
			<g transform="translate(540, 560)">
				<circle r={60} fill="#fff" stroke={CONTORNO} strokeWidth={8} />
				<line x1={0} y1={0} x2={0} y2={-40} stroke={CONTORNO} strokeWidth={7} />
				<line x1={0} y1={0} x2={30} y2={10} stroke={CONTORNO} strokeWidth={7} />
			</g>
			<rect y={1220} width={W} height={700} fill="#9a9590" />
			<rect y={1220} width={W} height={30} fill="#e8e0d0" />
			{Array.from({length: 12}).map((_, i) => <rect key={i} x={i * 100} y={1260} width={90} height={14} fill="#7a756f" />)}
			{children}
			{chuva && Array.from({length: 40}).map((_, i) => <line key={i} x1={(i * 61 + f * 6) % 1140 - 30} y1={(i * 137 + f * 40) % 1920} x2={(i * 61 + f * 6) % 1140 - 40} y2={(i * 137 + f * 40) % 1920 + 60} stroke="#cfe3ff" strokeWidth={5} opacity={0.8} />)}
			{neve && Array.from({length: 40}).map((_, i) => <circle key={i} cx={(i * 113 + Math.sin(f / 10 + i) * 30) % 1080} cy={(i * 197 + f * 5) % 1920} r={8 + (i % 3) * 4} fill="#fff" />)}
		</g>
	);
};

const Trem: React.FC<{s?: number}> = ({s = 1}) => (
	<g transform={`scale(${s})`}>
		<rect x={-420} y={-300} width={840} height={260} rx={30} fill="#3a5a3a" stroke={CONTORNO} strokeWidth={10} />
		<rect x={-440} y={-330} width={880} height={50} rx={20} fill="#2a3a2a" stroke={CONTORNO} strokeWidth={8} />
		{[-330, -170, -10, 150, 300].map((x) => <rect key={x} x={x} y={-260} width={110} height={110} rx={10} fill="#f6e3a8" stroke={CONTORNO} strokeWidth={6} />)}
		{[-300, -150, 150, 300].map((x) => <circle key={x} cx={x} cy={-30} r={40} fill="#2a2a2a" stroke={CONTORNO} strokeWidth={8} />)}
	</g>
);

const Contador: React.FC<{ano: number; pulso?: number}> = ({ano, pulso = 0}) => (
	<g transform={`translate(780, 640) scale(${1 + pulso * 0.2})`}>
		<rect x={-190} y={-66} width={380} height={132} rx={30} fill="#000" stroke="#ffd23f" strokeWidth={8} />
		<text x={0} y={26} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={70} fill="#fff">YEAR {ano}</text>
	</g>
);

const Pedestal: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<g>
		<rect x={-220} y={0} width={440} height={260} fill="#9a9a96" stroke={CONTORNO} strokeWidth={9} />
		<rect x={-250} y={-20} width={500} height={40} fill="#b8b8b2" stroke={CONTORNO} strokeWidth={8} />
		<text x={0} y={150} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={60} fill="#4a4a46">HACHIKO</text>
		<g transform="translate(0, -20)">{children}</g>
	</g>
);

// 0 — CAPA no frame 0 + gancho
const C0: React.FC<PropsCena> = ({dur, m}) => {
	const tTodo = m('every');
	return (
		<>
			<Camera de={[540, 960, 1.0]} para={[540, 1050, 1.1]} dur={dur} soco={tTodo}>
				<Estacao ceu="#e8a070">
					<g transform="translate(560, 1840)"><Cao s={1.25} triste /></g>
				</Estacao>
				<Placa x={540} y={270} k={1} txt="HE WAITED ALMOST" tam={84} rot={-4} />
				<g transform="translate(540, 470) rotate(4)">
					<rect x={-370} y={-105} width={740} height={200} rx={30} fill="#e8262f" stroke="#000" strokeWidth={12} />
					<text x={0} y={55} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={160} fill="#fff" stroke="#000" strokeWidth={14} paintOrder="stroke">10 YEARS</text>
				</g>
				<Placa x={540} y={1150} k={usePop(tTodo, 9)} txt="EVERY SINGLE DAY" tam={84} cor="#fff" />
			</Camera>
			<Sfx src="ding" em={0} vol={0.4} />
			<Sfx src="pop" em={tTodo} vol={0.35} />
		</>
	);
};

// 1 — Hachiko e o professor em Tóquio, anos 1920
const C1: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tNome = m('hachiko'), tProf = m('professor');
	return (
		<>
			<Camera de={[540, 1100, 1.15]} para={[540, 1100, 1.05]} dur={dur} soco={tNome}>
				<Fundo cor="#f2e3c0" />
				<rect y={1500} width={W} height={420} fill="#b8946a" />
				<g transform="translate(720, 1800)"><Cao s={1.0} feliz olhar={-1} /></g>
				{f >= tProf - 6 && <Personagem x={300} y={2120} escala={1.1} {...PROF} expressao="feliz" olhar={1} bracoD={110} cotoveloD={-30} fase={1} />}
				<Placa x={540} y={260} k={usePop(tNome, 9)} txt="HACHIKO" tam={130} />
				<Placa x={540} y={450} k={usePop(tProf, 10)} txt="+ THE PROFESSOR" tam={84} cor="#fff" rot={4} />
			</Camera>
			<Sfx src="ding" em={tNome} vol={0.4} />
			<Sfx src="pop" em={tProf} vol={0.35} />
		</>
	);
};

// 2 — toda tarde ia à estação de Shibuya buscá-lo
const C2: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tEst = m('shibuya'), tTrem = m('train');
	const xt = interpolate(f, [tTrem - 20, tTrem + 4], [1700, 540], {...clamp, easing: Easing.out(Easing.cubic)});
	const chegou = f >= tTrem + 8;
	return (
		<>
			<Camera de={[540, 1100, 1.1]} para={[540, 1150, 1.0]} dur={dur} soco={tTrem + 4}>
				<Estacao>
					<g transform={`translate(${xt}, 1250)`}><Trem s={0.9} /></g>
					<g transform="translate(260, 1800)"><Cao s={0.9} feliz={chegou} /></g>
					{chegou && <Personagem x={760} y={2120} escala={1.0} {...PROF} expressao="feliz" olhar={-1} bracoE={130} cotoveloE={-20} fase={2} />}
				</Estacao>
				<Placa x={540} y={260} k={usePop(tEst, 10)} txt="SHIBUYA STATION" tam={90} />
				<Placa x={540} y={1150} k={usePop(tTrem + 8, 9)} txt="HE'S HOME!" tam={110} cor="#5aff7a" />
			</Camera>
			<Sfx src="pop" em={tEst} vol={0.35} />
			<Sfx src="whoosh" em={tTrem - 20} vol={0.4} />
			<Sfx src="ding" em={tTrem + 8} vol={0.4} />
		</>
	);
};

// 3 — 1925: o professor não voltou
const C3: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tAno = m('1925'), tVolta = m('back');
	const xt = interpolate(f, [0, tVolta - 4], [1700, 540], {...clamp, easing: Easing.out(Easing.cubic)});
	const escurece = interpolate(f, [tVolta, tVolta + 30], [0, 0.35], clamp);
	return (
		<>
			<Camera de={[540, 1150, 1.1]} para={[560, 1300, 1.25]} dur={dur}>
				<Estacao ceu="#c8906a">
					<g transform={`translate(${xt}, 1250)`}><Trem s={0.9} /></g>
					<g transform="translate(400, 1800)"><Cao s={1.0} triste={f >= tVolta} /></g>
					{f >= tVolta + 10 && <text x={680} y={1350} fontFamily="Nunito" fontWeight={900} fontSize={110} fill="#fff" stroke={CONTORNO} strokeWidth={10} paintOrder="stroke">?</text>}
				</Estacao>
				<rect width={W} height={H} fill="#1d2a66" opacity={escurece} />
				<Placa x={540} y={420} k={usePop(tAno, 10)} txt="1925" tam={130} />
			</Camera>
			<Sfx src="pop" em={tAno} vol={0.35} />
			<Sfx src="whoosh" em={tVolta} vol={0.25} />
		</>
	);
};

// 4 — não entendeu: voltou no dia seguinte... e no outro... (contador de anos começa)
const C4: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tProx = m('next'), tProx2 = m('next', 2), tProx3 = m('next', 3);
	const dia = f < tProx2 ? 1 : f < tProx3 ? 2 : 3;
	const ceus = ['#e8a070', '#d89a7a', '#c8906a'];
	return (
		<>
			<Camera de={[540, 1150, 1.1]} para={[540, 1150, 1.05]} dur={dur}>
				<Estacao ceu={ceus[dia - 1]} chuva={dia === 2}>
					<g transform={`translate(${dia === 1 ? 400 : dia === 2 ? 560 : 700}, 1800)`}><Cao s={1.0} triste /></g>
				</Estacao>
				{f >= tProx && <Placa x={540} y={280} k={1} txt={['THE NEXT DAY...', 'AND THE NEXT...', 'AND THE NEXT...'][dia - 1]} tam={90} cor="#fff" />}
			</Camera>
			<Sfx src="pop" em={tProx} vol={0.3} />
			<Sfx src="pop" em={tProx2} vol={0.3} />
			<Sfx src="pop" em={tProx3} vol={0.3} />
		</>
	);
};

// 5 — quase 10 anos, todos os dias, na hora do trem (anos e estações passam)
const C5: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tAnos = m('years');
	const ano = Math.min(10, 1 + Math.floor((f / dur) * 10));
	const est = Math.floor((f / dur) * 40) % 4; // 0 verão, 1 outono, 2 inverno, 3 primavera
	const ceus = ['#9fd0f0', '#e8a070', '#c8d4e0', '#f2c8d8'];
	const pulso = Math.exp(-((f % Math.max(1, Math.floor(dur / 10))) / 4));
	return (
		<>
			<Camera de={[540, 1150, 1.1]} para={[540, 1150, 1.05]} dur={dur}>
				<Estacao ceu={ceus[est]} neve={est === 2} chuva={est === 1}>
					<g transform="translate(560, 1800)"><Cao s={1.0} triste /></g>
					{est === 3 && Array.from({length: 14}).map((_, i) => <circle key={i} cx={(i * 97 + f * 3) % 1080} cy={(i * 151 + f * 4) % 1200} r={10} fill="#f8a8c8" />)}
				</Estacao>
				<Contador ano={ano} pulso={pulso} />
				<Placa x={540} y={280} k={usePop(tAnos, 10)} txt="ALMOST 10 YEARS" tam={90} />
			</Camera>
			{Array.from({length: 9}).map((_, i) => <Sfx key={i} src="pop" em={Math.floor(((i + 1) / 10) * dur)} vol={0.18} />)}
		</>
	);
};

// 6 — fizeram uma estátua dele na estação, ainda em vida
const C6: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tEst = m('statue'), tVivo = m('alive');
	const kS = usePop(tEst - 4, 11);
	return (
		<>
			<Camera de={[540, 1100, 1.1]} para={[540, 1100, 1.0]} dur={dur} soco={tVivo}>
				<Estacao ceu="#9fd0f0">
					<g transform={`translate(380, 1500) scale(${kS})`}><Pedestal><g transform="scale(0.7)"><Cao bronze /></g></Pedestal></g>
					<g transform="translate(820, 1820)"><Cao s={0.75} feliz={f >= tVivo} olhar={-1} /></g>
					{[0, 1, 2].map((i) => <Personagem key={i} x={150 + i * 380} y={2150} escala={0.7} roupa={i === 1 ? 'camponesa' : 'executivo'} cor={['#5a3f6a', '#b8577a', '#3b3f4a'][i]} cabelo="#1d1d1d" expressao="feliz" bracoD={140} cotoveloD={-20} fase={i + 3} />)}
				</Estacao>
				<Placa x={540} y={260} k={usePop(tEst, 10)} txt="A STATUE FOR HIM" tam={90} />
				<Placa x={540} y={450} k={usePop(tVivo, 9)} txt="WHILE HE WAS ALIVE" tam={76} cor="#fff" rot={4} />
			</Camera>
			<Sfx src="ding" em={tEst} vol={0.4} />
			<Sfx src="pop" em={tVivo} vol={0.35} />
		</>
	);
};

// 7 — hoje milhões se encontram na estátua; em 2015, a estátua do reencontro
const C7: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tMil = m('millions'), tAno = m('2015'), tReun = m('reunited');
	const fase2 = f >= tAno - 6;
	const kR = usePop(tAno - 2, 10);
	return (
		<>
			<Camera de={[540, 1100, 1.1]} para={[540, 1100, 1.0]} dur={dur} soco={tReun}>
				{!fase2 ? (
					<Estacao ceu="#9fd0f0">
						<g transform="translate(540, 1480)"><Pedestal><g transform="scale(0.7)"><Cao bronze /></g></Pedestal></g>
						{Array.from({length: 8}).map((_, i) => <Personagem key={i} x={80 + i * 135} y={2160 + (i % 2) * 40} escala={0.55} roupa={i % 3 === 0 ? 'camponesa' : 'passageiro'} cor={['#4f7cc9', '#e8392f', '#3c8a4a', '#c9762e'][i % 4]} cabelo={['#1d1d1d', '#6b3a1f', '#c9a227'][i % 3]} expressao="feliz" fase={i} />)}
					</Estacao>
				) : (
					<g>
						<Fundo cor="#e9e2d0" />
						<rect y={1600} width={W} height={320} fill="#b8946a" />
						<g transform={`translate(540, 1420) scale(${kR})`}>
							<rect x={-360} y={0} width={720} height={200} fill="#9a9a96" stroke={CONTORNO} strokeWidth={9} />
							<g transform="translate(-130, 0)"><Personagem x={0} y={0} escala={0.85} roupa="executivo" cor="#8a5a2a" cabelo="#6a4a2a" expressao="feliz" bracoD={120} bracoE={120} cotoveloD={-30} cotoveloE={-30} fase={1} /></g>
							<g transform="translate(170, -10) rotate(-15)"><Cao s={0.7} bronze feliz pula={80} olhar={-1} /></g>
						</g>
					</g>
				)}
				<Placa x={540} y={260} k={usePop(tMil, 10)} txt={fase2 ? '2015' : 'MILLIONS MEET HERE'} tam={fase2 ? 130 : 84} />
				<Placa x={540} y={460} k={usePop(tReun, 9)} txt="TOGETHER AGAIN" tam={96} cor="#5aff7a" rot={4} />
			</Camera>
			<Sfx src="pop" em={tMil} vol={0.35} />
			<Sfx src="whoosh" em={tAno - 6} vol={0.3} />
			<Sfx src="ding" em={tReun} vol={0.5} />
		</>
	);
};

// 8 — CTA de uma palavra: comente LOYAL
const C8: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tCom = m('comment'), tLeal = m('loyal');
	const kB = usePop(tCom - 4, 10), kZ = usePop(tLeal, 7);
	return (
		<>
			<Camera de={[540, 1000, 1.1]} para={[540, 1000, 1.0]} dur={dur} soco={tLeal}>
				<Estacao ceu="#e8a070">
					<g transform="translate(560, 1800)"><Cao s={0.95} feliz /></g>
				</Estacao>
				<g transform={`translate(540, 800) scale(${kB * 0.88})`}>
					<path d="M-420 -220 H420 Q460 -220 460 -180 V160 Q460 200 420 200 H-160 L-260 300 L-240 200 H-420 Q-460 200 -460 160 V-180 Q-460 -220 -420 -220Z" fill="#fff" stroke={CONTORNO} strokeWidth={12} />
					<text x={0} y={-100} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={70} fill="#5a6070">COMMENT</text>
					<g transform={`scale(${kZ * (1 + 0.06 * Math.sin(f / 4))})`}>
						<text x={0} y={100} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={200} fill="#ffd23f" stroke={CONTORNO} strokeWidth={16} paintOrder="stroke">LOYAL</text>
					</g>
				</g>
				<Placa x={540} y={1150} k={usePop(tCom, 10)} txt="JUST ONE WORD" tam={84} cor="#fff" />
			</Camera>
			<Sfx src="pop" em={tCom - 4} vol={0.4} />
			<Sfx src="boom" em={tLeal} vol={0.45} />
		</>
	);
};

const ep: DefEpisodio = {
	id: 'Hachiko',
	pastaVoz: 'voz-hachiko',
	cenas: montarCenas(FALAS, voz as unknown as VozJson),
	componentes: [C0, C1, C2, C3, C4, C5, C6, C7, C8],
	destaques: new Set(['waited', 'every', 'ten', 'years', 'hachiko', 'tokyo', 'professor', 'shibuya', 'train', '1925', 'back', 'next', 'statue', 'alive', 'millions', '2015', 'reunited', 'comment', 'loyal']),
	volumeTrilha: 0.1,
};
export default ep;
