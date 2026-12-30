// Episódio (EN): Stanislav Petrov e o alarme nuclear falso de 26/set/1983.
// Fontes: BBC, Britannica, Arms Control Association, NPR (obituário 2017), Dresden Peace Prize (2013).
// Petrov era o oficial de plantão no bunker Serpukhov-15 (sistema de alerta antecipado Oko). Logo após a meia-noite
// o sistema indicou 1 míssil Minuteman lançado dos EUA, depois mais 4 (total 5). Ele julgou alarme falso (um ataque
// real teria centenas de mísseis; radares de solo nada viam) e reportou como defeito. Causa: luz do sol refletida em
// nuvens altas confundiu os satélites. Não foi premiado; a história só veio a público em 1998 (memórias de Votintsev).
// Dicas aplicadas: estilo próprio (contador de mísseis + cronômetro de decisão); 1º quadro = capa; CTA de 1 palavra.
import React from 'react';
import {interpolate, useCurrentFrame, Easing} from 'remotion';
import {Personagem, CONTORNO} from '../../Personagem';
import {H, W} from '../../Cenarios';
import {Camera, Sfx, usePop} from '../../Video';
import {DefEpisodio, PropsCena} from '../../Episodio';
import {VozJson, montarCenas} from '../../roteiro';
import {Placa} from '../../Placa';
import {Fundo, Xis, clamp} from '../comum';
import voz from './voz.json';

export const FALAS = [
	'In 1983, one man got an alarm saying nuclear missiles were coming. And he decided to ignore it.',
	'His name was Stanislav Petrov, the officer on duty in a secret Soviet early-warning bunker.',
	'Just after midnight, the alarms went off. One American missile had launched. Then two. Three. Five.',
	'His job was to report it. And the Soviet Union could have fired back.',
	'He had only minutes to decide. But something felt wrong. Why would America start a war with just five missiles?',
	'So he reported it as a false alarm. And then he waited, terrified.',
	'Nothing hit. The satellite had mistaken sunlight bouncing off clouds for missile launches.',
	'He got no medal. In fact, the world only learned his story fifteen years later.',
	'If you think he saved the world, comment one word: HERO.',
];

const PETROV = {roupa: 'oficial' as const, cabelo: '#5a4630'};

// bunker: parede escura, telão com mapa, console com luzes; alerta = luz vermelha piscando
const Bunker: React.FC<{alerta?: boolean; children?: React.ReactNode}> = ({alerta, children}) => {
	const f = useCurrentFrame();
	const pisca = alerta ? (Math.sin(f / 3) > 0 ? 0.32 : 0.08) : 0;
	return (
		<g>
			<rect width={W} height={H} fill="#2c3a36" />
			{Array.from({length: 7}).map((_, i) => <line key={i} x1={0} y1={160 + i * 200} x2={W} y2={160 + i * 200} stroke="#24302c" strokeWidth={8} />)}
			{children}
			<rect y={1240} width={W} height={680} fill="#4a5450" stroke={CONTORNO} strokeWidth={10} />
			{Array.from({length: 14}).map((_, i) => (
				<circle key={i} cx={70 + i * 72} cy={1300} r={16} fill={['#e8262f', '#5aff7a', '#ffd23f'][(i + Math.floor(f / 8)) % 3]} stroke={CONTORNO} strokeWidth={4} />
			))}
			<rect width={W} height={H} fill="#ff0000" opacity={pisca} />
		</g>
	);
};

