import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {C, FONTE} from './tema';
import {clamp, useMola} from './componentes';

/*
 * Janela de chat ILUSTRATIVA, com visual próprio do curso.
 * Tem o mesmo layout funcional que a aula ensina (caixa de mensagem, anexar,
 * lista de conversas, nova conversa), mas não copia cores, logo nem estilo do Claude.
 */

export type ChatProps = {
	pedido: string;
	resposta: string;
	tDigita: number; // frame em que começa a digitar
	velDigita?: number; // caracteres por frame
	velResposta?: number; // caracteres por frame
	pensar?: number; // frames de "pensando…"
	conversas?: string[];
	zoom?: (f: number) => {s: number; x: number; y: number};
	destaque?: {alvo: 'caixa' | 'anexo' | 'lateral' | 'nova' | 'modelo'; inicio: number}[];
};

export const tempos = (p: ChatProps) => {
	const vd = p.velDigita ?? 3;
	const envio = p.tDigita + Math.ceil(p.pedido.length / vd) + 8;
	const resp = envio + (p.pensar ?? 18);
	const fimResp = resp + Math.ceil(p.resposta.length / (p.velResposta ?? 6));
	return {envio, resp, fimResp};
};

const Avatar: React.FC<{tam?: number}> = ({tam = 44}) => (
	<div style={{width: tam, height: tam, borderRadius: tam * 0.32, background: `linear-gradient(135deg, ${C.verde}, ${C.violeta})`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: tam * 0.14, flexShrink: 0}}>
		<div style={{width: tam * 0.13, height: tam * 0.26, borderRadius: 9, background: C.fundo}} />
		<div style={{width: tam * 0.13, height: tam * 0.26, borderRadius: 9, background: C.fundo}} />
	</div>
);

/** Renderiza um trecho da resposta com um pouco de "markdown": ## título, 1. lista, - item, **negrito**. */
const Linhas: React.FC<{texto: string; cursor: boolean}> = ({texto, cursor}) => {
	const linhas = texto.split('\n');
	return (
		<div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
			{linhas.map((l, i) => {
				const ultima = i === linhas.length - 1;
				let estilo: React.CSSProperties = {fontSize: 27, lineHeight: 1.5, color: C.texto, fontWeight: 400};
				let conteudo = l;
				let marcador: React.ReactNode = null;
				if (l.startsWith('## ')) {
					conteudo = l.slice(3);
					estilo = {...estilo, fontWeight: 800, fontSize: 28, color: C.verde, marginTop: i ? 8 : 0};
				} else if (/^\d+\. /.test(l)) {
					const n = l.match(/^(\d+)\. /)![1];
					conteudo = l.replace(/^\d+\. /, '');
					marcador = <span style={{color: C.violeta, fontWeight: 800, minWidth: 34}}>{n}.</span>;
				} else if (l.startsWith('- ')) {
					conteudo = l.slice(2);
					marcador = <span style={{color: C.verde, minWidth: 28}}>●</span>;
				}
				if (l === '') return <div key={i} style={{height: 6}} />;
				const partes = conteudo.split(/(\*\*[^*]*\*\*?)/g);
				return (
					<div key={i} style={{display: 'flex', gap: 6, ...estilo}}>
						{marcador}
						<span>
							{partes.map((p, j) =>
								p.startsWith('**') ? (
									<b key={j} style={{fontWeight: 800}}>{p.replace(/\*/g, '')}</b>
								) : (
									<span key={j}>{p}</span>
								),
							)}
							{ultima && cursor && <span style={{display: 'inline-block', width: 12, height: 28, background: C.verde, marginLeft: 4, verticalAlign: 'middle', borderRadius: 3}} />}
						</span>
					</div>
				);
			})}
		</div>
	);
};

const Brilho: React.FC<{ativo: number; raio?: number}> = ({ativo, raio = 24}) =>
	ativo > 0 ? <div style={{position: 'absolute', inset: -10, borderRadius: raio + 10, border: `4px solid ${C.ambar}`, boxShadow: `0 0 50px ${C.ambar}AA`, opacity: ativo, pointerEvents: 'none'}} /> : null;

