// Episódio 3D (EN): o segredo sangrento do poste de barbearia.
// Cenas 3D renderizadas no Blender (blender/scripts/barber_scene.py) com modelos/texturas/HDRI do Poly Haven (CC0);
// clipes em public/barber3d/<SHOT>.mp4 (15 fps, 540x960). O Remotion põe por cima legenda, placas e CTA.
// Fontes: Smithsonian, Britannica, History.com, Worshipful Company of Barbers (Londres).
// Barbeiros-cirurgiões medievais faziam sangria, extraíam dentes e cirurgias; pacientes apertavam um bastão; a origem
// das listras (ataduras secando ao vento) é tradição popular — tratada como "the story goes"; em 1745 a Company of
// Barbers and Surgeons de Londres se separou.
// Dicas aplicadas: estilo próprio (3D realista + placas do canal); 1º quadro = capa; CTA de 1 palavra no fim.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {CONTORNO} from '../../Personagem';
import {Camera, Sfx, usePop} from '../../Video';
import {DefEpisodio, PropsCena} from '../../Episodio';
import {VozJson, montarCenas} from '../../roteiro';
import {Placa} from '../../Placa';
import voz from './voz.json';

export const FALAS = [
	'That spinning pole outside barbershops has a bloody secret.',
	"Hundreds of years ago, barbers didn't just cut hair. They also pulled teeth and did surgery.",
	'Their most popular treatment was bloodletting: draining blood to supposedly cure illnesses.',
	'Patients squeezed a wooden pole, so their veins would pop out.',
	'And the story goes that the bloody bandages were hung outside to dry, twisting around the pole in the wind.',
	"Red for blood. White for bandages. That's the barber pole.",
	'In 1745, barbers and surgeons in England officially split up. But the barbers kept the pole.',
	'So next time you get a haircut, remember: it used to come with surgery.',
	"If you'd run out of that chair, comment one word: OUCH.",
];

// duração de cada clipe 3D em segundos (quadros / 15 fps)
const CLIPE: Record<string, number> = {A: 92 / 15, B: 96 / 15, C: 58 / 15, D: 96 / 15, E: 90 / 15, F: 114 / 15, G: 60 / 15};

// vídeo 3D de fundo; desacelera um pouco se a fala for mais longa que o clipe
const Fundo3D: React.FC<{shot: string; dur: number; inicio?: number}> = ({shot, dur, inicio = 0}) => {
	const disp = CLIPE[shot] - inicio;
	const rate = Math.min(1, disp / ((dur + 20) / 30));
	return (
		<AbsoluteFill>
			<OffthreadVideo src={staticFile(`barber3d/${shot}.mp4`)} startFrom={Math.round(inicio * 30)} playbackRate={rate} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
			<AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)'}} />
		</AbsoluteFill>
	);
};

const Sobre: React.FC<{children: React.ReactNode; dur: number; soco?: number}> = ({children, dur, soco}) => (
	<Camera de={[540, 960, 1]} dur={dur} soco={soco}>{children}</Camera>
);

// 0 — CAPA no frame 0 + gancho
const C0: React.FC<PropsCena> = ({dur, m}) => {
	const tSeg = m('secret');
	return (
		<>
			<Fundo3D shot="E" dur={dur} />
			<Sobre dur={dur} soco={tSeg}>
				<Placa x={540} y={260} k={1} txt="BARBER POLES HIDE A" tam={76} rot={-4} />
				<g transform="translate(540, 470) rotate(4)">
					<rect x={-420} y={-105} width={840} height={200} rx={30} fill="#b5121b" stroke="#000" strokeWidth={12} />
					<text x={0} y={55} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={140} fill="#fff" stroke="#000" strokeWidth={14} paintOrder="stroke">BLOODY SECRET</text>
				</g>
			</Sobre>
			<Sfx src="boom" em={0} vol={0.45} />
			<Sfx src="uhoh" em={tSeg} vol={0.4} />
		</>
	);
};