// telão com mapa (EUA à esquerda, URSS à direita) e trajetórias de mísseis
const Tela: React.FC<{n?: number; volta?: number; txt?: string; corTxt?: string; verde?: boolean}> = ({n = 0, volta = 0, txt, corTxt = '#e8262f', verde}) => {
	const f = useCurrentFrame();
	return (
		<g transform="translate(540, 860)">
			<rect x={-460} y={-300} width={920} height={560} rx={24} fill="#0c1a14" stroke={CONTORNO} strokeWidth={14} />
			<rect x={-440} y={-280} width={880} height={520} rx={14} fill="none" stroke={verde ? '#5aff7a' : '#2f6a4a'} strokeWidth={4} />
			<path d="M-400 -100 Q-330 -190 -230 -150 Q-170 -60 -230 40 Q-320 80 -390 10Z" fill="#1f4a34" stroke="#5aff7a" strokeWidth={4} />
			<path d="M150 -180 Q300 -230 410 -150 Q430 -40 330 20 Q220 40 150 -40Z" fill="#1f4a34" stroke="#5aff7a" strokeWidth={4} />
			{Array.from({length: n}).map((_, i) => {
				const a = Math.min(1, ((f + i * 7) % 60) / 50);
				const y0 = -80 + i * 22, cy = -260 - i * 10, b = 1 - a;
				const px = b * b * -300 + 2 * a * b * 0 + a * a * 280, py = b * b * y0 + 2 * a * b * cy + a * a * (y0 - 40);
				return (
					<g key={i}>
						<path d={`M-300 ${y0} Q0 ${cy} 280 ${y0 - 40}`} fill="none" stroke="#e8262f" strokeWidth={6} strokeDasharray="20 14" />
						<circle cx={px} cy={py} r={14} fill="#ff5a5a" />
					</g>
				);
			})}
			{Array.from({length: volta}).map((_, i) => (
				<path key={i} d={`M280 ${-40 + i * 30} Q0 ${-300 - i * 12} -300 ${-60 + i * 30}`} fill="none" stroke="#ffd23f" strokeWidth={7} strokeDasharray="20 14" />
			))}
			{txt && <text x={0} y={200} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={84} fill={corTxt}>{txt}</text>}
		</g>
	);
};

const Contador: React.FC<{n: number; pulso?: number}> = ({n, pulso = 0}) => (
	<g transform={`translate(540, 560) scale(${1 + pulso * 0.2})`}>
		<rect x={-300} y={-62} width={600} height={124} rx={28} fill="#000" stroke="#e8262f" strokeWidth={8} />
		<text x={0} y={24} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={66} fill="#fff">MISSILES: {n}</text>
	</g>
);

const Telefone: React.FC<{x: number; y: number; s?: number; vermelho?: boolean}> = ({x, y, s = 1, vermelho = true}) => (
	<g transform={`translate(${x}, ${y}) scale(${s})`}>
		<rect x={-110} y={-60} width={220} height={120} rx={26} fill={vermelho ? '#c81e26' : '#2a2a2a'} stroke={CONTORNO} strokeWidth={9} />
		<path d="M-120 -70 Q0 -150 120 -70 L90 -40 Q0 -90 -90 -40Z" fill={vermelho ? '#e8262f' : '#3a3a3a'} stroke={CONTORNO} strokeWidth={9} />
		<circle r={34} fill="#f2f2f2" stroke={CONTORNO} strokeWidth={6} />
	</g>
);

const Medalha: React.FC<{s?: number}> = ({s = 1}) => (
	<g transform={`scale(${s})`}>
		<path d="M-60 -260 L-20 -90 L20 -90 L60 -260Z" fill="#e8262f" stroke={CONTORNO} strokeWidth={8} />
		<circle cy={0} r={110} fill="#ffd23f" stroke={CONTORNO} strokeWidth={10} />
		<path d="M0 -60 L18 -18 L62 -18 L26 10 L40 54 L0 28 L-40 54 L-26 10 L-62 -18 L-18 -18Z" fill="#e0a800" stroke={CONTORNO} strokeWidth={5} />
	</g>
);