export const Chat: React.FC<ChatProps> = (p) => {
	const f = useCurrentFrame();
	const {envio, resp, fimResp} = tempos(p);
	const vd = p.velDigita ?? 3;
	const entrada = useMola(0, {damping: 16});
	const z = p.zoom ? p.zoom(f) : {s: 1, x: 0, y: 0};

	const digitado = f < envio ? p.pedido.slice(0, Math.max(0, Math.floor((f - p.tDigita) * vd))) : '';
	const enviado = f >= envio;
	const nChars = Math.max(0, Math.floor((f - resp) * (p.velResposta ?? 6)));
	const respTexto = p.resposta.slice(0, nChars);
	const pensando = enviado && f < resp;
	const bolhaUser = useMola(envio, {damping: 15});
	const realce = (alvo: string) => {
		const d = p.destaque?.find((x) => x.alvo === alvo);
		if (!d) return 0;
		return interpolate(f - d.inicio, [0, 6, 50, 60], [0, 1, 1, 0], clamp);
	};
	const conversas = p.conversas ?? ['Plano de estudos de inglês', 'Ideias de presente', 'Resumo do contrato', 'Cardápio da semana', 'E-mail para cliente'];

	return (
		<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translate(${z.x}px, ${z.y}px) scale(${z.s})`}}>
			<div style={{width: 1640, height: 900, borderRadius: 30, background: C.painel, border: `2px solid ${C.borda}`, boxShadow: '0 40px 120px #000C', display: 'flex', overflow: 'hidden', fontFamily: FONTE, transform: `translateY(${(1 - entrada) * 120}px) scale(${0.92 + 0.08 * entrada})`, opacity: entrada}}>
				{/* lateral */}
				<div style={{width: 340, background: C.fundo2, borderRight: `2px solid ${C.borda}`, padding: '28px 22px', display: 'flex', flexDirection: 'column', gap: 12, position: 'relative'}}>
					<div style={{display: 'flex', gap: 10, marginBottom: 18}}>
						{['#FB7185', '#FBBF24', '#4ADE80'].map((c) => (
							<div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />
						))}
					</div>
					<div style={{position: 'relative'}}>
						<div style={{padding: '16px 20px', borderRadius: 16, background: `${C.verde}1E`, border: `2px solid ${C.verde}66`, color: C.texto, fontWeight: 700, fontSize: 24, display: 'flex', gap: 12, alignItems: 'center'}}>
							<span style={{fontSize: 30, color: C.verde, lineHeight: 1}}>＋</span> Nova conversa
						</div>
						<Brilho ativo={realce('nova')} raio={16} />
					</div>
					<div style={{color: C.suave, fontSize: 19, fontWeight: 700, letterSpacing: 2, margin: '18px 8px 4px'}}>RECENTES</div>
					<div style={{position: 'relative', display: 'flex', flexDirection: 'column', gap: 6}}>
						{conversas.map((c, i) => (
							<div key={c} style={{padding: '12px 14px', borderRadius: 12, color: i === 0 && enviado ? C.texto : C.suave, background: i === 0 && enviado ? C.painel2 : 'transparent', fontSize: 22, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
								{c}
							</div>
						))}
						<Brilho ativo={realce('lateral')} raio={12} />
					</div>
					<div style={{marginTop: 'auto', color: C.suave, fontSize: 17, opacity: 0.7, padding: '0 8px'}}>interface ilustrativa</div>
				</div>
				{/* área principal */}
				<div style={{flex: 1, display: 'flex', flexDirection: 'column', padding: '34px 70px 34px'}}>
					<div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 26, overflow: 'hidden'}}>
						{!enviado && (
							<div style={{margin: 'auto', textAlign: 'center', color: C.suave, fontSize: 40, fontWeight: 700, opacity: interpolate(f, [0, 15], [0, 1], clamp)}}>
								<div style={{display: 'flex', justifyContent: 'center', marginBottom: 22}}>
									<Avatar tam={78} />
								</div>
								Como posso ajudar hoje?
							</div>
						)}
						{enviado && (
							<div style={{alignSelf: 'flex-end', maxWidth: '78%', padding: '20px 28px', borderRadius: '26px 26px 8px 26px', background: `linear-gradient(135deg, ${C.violeta}, #6D45D6)`, color: 'white', fontSize: 26, lineHeight: 1.45, transform: `translateY(${(1 - bolhaUser) * 40}px) scale(${0.9 + 0.1 * bolhaUser})`, transformOrigin: 'bottom right', opacity: bolhaUser, whiteSpace: 'pre-wrap'}}>
								{p.pedido}
							</div>
						)}
						{enviado && (
							<div style={{display: 'flex', gap: 22, alignItems: 'flex-start', maxWidth: '92%'}}>
								<Avatar />
								<div style={{flex: 1, paddingTop: 4}}>
									{pensando ? (
										<div style={{display: 'flex', gap: 10, paddingTop: 14}}>
											{[0, 1, 2].map((d) => (
												<div key={d} style={{width: 14, height: 14, borderRadius: 7, background: C.verde, opacity: 0.35 + 0.65 * Math.abs(Math.sin((f + d * 5) / 6))}} />
											))}
										</div>
									) : (
										<Linhas texto={respTexto} cursor={f < fimResp} />
									)}
								</div>
							</div>
						)}
					</div>
					{/* caixa de mensagem */}
					<div style={{position: 'relative', marginTop: 28}}>
						<div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 18px 18px 22px', borderRadius: 24, background: C.painel2, border: `2px solid ${digitado ? C.verde + '99' : C.borda}`}}>
							<div style={{position: 'relative'}}>
								<div style={{width: 54, height: 54, borderRadius: 16, border: `2px solid ${C.borda}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.suave, fontSize: 30}}>📎</div>
								<Brilho ativo={realce('anexo')} raio={16} />
							</div>
							<div style={{flex: 1, fontSize: 26, color: digitado ? C.texto : C.suave, whiteSpace: p.pedido.includes('\n') ? 'pre-wrap' : 'nowrap', overflow: 'hidden', display: 'flex', justifyContent: !p.pedido.includes('\n') && digitado.length > 60 ? 'flex-end' : 'flex-start', lineHeight: 1.4}}>
								<span>
									{digitado || 'Escreva sua mensagem…'}
									{f >= p.tDigita && !enviado && <span style={{display: 'inline-block', width: 3, height: 30, background: C.verde, marginLeft: 3, verticalAlign: 'middle', opacity: Math.floor(f / 8) % 2 ? 1 : 0.2}} />}
								</span>
							</div>
							<div style={{position: 'relative'}}>
								<div style={{padding: '12px 18px', borderRadius: 14, border: `2px solid ${C.borda}`, color: C.suave, fontSize: 21, fontWeight: 600, whiteSpace: 'nowrap'}}>Padrão ▾</div>
								<Brilho ativo={realce('modelo')} raio={14} />
							</div>
							<div style={{width: 58, height: 58, borderRadius: 18, background: digitado ? C.verde : C.borda, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.fundo, fontSize: 32, fontWeight: 900, transform: `scale(${f >= envio - 4 && f < envio + 4 ? 0.85 : 1})`}}>↑</div>
						</div>
						<Brilho ativo={realce('caixa')} />
					</div>
				</div>
			</div>
		</div>
	);
};

/** Zoom de câmera suave entre pontos-chave [frame, escala, x, y]. */
export const camera = (chaves: [number, number, number, number][]) => (f: number) => {
	const fr = chaves.map((k) => k[0]);
	const e = {...clamp, easing: Easing.inOut(Easing.cubic)};
	if (chaves.length === 1) return {s: chaves[0][1], x: chaves[0][2], y: chaves[0][3]};
	return {
		s: interpolate(f, fr, chaves.map((k) => k[1]), e),
		x: interpolate(f, fr, chaves.map((k) => k[2]), e),
		y: interpolate(f, fr, chaves.map((k) => k[3]), e),
	};
};