// 1 — barbeiros também arrancavam dentes e faziam cirurgia
const C1: React.FC<PropsCena> = ({dur, m}) => {
	const tCab = m('hair'), tDent = m('teeth'), tCir = m('surgery');
	return (
		<>
			<Fundo3D shot="A" dur={dur} />
			<Sobre dur={dur} soco={tCir}>
				<Placa x={540} y={260} k={usePop(tCab, 10)} txt="NOT JUST HAIR..." tam={90} cor="#fff" />
				<Placa x={540} y={440} k={usePop(tDent, 10)} txt="PULLED TEETH" tam={84} rot={4} />
				<Placa x={540} y={620} k={usePop(tCir, 9)} txt="AND SURGERY!" tam={96} cor="#b5121b" corTxt="#fff" rot={-4} />
			</Sobre>
			<Sfx src="pop" em={tCab} vol={0.35} />
			<Sfx src="pop" em={tDent} vol={0.35} />
			<Sfx src="boom" em={tCir} vol={0.45} />
		</>
	);
};

// 2 — sangria
const C2: React.FC<PropsCena> = ({dur, m}) => {
	const tSang = m('bloodletting'), tSup = m('supposedly');
	return (
		<>
			<Fundo3D shot="B" dur={dur} />
			<Sobre dur={dur} soco={tSang}>
				<Placa x={540} y={280} k={usePop(tSang, 9)} txt="BLOODLETTING" tam={110} cor="#b5121b" corTxt="#fff" />
				<Placa x={540} y={1650} k={usePop(tSup, 10)} txt="(SPOILER: IT DIDN'T WORK)" tam={64} cor="#fff" />
			</Sobre>
			<Sfx src="uhoh" em={tSang} vol={0.45} />
			<Sfx src="pop" em={tSup} vol={0.35} />
		</>
	);
};

// 3 — apertavam um bastão para as veias saltarem
const C3: React.FC<PropsCena> = ({dur, m}) => {
	const tAperta = m('squeezed'), tVeias = m('veins');
	return (
		<>
			<Fundo3D shot="C" dur={dur} />
			<Sobre dur={dur} soco={tAperta}>
				<Placa x={540} y={280} k={usePop(tAperta, 9)} txt="SQUEEZE!" tam={130} />
				<Placa x={540} y={1650} k={usePop(tVeias, 10)} txt="SO VEINS POP OUT" tam={84} cor="#fff" />
			</Sobre>
			<Sfx src="boom" em={tAperta} vol={0.4} />
			<Sfx src="pop" em={tVeias} vol={0.35} />
		</>
	);
};

// 4 — ataduras penduradas para secar, enroladas no poste pelo vento
const C4: React.FC<PropsCena> = ({dur, m}) => {
	const tHist = m('story'), tAtad = m('bandages'), tVento = m('wind');
	return (
		<>
			<Fundo3D shot="D" dur={dur} />
			<Sobre dur={dur} soco={tVento}>
				<Placa x={540} y={260} k={usePop(tHist, 10)} txt="THE STORY GOES..." tam={90} cor="#fff" />
				<Placa x={540} y={440} k={usePop(tAtad, 10)} txt="BLOODY BANDAGES" tam={84} cor="#b5121b" corTxt="#fff" rot={4} />
				<Placa x={540} y={1650} k={usePop(tVento, 9)} txt="TWISTING IN THE WIND" tam={76} />
			</Sobre>
			<Sfx src="pop" em={tHist} vol={0.35} />
			<Sfx src="uhoh" em={tAtad} vol={0.35} />
			<Sfx src="whoosh" em={tVento} vol={0.45} />
		</>
	);
};

// 5 — vermelho = sangue, branco = ataduras
const C5: React.FC<PropsCena> = ({dur, m}) => {
	const tVerm = m('red'), tBranco = m('white'), tPoste = m('pole');
	return (
		<>
			<Fundo3D shot="E" dur={dur} inicio={1} />
			<Sobre dur={dur} soco={tPoste}>
				<Placa x={300} y={300} k={usePop(tVerm, 9)} txt="RED = BLOOD" tam={80} cor="#b5121b" corTxt="#fff" rot={-6} />
				<Placa x={780} y={480} k={usePop(tBranco, 9)} txt="WHITE = BANDAGES" tam={64} cor="#fff" rot={5} />
				<Placa x={540} y={1650} k={usePop(tPoste, 9)} txt="THE BARBER POLE" tam={100} />
			</Sobre>
			<Sfx src="pop" em={tVerm} vol={0.4} />
			<Sfx src="pop" em={tBranco} vol={0.4} />
			<Sfx src="boom" em={tPoste} vol={0.45} />
		</>
	);
};