// 0 — CAPA no frame 0 + gancho
const C0: React.FC<PropsCena> = ({dur, m}) => {
	const tAno = m('1983'), tIgn = m('ignore');
	const kAno = usePop(tAno, 10), kIgn = usePop(tIgn, 9);
	return (
		<>
			<Camera de={[540, 960, 1.0]} para={[540, 1000, 1.08]} dur={dur} soco={tIgn}>
				<Bunker alerta>
					<Tela n={5} txt="LAUNCH DETECTED" />
				</Bunker>
				<Personagem x={540} y={2200} escala={1.15} {...PETROV} expressao={'serio'} />
				<Placa x={540} y={240} k={1} txt="HE IGNORED A" tam={84} rot={-4} />
				<g transform="translate(540, 440) rotate(4)">
					<rect x={-410} y={-92} width={820} height={176} rx={30} fill="#e8262f" stroke="#000" strokeWidth={12} />
					<text x={0} y={34} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={96} fill="#fff" stroke="#000" strokeWidth={14} paintOrder="stroke">NUCLEAR ALARM</text>
				</g>
				<Placa x={200} y={1195} k={kAno} txt="1983" tam={70} cor="#fff" rot={-8} />
				<Placa x={730} y={1195} k={kIgn} txt="ON PURPOSE" tam={66} cor="#5aff7a" rot={6} />
			</Camera>
			<Sfx src="alarme" em={0} vol={0.3} />
			<Sfx src="pop" em={tAno} vol={0.35} />
			<Sfx src="boom" em={tIgn} vol={0.4} />
		</>
	);
};

// 1 — Stanislav Petrov, oficial de plantão num bunker secreto soviético
const C1: React.FC<PropsCena> = ({dur, m}) => {
	const tNome = m('stanislav'), tBunker = m('bunker');
	return (
		<>
			<Camera de={[540, 1200, 1.15]} para={[540, 1100, 1.0]} dur={dur} soco={tNome}>
				<Bunker>
					<Tela txt="ALL QUIET" corTxt="#5aff7a" verde />
				</Bunker>
				<Personagem x={540} y={2150} escala={1.15} {...PETROV} expressao="neutro" olhar={1} />
				<Placa x={540} y={260} k={usePop(tNome, 9)} txt="STANISLAV PETROV" tam={92} />
				<Placa x={540} y={450} k={usePop(tBunker, 10)} txt="SECRET BUNKER" tam={80} cor="#fff" rot={4} />
			</Camera>
			<Sfx src="ding" em={tNome} vol={0.4} />
			<Sfx src="pop" em={tBunker} vol={0.35} />
		</>
	);
};

// 2 — meia-noite: alarmes; contador de mísseis 1, 2, 3, 5
const C2: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tAl = m('alarms'), t1 = m('one'), t2 = m('two'), t3 = m('three'), t5 = m('five');
	const n = f >= t5 ? 5 : f >= t3 ? 3 : f >= t2 ? 2 : f >= t1 ? 1 : 0;
	const ult = [t1, t2, t3, t5].filter((t) => f >= t).pop() ?? -99;
	const pulso = Math.exp(-(f - ult) / 5);
	const alerta = f >= tAl;
	return (
		<>
			<Camera de={[540, 1000, 1.05]} para={[540, 960, 1.12]} dur={dur} soco={t5}>
				<Bunker alerta={alerta}>
					<Tela n={n} txt={alerta ? 'LAUNCH' : '00:15'} corTxt={alerta ? '#e8262f' : '#5aff7a'} />
				</Bunker>
				{f >= t1 - 4 && <Contador n={n} pulso={pulso} />}
				<Personagem x={540} y={2150} escala={1.15} {...PETROV} expressao={alerta ? 'assustado' : 'neutro'} />
				<Placa x={540} y={260} k={usePop(m('midnight'), 10)} txt="JUST AFTER MIDNIGHT" tam={80} cor="#fff" />
			</Camera>
			<Sfx src="alarme" em={tAl} vol={0.35} />
			{[t1, t2, t3, t5].map((t, i) => <Sfx key={i} src="buzz" em={t} vol={0.3} />)}
		</>
	);
};

