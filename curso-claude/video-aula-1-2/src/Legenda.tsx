import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, FONTE, FPS} from './tema';
import {INICIO_FALA, Palavra} from './tempo';

/** Agrupa as palavras em blocos curtos (quebra em pontuação ou a cada ~7 palavras). */
const blocos = (ps: Palavra[]) => {
	const out: Palavra[][] = [];
	let atual: Palavra[] = [];
	ps.forEach((p, k) => {
		atual.push(p);
		const prox = ps[k + 1];
		const pausa = prox && prox.ini - p.fim > 0.25;
		if (atual.length >= 7 || pausa || !prox) {
			out.push(atual);
			atual = [];
		}
	});
	return out;
};

export const Legenda: React.FC<{palavras: Palavra[]; texto: string}> = ({palavras, texto}) => {
	const f = useCurrentFrame();
	const s = (f - INICIO_FALA) / FPS;
	// recupera a pontuação do texto original para cada palavra
	const comPont: Palavra[] = [];
	let resto = texto;
	for (const p of palavras) {
		const idx = resto.indexOf(p.t);
		if (idx < 0) {
			comPont.push(p);
			continue;
		}
		const depois = resto.slice(idx + p.t.length);
		const pont = depois.match(/^[.,:;!?]+/)?.[0] ?? '';
		comPont.push({...p, t: p.t + pont});
		resto = depois.slice(pont.length);
	}
	const bs = blocos(comPont);
	const b = bs.find((x, k) => s >= x[0].ini - 0.05 && (k === bs.length - 1 || s < bs[k + 1][0].ini - 0.05));
	if (!b) return null;
	const o = interpolate(s, [b[0].ini - 0.05, b[0].ini + 0.08], [0.4, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<div style={{position: 'absolute', left: 0, right: 0, bottom: 54, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
			<div style={{maxWidth: 1500, padding: '14px 30px', borderRadius: 18, background: 'rgba(7,11,24,0.78)', border: `1px solid ${C.borda}`, fontFamily: FONTE, fontSize: 40, fontWeight: 700, color: C.texto, textAlign: 'center', opacity: o, lineHeight: 1.3}}>
				{b.map((p, k) => (
					<span key={k} style={{color: s >= p.ini && s < p.fim + 0.15 ? C.verde : C.texto}}>
						{p.t}
						{k < b.length - 1 ? ' ' : ''}
					</span>
				))}
			</div>
		</div>
	);
};