// 6 — 1745: barbeiros e cirurgiões se separam; os barbeiros ficam com o poste
const C6: React.FC<PropsCena> = ({dur, m}) => {
	const tAno = m('1745'), tSep = m('split'), tFicou = m('kept');
	return (
		<>
			<Fundo3D shot="F" dur={dur} />
			<Sobre dur={dur} soco={tFicou}>
				<Placa x={540} y={260} k={usePop(tAno, 10)} txt="1745" tam={140} />
				<Placa x={540} y={450} k={usePop(tSep, 10)} txt="BARBERS & SURGEONS SPLIT" tam={60} cor="#fff" rot={4} />
				<Placa x={540} y={1650} k={usePop(tFicou, 9)} txt="BARBERS KEPT THE POLE" tam={76} />
			</Sobre>
			<Sfx src="pop" em={tAno} vol={0.4} />
			<Sfx src="whoosh" em={tSep} vol={0.35} />
			<Sfx src="ding" em={tFicou} vol={0.4} />
		</>
	);
};

// 7 — corte de cabelo... com cirurgia
const C7: React.FC<PropsCena> = ({dur, m}) => {
	const tCorte = m('haircut'), tCir = m('surgery');
	return (
		<>
			<Fundo3D shot="G" dur={dur} />
			<Sobre dur={dur} soco={tCir}>
				<Placa x={540} y={280} k={usePop(tCorte, 10)} txt="HAIRCUT..." tam={110} cor="#fff" />
				<Placa x={540} y={460} k={usePop(tCir, 9)} txt="+ SURGERY?!" tam={110} cor="#b5121b" corTxt="#fff" rot={4} />
			</Sobre>
			<Sfx src="pop" em={tCorte} vol={0.35} />
			<Sfx src="boom" em={tCir} vol={0.45} />
		</>
	);
};

// 8 — CTA de uma palavra: comente OUCH
const C8: React.FC<PropsCena> = ({dur, m}) => {
	const f = useCurrentFrame();
	const tCom = m('comment'), tOuch = m('ouch');
	const kB = usePop(tCom - 4, 10), kZ = usePop(tOuch, 7);
	return (
		<>
			<Fundo3D shot="E" dur={dur + 18} inicio={0.5} />
			<Sobre dur={dur} soco={tOuch}>
				<g transform={`translate(540, 820) scale(${kB * 0.88})`}>
					<path d="M-420 -220 H420 Q460 -220 460 -180 V160 Q460 200 420 200 H-160 L-260 300 L-240 200 H-420 Q-460 200 -460 160 V-180 Q-460 -220 -420 -220Z" fill="#fff" stroke={CONTORNO} strokeWidth={12} />
					<text x={0} y={-100} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={70} fill="#5a6070">COMMENT</text>
					<g transform={`scale(${kZ * (1 + 0.06 * Math.sin(f / 4))})`}>
						<text x={0} y={100} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={200} fill="#b5121b" stroke={CONTORNO} strokeWidth={14} paintOrder="stroke">OUCH</text>
					</g>
				</g>
				<Placa x={540} y={1650} k={usePop(tCom, 10)} txt="JUST ONE WORD" tam={84} cor="#fff" />
			</Sobre>
			<Sfx src="pop" em={tCom - 4} vol={0.4} />
			<Sfx src="boom" em={tOuch} vol={0.5} />
		</>
	);
};

const ep: DefEpisodio = {
	id: 'BarberPole3D',
	pastaVoz: 'voz-barber-pole',
	cenas: montarCenas(FALAS, voz as unknown as VozJson),
	componentes: [C0, C1, C2, C3, C4, C5, C6, C7, C8],
	destaques: new Set(['bloody', 'secret', 'hair', 'teeth', 'surgery', 'bloodletting', 'supposedly', 'squeezed', 'veins', 'story', 'bandages', 'wind', 'red', 'blood', 'white', 'pole', '1745', 'split', 'kept', 'haircut', 'comment', 'ouch']),
	volumeTrilha: 0.1,
};
export default ep;