// 3 — o trabalho dele era reportar; a URSS poderia revidar
const C3: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tRep = m('report'), tFogo = m('fired');
	const volta = f >= tFogo ? Math.min(5, 1 + Math.floor((f - tFogo) / 4)) : 0;
	return (
		<>
			<Camera de={[540, 1000, 1.08]} para={[540, 960, 1.0]} dur={dur} soco={tFogo}>
				<Bunker alerta>
					<Tela n={5} volta={volta} txt={volta ? 'WAR?' : 'LAUNCH'} corTxt={volta ? '#ffd23f' : '#e8262f'} />
				</Bunker>
				<Telefone x={830} y={1500} s={1.1} />
				<Personagem x={420} y={2150} escala={1.15} {...PETROV} expressao="serio" olhar={1} />
				<Placa x={540} y={260} k={usePop(tRep, 10)} txt="REPORT IT?" tam={110} />
				<Placa x={540} y={460} k={usePop(tFogo, 9)} txt="THEY COULD FIRE BACK" tam={72} cor="#ffd23f" rot={4} />
			</Camera>
			<Sfx src="pop" em={tRep} vol={0.35} />
			<Sfx src="whoosh" em={tFogo} vol={0.45} />
		</>
	);
};

// 4 — minutos para decidir: cronômetro; algo parece errado; só cinco mísseis?
const C4: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tMin = m('minutes'), tErr = m('wrong'), tCinco = m('five');
	const seg = Math.max(0, Math.round(interpolate(f, [tMin, dur], [600, 380], clamp)));
	const relogio = `${String(Math.floor(seg / 60)).padStart(2, '0')}:${String(seg % 60).padStart(2, '0')}`;
	const duvida = f >= tErr;
	return (
		<>
			<Camera de={[540, 960, 1.03]} para={[540, 980, 1.06]} dur={dur} soco={tCinco}>
				<Bunker alerta>
					<Tela n={5} txt={relogio} corTxt="#ffd23f" />
				</Bunker>
				<Personagem x={540} y={2150} escala={1.15} {...PETROV} expressao={duvida ? 'confuso' : 'serio'} bracoD={duvida ? 140 : 0} cotoveloD={duvida ? -60 : 0} />
				{duvida && <text x={800} y={1520} fontFamily="Nunito" fontWeight={900} fontSize={150} fill="#ffd23f" stroke={CONTORNO} strokeWidth={12} paintOrder="stroke">?</text>}
				<Placa x={540} y={260} k={usePop(tMin, 10)} txt="MINUTES TO DECIDE" tam={84} cor="#fff" />
				<Placa x={540} y={460} k={usePop(tCinco, 9)} txt="ONLY 5 MISSILES?" tam={84} rot={4} />
			</Camera>
			<Sfx src="pop" em={tMin} vol={0.35} />
			<Sfx src="uhoh" em={tErr} vol={0.35} />
			<Sfx src="pop" em={tCinco} vol={0.4} />
		</>
	);
};

// 5 — reportou como alarme falso... e esperou, apavorado
const C5: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tFalso = m('false'), tEsp = m('waited');
	const esperando = f >= tEsp;
	const gota = (f % 30) / 30;
	return (
		<>
			<Camera de={[540, 960, 1.03]} para={[540, 1000, 1.08]} dur={dur} soco={tFalso}>
				<Bunker alerta={!esperando}>
					<Tela n={esperando ? 0 : 5} txt={esperando ? '...' : 'FALSE ALARM'} corTxt={esperando ? '#5aff7a' : '#ffd23f'} />
				</Bunker>
				<Telefone x={830} y={1500} s={1.1} />
				<Personagem x={420} y={2150} escala={1.15} {...PETROV} expressao={esperando ? 'assustado' : 'serio'} olhar={1} bracoD={esperando ? 0 : 120} cotoveloD={esperando ? 0 : -30} />
				{esperando && <path d={`M520 ${1480 + gota * 80} q14 24 0 34 q-14 -10 0 -34`} fill="#8fd0ff" stroke={CONTORNO} strokeWidth={4} opacity={1 - gota} />}
				<Placa x={540} y={260} k={usePop(tFalso, 9)} txt="FALSE ALARM" tam={120} cor="#5aff7a" />
				<Placa x={540} y={460} k={usePop(tEsp, 10)} txt="...AND HE WAITED" tam={80} cor="#fff" rot={4} />
			</Camera>
			<Sfx src="ding" em={tFalso} vol={0.4} />
		</>
	);
};

