import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {TRECHOS, INICIO_FALA, TOTAL} from './tempo';
import {CENAS, ALERTA} from './cenas';
import {Fundo, Transicao} from './componentes';
import {Legenda} from './Legenda';
import {C, FONTE} from './tema';

const Progresso: React.FC = () => {
	const f = useCurrentFrame();
	return <div style={{position: 'absolute', left: 0, top: 0, height: 6, width: `${(f / TOTAL) * 100}%`, background: `linear-gradient(90deg, ${C.verde}, ${C.violeta})`}} />;
};

const Marca: React.FC = () => (
	<div style={{position: 'absolute', top: 34, left: 44, fontFamily: FONTE, fontWeight: 800, fontSize: 24, color: C.suave, letterSpacing: 2, opacity: 0.8}}>
		CLAUDE DO ZERO <span style={{color: C.verde}}>· AULA 1</span>
	</div>
);

export const Aula: React.FC = () => {
	const f = useCurrentFrame();
	let inicio = 0;
	const seqs = TRECHOS.map((t) => {
		const s = inicio;
		inicio += t.frames;
		return {...t, s};
	});
	const atual = seqs.find((t) => f >= t.s && f < t.s + t.frames);
	const trilha = interpolate(f, [0, 30, TOTAL - 60, TOTAL], [0, 0.11, 0.11, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{background: C.fundo}}>
			<Fundo tom={atual && ALERTA.has(atual.cena) ? 'alerta' : 'normal'} />
			<Audio src={staticFile('trilha.mp3')} volume={trilha} />
			{seqs.map((t) => {
				const Cena = CENAS[t.cena];
				return (
					<Sequence key={t.i} from={t.s} durationInFrames={t.frames}>
						<Transicao duracao={t.frames}>
							<Cena i={t.i} dur={t.frames} />
						</Transicao>
						<Sequence from={INICIO_FALA}>
							<Audio src={staticFile(t.arquivo)} />
						</Sequence>
						<Legenda palavras={t.palavras} texto={t.texto} />
					</Sequence>
				);
			})}
			{atual && atual.cena !== 'titulo' && <Marca />}
			<Progresso />
		</AbsoluteFill>
	);
};