// 6 — nada atingiu; o satélite confundiu sol refletido em nuvens com lançamentos
const C6: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tNada = m('nothing'), tSat = m('satellite'), tSol = m('sunlight');
	const espaco = f >= tSat - 4;
	return (
		<>
			<Camera de={[540, 1000, 1.05]} para={[540, 960, 1.0]} dur={dur} soco={tSol}>
				{!espaco ? (
					<Bunker>
						<Tela txt="NOTHING HIT" corTxt="#5aff7a" verde />
					</Bunker>
				) : (
					<g>
						<rect width={W} height={H} fill="#0a1030" />
						{Array.from({length: 40}).map((_, i) => <circle key={i} cx={(i * 137) % W} cy={(i * 211) % 1200} r={3 + (i % 3)} fill="#fff" opacity={0.7} />)}
						<circle cx={540} cy={2300} r={1200} fill="#3a7bd5" stroke={CONTORNO} strokeWidth={12} />
						{[[300, 1250], [620, 1180], [860, 1290]].map(([x, y], i) => (
							<g key={i}>
								<ellipse cx={x} cy={y} rx={130} ry={46} fill="#fff" stroke={CONTORNO} strokeWidth={6} />
								{f >= tSol && <circle cx={x} cy={y - 10} r={20 + 14 * Math.abs(Math.sin(f / 4 + i))} fill="#fff7a0" opacity={0.9} />}
							</g>
						))}
						<circle cx={120} cy={300} r={90} fill="#ffd23f" stroke={CONTORNO} strokeWidth={8} />
						{f >= tSol && [0, 1, 2].map((i) => <line key={i} x1={160} y1={340} x2={[300, 620, 860][i]} y2={[1210, 1140, 1250][i]} stroke="#fff7a0" strokeWidth={6} strokeDasharray="18 12" opacity={0.8} />)}
						<g transform={`translate(${740 + Math.sin(f / 20) * 10}, 720)`}>
							<rect x={-60} y={-50} width={120} height={100} rx={12} fill="#c8c8c8" stroke={CONTORNO} strokeWidth={8} />
							<rect x={-230} y={-30} width={150} height={60} fill="#3a5ac8" stroke={CONTORNO} strokeWidth={6} />
							<rect x={80} y={-30} width={150} height={60} fill="#3a5ac8" stroke={CONTORNO} strokeWidth={6} />
							<path d="M-20 50 L-40 100 L40 100 L20 50Z" fill="#888" stroke={CONTORNO} strokeWidth={6} />
						</g>
					</g>
				)}
				<Placa x={540} y={260} k={usePop(tNada, 9)} txt={espaco ? 'THE REAL CAUSE' : 'NOTHING HIT'} tam={100} cor="#5aff7a" />
				<Placa x={540} y={460} k={usePop(tSol, 10)} txt="SUNLIGHT ON CLOUDS" tam={78} rot={4} />
			</Camera>
			<Sfx src="ding" em={tNada} vol={0.45} />
			<Sfx src="whoosh" em={tSat - 4} vol={0.35} />
			<Sfx src="pop" em={tSol} vol={0.35} />
		</>
	);
};

// 7 — nenhuma medalha; o mundo só soube 15 anos depois (1983 → 1998)
const C7: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tMed = m('medal'), tAnos = m('fifteen'), tDep = m('later');
	const kM = usePop(tMed - 6, 10);
	const ano = Math.round(interpolate(f, [tAnos, tDep + 6], [1983, 1998], {...clamp, easing: Easing.out(Easing.quad)}));
	const fase2 = f >= tAnos - 4;
	return (
		<>
			<Camera de={[540, 1000, 1.08]} para={[540, 1000, 1.0]} dur={dur} soco={tDep}>
				<Fundo cor="#e9e2d0" />
				{!fase2 ? (
					<g transform={`translate(540, 900) scale(${kM})`}>
						<Medalha s={1.6} />
						{f >= tMed && <g transform="translate(0, -40)"><Xis s={1.6} /></g>}
					</g>
				) : (
					<g transform="translate(540, 860)">
						<rect x={-300} y={-260} width={600} height={500} rx={30} fill="#fff" stroke={CONTORNO} strokeWidth={12} />
						<rect x={-300} y={-260} width={600} height={130} rx={30} fill="#e8262f" stroke={CONTORNO} strokeWidth={12} />
						<text x={0} y={100} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={190} fill="#1d1d1d">{ano}</text>
					</g>
				)}
				<Personagem x={540} y={2200} escala={1.1} {...PETROV} expressao="neutro" />
				<Placa x={540} y={260} k={usePop(tMed, 9)} txt="NO MEDAL" tam={120} cor="#fff" />
				<Placa x={540} y={460} k={usePop(tDep, 9)} txt="15 YEARS LATER" tam={90} rot={4} />
			</Camera>
			<Sfx src="uhoh" em={tMed} vol={0.35} />
			<Sfx src="whoosh" em={tAnos - 4} vol={0.3} />
			<Sfx src="ding" em={tDep + 6} vol={0.45} />
		</>
	);
};

// 8 — CTA de uma palavra: comente HERO
const C8: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tCom = m('comment'), tHero = m('hero');
	const kB = usePop(tCom - 4, 10), kZ = usePop(tHero, 7);
	return (
		<>
			<Camera de={[540, 1000, 1.1]} para={[540, 1000, 1.0]} dur={dur} soco={tHero}>
				<Bunker>
					<Tela txt="ALL CLEAR" corTxt="#5aff7a" verde />
				</Bunker>
				<Personagem x={540} y={2150} escala={1.15} {...PETROV} expressao="feliz" />
				<g transform={`translate(540, 800) scale(${kB * 0.88})`}>
					<path d="M-420 -220 H420 Q460 -220 460 -180 V160 Q460 200 420 200 H-160 L-260 300 L-240 200 H-420 Q-460 200 -460 160 V-180 Q-460 -220 -420 -220Z" fill="#fff" stroke={CONTORNO} strokeWidth={12} />
					<text x={0} y={-100} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={70} fill="#5a6070">COMMENT</text>
					<g transform={`scale(${kZ * (1 + 0.06 * Math.sin(f / 4))})`}>
						<text x={0} y={100} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={210} fill="#ffd23f" stroke={CONTORNO} strokeWidth={16} paintOrder="stroke">HERO</text>
					</g>
				</g>
				<Placa x={540} y={1150} k={usePop(tCom, 10)} txt="JUST ONE WORD" tam={84} cor="#fff" />
			</Camera>
			<Sfx src="pop" em={tCom - 4} vol={0.4} />
			<Sfx src="boom" em={tHero} vol={0.45} />
		</>
	);
};

const ep: DefEpisodio = {
	id: 'StanislavPetrov',
	pastaVoz: 'voz-stanislav-petrov',
	cenas: montarCenas(FALAS, voz as unknown as VozJson),
	componentes: [C0, C1, C2, C3, C4, C5, C6, C7, C8],
	destaques: new Set(['1983', 'nuclear', 'missiles', 'ignore', 'stanislav', 'petrov', 'bunker', 'midnight', 'one', 'two', 'three', 'five', 'report', 'fired', 'minutes', 'wrong', 'false', 'terrified', 'nothing', 'sunlight', 'clouds', 'medal', 'fifteen', 'comment', 'hero']),
	volumeTrilha: 0.1,
};
export default ep;
