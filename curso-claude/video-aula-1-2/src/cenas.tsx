import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {C, FONTE, MONO} from './tema';
import {quando as q, INICIO_FALA, TRECHOS} from './tempo';
import {Carimbo, Cartao, Centro, Check, clamp, Cronometro, Pilula, Riscado, Rotulo, TextoCinetico, useMola} from './componentes';
import {Chat, camera, tempos} from './Chat';

type Cena = React.FC<{i: number; dur: number}>;
const Y = 0; // deslocamento vertical padrão

// ---------- 0 · Gancho: lista bagunçada → plano organizado ----------
const GANCHO = {
	pedido: 'Transforme essa bagunça numa lista organizada por prioridade: ligar dentista, relatório até sexta!!, comprar ração, responder Marcos, academia?, pagar luz (vence amanhã), ideia pro niver da Bia',
	resposta:
		'## Prioridade alta\n1. **Pagar a conta de luz** · vence amanhã\n2. **Terminar o relatório** · prazo sexta\n## Prioridade média\n3. Responder o Marcos\n4. Ligar para o dentista\n## Quando der\n5. Comprar ração\n6. Academia\n7. Ideia de presente para a Bia',
	tDigita: 4,
	velDigita: 6,
	velResposta: 5,
	pensar: 14,
};
const Gancho: Cena = ({i}) => {
	const t = tempos(GANCHO);
	const fimJeito = q(i, 'jeito');
	return (
		<AbsoluteFill>
			<Chat {...GANCHO} zoom={camera([[0, 1, 0, 0], [t.resp, 1, 0, 0], [t.resp + 40, 1.08, 50, 115], [fimJeito - 10, 1.08, 50, 115], [fimJeito + 10, 0.9, 0, 0]])} />
			<div style={{position: 'absolute', bottom: 150, right: 90}}>
				<Cronometro inicio={4} fim={t.fimResp} ate={10} />
			</div>
			<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', background: `rgba(7,11,24,${interpolate(useCurrentFrame() - fimJeito, [-14, 0], [0, 0.82], clamp)})`}}>
				<TextoCinetico texto="Só pedindo do jeito certo." inicio={q(i, 'so', 0)} tamanho={110} destaque={['jeito', 'certo']} />
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

// ---------- 1 · Título do curso ----------
const Titulo: Cena = ({i}) => {
	const f = useCurrentFrame();
	const letras = 'CLAUDE DO ZERO'.split('');
	const verbos: [string, string, string][] = [
		['escrever', '✍️', C.verde],
		['resumir', '📄', C.violeta],
		['estudar', '🎓', C.ambar],
		['organizar', '🗂️', C.vermelho],
	];
	return (
		<Centro gap={36}>
			<Rotulo inicio={0}>Aula 1 · Módulo 1</Rotulo>
			<div style={{display: 'flex', fontFamily: FONTE, fontWeight: 900, fontSize: 170, letterSpacing: -6, color: C.texto}}>
				{letras.map((l, k) => {
					const t = f - 4 - k * 2;
					const o = interpolate(t, [0, 6], [0, 1], clamp);
					const y = interpolate(t, [0, 14], [-120, 0], {...clamp, easing: Easing.out(Easing.back(2))});
					const cor = k >= 7 ? C.verde : C.texto;
					return (
						<span key={k} style={{opacity: o, transform: `translateY(${y}px)`, color: cor, width: l === ' ' ? 50 : undefined}}>
							{l}
						</span>
					);
				})}
			</div>
			<div style={{display: 'flex', gap: 28}}>
				{verbos.map(([v, ic, cor]) => (
					<Pilula key={v} inicio={q(i, v)} cor={cor} tamanho={38}>
						<span>{ic}</span> {v}
					</Pilula>
				))}
			</div>
			<div style={{marginTop: 20}}>
				<Pilula inicio={q(i, 'nunca')} cor={C.suave} tamanho={30}>
					Zero experiência com IA? <span style={{color: C.verde}}>Perfeito.</span>
				</Pilula>
			</div>
		</Centro>
	);
};

// ---------- 2 · O que é o Claude ----------
const OQue: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tA = q(i, 'assistente');
	const sobe = interpolate(f, [tA - 8, tA + 8], [0, -170], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const enc = interpolate(f, [tA - 8, tA + 8], [1, 0.55], clamp);
	return (
		<Centro gap={50}>
			<div style={{transform: `translateY(${sobe}px) scale(${enc})`}}>
				<TextoCinetico texto="O que é o Claude?" inicio={q(i, 'que')} tamanho={150} destaque={['claude']} />
			</div>
			<div style={{position: 'absolute', top: 430, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
				<Pilula inicio={tA} cor={C.verde} tamanho={60}>
					🤖 Assistente de inteligência artificial
				</Pilula>
				<div style={{display: 'flex', gap: 24, alignItems: 'center'}}>
					<Pilula inicio={q(i, 'anthropic')} cor={C.violeta} tamanho={36}>
						criado pela Anthropic
					</Pilula>
					<Pilula inicio={q(i, 'americana')} cor={C.suave} tamanho={36}>
						🇺🇸 empresa de IA dos EUA
					</Pilula>
				</div>
			</div>
		</Centro>
	);
};

// ---------- 3 · Conversa por mensagem ----------
const Conversa: Cena = ({i}) => {
	const f = useCurrentFrame();
	const t1 = q(i, 'escrevendo');
	const t2 = q(i, 'responde');
	const m1 = useMola(t1);
	const m2 = useMola(t2 + 6);
	const digitando = f >= t2 - 10 && f < t2 + 6;
	return (
		<Centro gap={30}>
			<div style={{width: 1100, display: 'flex', flexDirection: 'column', gap: 30, fontFamily: FONTE}}>
				<div style={{alignSelf: 'flex-end', padding: '28px 38px', borderRadius: '36px 36px 10px 36px', background: `linear-gradient(135deg, ${C.violeta}, #6D45D6)`, color: 'white', fontSize: 44, transform: `scale(${m1})`, transformOrigin: 'right bottom', opacity: m1}}>
					Oi! Pode me ajudar com uma coisa? 🙂
				</div>
				{digitando && (
					<div style={{display: 'flex', gap: 12, padding: '26px 34px', background: C.painel2, borderRadius: 30, width: 150}}>
						{[0, 1, 2].map((d) => (
							<div key={d} style={{width: 18, height: 18, borderRadius: 9, background: C.verde, opacity: 0.3 + 0.7 * Math.abs(Math.sin((f + d * 5) / 6))}} />
						))}
					</div>
				)}
				{f >= t2 + 6 && (
					<div style={{alignSelf: 'flex-start', padding: '28px 38px', borderRadius: '36px 36px 36px 10px', background: C.painel2, border: `2px solid ${C.verde}88`, color: C.texto, fontSize: 44, transform: `scale(${m2})`, transformOrigin: 'left bottom', opacity: m2}}>
						Claro! Me conta o que você precisa.
					</div>
				)}
			</div>
			<div style={{position: 'absolute', bottom: 200}}>
				<Pilula inicio={q(i, 'segundos')} cor={C.ambar} tamanho={40}>
					⚡ resposta em segundos
				</Pilula>
			</div>
		</Centro>
	);
};

// ---------- 4 · Assistente rápido, que leu muito, 24h ----------
const Assistente: Cena = ({i}) => (
	<Centro gap={60}>
		<TextoCinetico texto="Pense num assistente…" inicio={q(i, 'pense')} tamanho={84} destaque={['assistente']} />
		<div style={{display: 'flex', gap: 40}}>
			<Cartao inicio={q(i, 'rapido')} icone="⚡" titulo="Muito rápido" sub="Responde em segundos" cor={C.ambar} />
			<Cartao inicio={q(i, 'leu')} icone="📚" titulo="Leu muita coisa" sub="Sobre quase todos os assuntos" cor={C.violeta} />
			<Cartao inicio={q(i, 'vinte')} icone="🕐" titulo="24 horas por dia" sub="Sem fila, sem horário" cor={C.verde} />
		</div>
	</Centro>
);

// ---------- 5 · O que dá para pedir ----------
const Capacidades: Cena = ({i}) => {
	const itens: [string, string, string, string][] = [
		['e-mail', '✉️', 'Escrever um e-mail', C.verde],
		['explicar', '💡', 'Explicar assuntos difíceis', C.ambar],
		['resumir', '📄', 'Resumir um PDF de 50 páginas', C.violeta],
		['ideias', '✨', 'Dar ideias', C.vermelho],
		['revisar', '✏️', 'Revisar um texto', C.verde],
		['planejamento', '📅', 'Montar um planejamento', C.violeta],
	];
	return (
		<Centro gap={50}>
			<Rotulo inicio={0}>Você pode pedir para ele…</Rotulo>
			<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 470px)', gap: 30}}>
				{itens.map(([w, ic, t, cor]) => (
					<Cartao key={w} inicio={q(i, w)} icone={ic} titulo={t} cor={cor} largura={470} />
				))}
			</div>
		</Centro>
	);
};

// ---------- 6 · Comparação com outras IAs ----------
const Comparacao: Cena = ({i}) => {
	const pontos: [string, string][] = [
		['textos', 'Textos naturais'],
		['documentos', 'Documentos longos'],
		['instrucoes', 'Seguir instruções com cuidado'],
	];
	return (
		<Centro gap={60}>
			<div style={{display: 'flex', alignItems: 'center', gap: 40}}>
				<Pilula inicio={q(i, 'chatgpt')} cor={C.suave} tamanho={52}>
					ChatGPT
				</Pilula>
				<div style={{fontFamily: FONTE, fontSize: 90, color: C.suave, fontWeight: 800, opacity: interpolate(useCurrentFrame() - q(i, 'parecida'), [0, 8], [0, 1], clamp)}}>≈</div>
				<Pilula inicio={q(i, 'parecida')} cor={C.verde} tamanho={52}>
					Claude
				</Pilula>
			</div>
			<div style={{display: 'flex', flexDirection: 'column', gap: 26, marginTop: 10}}>
				<Rotulo inicio={q(i, 'prefere')} cor={C.suave}>
					Muita gente prefere o Claude para
				</Rotulo>
				{pontos.map(([w, t]) => (
					<div key={w} style={{display: 'flex', alignItems: 'center', gap: 22, fontFamily: FONTE, fontSize: 50, fontWeight: 700, color: C.texto, opacity: interpolate(useCurrentFrame() - q(i, w), [0, 8], [0, 1], clamp)}}>
						<Check inicio={q(i, w)} tamanho={58} /> {t}
					</div>
				))}
			</div>
		</Centro>
	);
};

// ---------- 7 · O que importa: pedir bem ----------
const PedirBem: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tP = q(i, 'pedir');
	const sub = interpolate(f - tP, [4, 16], [0, 100], {...clamp, easing: Easing.out(Easing.cubic)});
	return (
		<Centro gap={50}>
			<div style={{fontFamily: FONTE, fontSize: 64, fontWeight: 700, color: C.suave, opacity: interpolate(f, [0, 10], [0, 1], clamp)}}>
				<Riscado inicio={q(i, 'comparacao')}>Qual IA é melhor?</Riscado>
			</div>
			<div style={{position: 'relative'}}>
				<TextoCinetico texto="PEDIR BEM" inicio={tP} tamanho={210} peso={900} cor={C.verde} atraso={4} />
				<div style={{position: 'absolute', left: 0, bottom: -10, height: 16, width: `${sub}%`, background: `linear-gradient(90deg, ${C.verde}, ${C.violeta})`, borderRadius: 10}} />
			</div>
			<Pilula inicio={q(i, 'qualquer')} cor={C.violeta} tamanho={40}>
				funciona em qualquer IA
			</Pilula>
		</Centro>
	);
};

// ---------- 8, 9, 10 · Exemplos no chat ----------
const EX1 = {
	pedido: 'Escreva uma mensagem educada para meu chefe pedindo para sair mais cedo na sexta por causa de uma consulta médica.',
	resposta:
		'Oi, Ricardo, tudo bem?\n\nGostaria de pedir para sair mais cedo nesta sexta-feira, por volta das 15h, porque tenho uma consulta médica marcada.\n\nDeixo as tarefas do dia adiantadas e fico disponível no celular se precisarem de algo.\n\nObrigado pela compreensão!',
	velDigita: 5,
	velResposta: 7,
	pensar: 12,
};
const Ex1: Cena = ({i}) => {
	const props = {...EX1, tDigita: q(i, 'mensagem') - 6};
	return (
		<AbsoluteFill>
			<Chat {...props} conversas={['Mensagem para o chefe', 'Plano de estudos de inglês', 'Ideias de presente', 'Resumo do contrato']} zoom={camera([[0, 0.92, 0, -40]])} />
			<div style={{position: 'absolute', left: 110, top: 560, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}>
				<Pilula inicio={q(i, 'dez')} cor={C.vermelho} tamanho={28}>
					⏳ 10 min → <span style={{color: C.ok}}>10 s</span>
				</Pilula>
				{[['pronta', 'Pronta'], ['educada', 'Educada'], ['tom', 'No tom certo']].map(([w, t]) => (
					<Pilula key={w} inicio={q(i, w)} cor={C.ok} tamanho={30}>
						✓ {t}
					</Pilula>
				))}
			</div>
		</AbsoluteFill>
	);
};

const EX2 = {
	pedido: 'Explique o que é inflação como se eu tivesse 12 anos, com um exemplo de supermercado.',
	resposta:
		'Imagine que no mês passado um pacote de biscoito custava **R$ 5**. Hoje, o mesmo pacote custa **R$ 6**.\n\nO biscoito não mudou. O que mudou foi quanto o seu dinheiro consegue comprar.\n\n**Inflação é isso:** quando os preços sobem de forma geral e, com a mesma nota de R$ 20, você leva menos coisas para casa.',
	tDigita: 2,
	velDigita: 7,
	velResposta: 8,
	pensar: 8,
};
const Ex2: Cena = ({i}) => {
	const f = useCurrentFrame();
	const t = tempos(EX2);
	const tS = q(i, 'supermercado');
	const m = useMola(tS);
	const preco = f - tS > 16 ? 'R$ 6' : 'R$ 5';
	const sacode = f - tS > 16 && f - tS < 26 ? Math.sin(f * 2) * 6 : 0;
	return (
		<AbsoluteFill>
			<Chat {...EX2} conversas={['Inflação explicada', 'Mensagem para o chefe', 'Plano de estudos de inglês']} zoom={camera([[0, 0.92, 0, -40], [t.resp + 20, 1.02, 60, -30]])} />
			<div style={{position: 'absolute', right: 90, top: 90, transform: `scale(${m}) rotate(${-8 + sacode}deg)`, opacity: m}}>
				<div style={{padding: '24px 40px', background: C.ambar, color: C.fundo, borderRadius: 22, fontFamily: FONTE, fontWeight: 900, fontSize: 64, boxShadow: '0 20px 60px #000A'}}>
					🍪 {preco}
				</div>
			</div>
		</AbsoluteFill>
	);
};

const EX3 = {
	pedido: 'Tenho frango, arroz, tomate e cebola. Me dê 3 ideias de jantar em até 30 minutos.',
	resposta: '1. **Arroz de frango com tomate** · tudo numa panela só, 25 min\n2. **Frango acebolado** com arroz soltinho · 20 min\n3. **Frango ao molho de tomate** · 30 min, e ainda sobra para a marmita',
	tDigita: 0,
	velDigita: 9,
	velResposta: 8,
	pensar: 8,
};
const Ex3: Cena = ({i}) => {
	const f = useCurrentFrame();
	const ing = ['🍗', '🍚', '🍅', '🧅'];
	const tG = q(i, 'geladeira');
	return (
		<AbsoluteFill>
			<Chat {...EX3} conversas={['Jantar rápido', 'Inflação explicada', 'Mensagem para o chefe']} zoom={camera([[0, 0.92, 0, -40]])} />
			<div style={{position: 'absolute', left: 0, right: 0, top: 40, display: 'flex', justifyContent: 'center', gap: 30}}>
				{ing.map((e, k) => {
					const t = f - tG + 18 - k * 3;
					const y = interpolate(t, [0, 12], [-140, 0], {...clamp, easing: Easing.out(Easing.bounce)});
					return (
						<div key={e} style={{fontSize: 90, transform: `translateY(${y}px)`, opacity: t > 0 ? 1 : 0}}>
							{e}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

// ---------- 11 · Não precisa de conhecimento técnico ----------
const SemTecnica: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tE = q(i, 'explicar');
	const brilho = interpolate(f - tE, [0, 10, 30], [0, 1, 0.5], clamp);
	return (
		<Centro gap={56}>
			<div style={{display: 'flex', gap: 26}}>
				{['💬 Mensagem para o chefe', '💡 Inflação explicada', '🍳 Jantar rápido'].map((t, k) => (
					<Pilula key={t} inicio={4 + k * 5} cor={C.suave} tamanho={30}>
						{t}
					</Pilula>
				))}
			</div>
			<div style={{fontFamily: FONTE, fontSize: 80, fontWeight: 800, color: C.texto, opacity: interpolate(f - q(i, 'conhecimento'), [0, 8], [0, 1], clamp)}}>
				<Riscado inicio={q(i, 'tecnico') + 8}>Conhecimento técnico</Riscado>
			</div>
			<div style={{padding: '30px 60px', borderRadius: 30, border: `4px solid ${C.verde}`, background: `${C.verde}14`, boxShadow: `0 0 ${90 * brilho}px ${C.verde}66`, opacity: interpolate(f - tE, [0, 8], [0, 1], clamp), transform: `scale(${0.85 + 0.15 * interpolate(f - tE, [0, 12], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`}}>
				<div style={{fontFamily: FONTE, fontSize: 84, fontWeight: 900, color: C.verde}}>Saber explicar o que quer</div>
			</div>
			<Pilula inicio={q(i, 'treinar')} cor={C.violeta} tamanho={36}>
				🎯 É isso que você vai treinar aqui
			</Pilula>
		</Centro>
	);
};

// ---------- 12 · O Claude não é perfeito ----------
const Limites: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tP = q(i, 'perfeito');
	const treme = f - tP > 0 && f - tP < 12 ? Math.sin(f * 3.3) * 10 : 0;
	return (
		<Centro gap={40}>
			<Rotulo inicio={q(i, 'parte')} cor={C.vermelho}>
				⚠️ O que quase ninguém conta
			</Rotulo>
			<div style={{transform: `translateX(${treme}px)`}}>
				<TextoCinetico texto="O Claude não é perfeito." inicio={q(i, 'claude') - 4} tamanho={130} destaque={[]} />
			</div>
			<div style={{height: 10, width: interpolate(f - tP, [0, 14], [0, 900], clamp), background: C.vermelho, borderRadius: 8}} />
		</Centro>
	);
};

const CabecalhoLimite: React.FC<{n: number; titulo: string; inicio?: number}> = ({n, titulo, inicio = 0}) => (
	<div style={{display: 'flex', alignItems: 'center', gap: 30}}>
		<div style={{width: 110, height: 110, borderRadius: 32, background: `${C.vermelho}22`, border: `3px solid ${C.vermelho}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONTE, fontWeight: 900, fontSize: 64, color: C.vermelho, transform: `scale(${useMola(inicio)})`}}>{n}</div>
		<TextoCinetico texto={titulo} inicio={inicio + 2} tamanho={86} style={{justifyContent: 'flex-start'}} />
	</div>
);

// ---------- 13 · Pode errar fatos ----------
const Limite1: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tC = q(i, 'confere');
	return (
		<Centro gap={54}>
			<CabecalhoLimite n={1} titulo="Pode errar, com confiança" inicio={2} />
			<div style={{display: 'flex', gap: 26}}>
				{[['numeros', '🔢 números'], ['datas', '📆 datas'], ['leis', '⚖️ leis'], ['saude', '🩺 saúde']].map(([w, t]) => (
					<Pilula key={w} inicio={q(i, w)} cor={C.ambar} tamanho={42}>
						{t}
					</Pilula>
				))}
			</div>
			<div style={{display: 'flex', alignItems: 'center', gap: 24, fontFamily: FONTE, fontSize: 60, fontWeight: 800, color: C.ok, opacity: interpolate(f - tC, [0, 8], [0, 1], clamp)}}>
				<Check inicio={tC} tamanho={80} /> Confira numa fonte confiável
			</div>
		</Centro>
	);
};

// ---------- 14 · Não substitui um profissional ----------
const Limite2: Cena = ({i}) => (
	<Centro gap={54}>
		<CabecalhoLimite n={2} titulo="Não substitui um profissional" inicio={2} />
		<div style={{display: 'flex', gap: 40}}>
			<Cartao inicio={q(i, 'exame')} icone="🩺" titulo="Entender um exame" sub="antes da consulta" cor={C.verde} largura={460} />
			<Cartao inicio={q(i, 'advogado')} icone="⚖️" titulo="Preparar perguntas" sub="para o seu advogado" cor={C.violeta} largura={460} />
		</div>
		<Carimbo inicio={q(i, 'decisao')} texto="A decisão é sua" cor={C.ambar} />
	</Centro>
);

// ---------- 15 · Não lê pensamento: contexto ----------
const Barra: React.FC<{inicio: number; valor: number; cor: string; rotulo: string}> = ({inicio, valor, cor, rotulo}) => {
	const f = useCurrentFrame();
	const w = interpolate(f - inicio, [0, 24], [0, valor], {...clamp, easing: Easing.out(Easing.cubic)});
	return (
		<div style={{fontFamily: FONTE, width: 620}}>
			<div style={{display: 'flex', justifyContent: 'space-between', color: C.suave, fontSize: 26, fontWeight: 700, marginBottom: 10}}>
				<span>{rotulo}</span>
				<span style={{color: cor, fontFamily: MONO}}>{Math.round(w)}%</span>
			</div>
			<div style={{height: 26, borderRadius: 13, background: C.painel2, overflow: 'hidden'}}>
				<div style={{height: '100%', width: `${w}%`, background: cor, borderRadius: 13, boxShadow: `0 0 30px ${cor}`}} />
			</div>
		</div>
	);
};
const Limite3: Cena = ({i}) => {
	const tV = q(i, 'vago');
	const tC = q(i, 'contexto');
	const coluna = (inicio: number, titulo: string, pedido: string, cor: string, ctx: number, qual: number) => (
		<div style={{width: 700, padding: 40, borderRadius: 34, background: C.painel, border: `2px solid ${cor}88`, display: 'flex', flexDirection: 'column', gap: 26, transform: `scale(${useMola(inicio)})`, opacity: useMola(inicio)}}>
			<div style={{fontFamily: FONTE, fontWeight: 800, fontSize: 36, color: cor}}>{titulo}</div>
			<div style={{fontFamily: FONTE, fontSize: 28, color: C.texto, padding: '18px 24px', borderRadius: 18, background: C.painel2, lineHeight: 1.4}}>{pedido}</div>
			<Barra inicio={inicio + 10} valor={ctx} cor={cor} rotulo="Contexto" />
			<Barra inicio={inicio + 18} valor={qual} cor={cor} rotulo="Qualidade da resposta" />
		</div>
	);
	return (
		<Centro gap={50}>
			<CabecalhoLimite n={3} titulo="Não lê pensamento" inicio={2} />
			<div style={{display: 'flex', gap: 50}}>
				{coluna(tV, 'Pedido vago', '“Faz um post pra mim.”', C.suave, 10, 20)}
				{coluna(tC, 'Pedido com contexto', '“Post para minha confeitaria, público de 25 a 40 anos, tom divertido, até 5 linhas.”', C.verde, 90, 95)}
			</div>
			<div style={{position: 'absolute', right: 120, bottom: 170}}>
				<Carimbo inicio={q(i, 'segredo')} texto="O segredo do curso" cor={C.ambar} rot={-8} />
			</div>
		</Centro>
	);
};

// ---------- 16 · Os 5 módulos ----------
const MODULOS: [string, string, string][] = [
	['primeiro', '🚀', 'Primeiros passos'],
	['depois', '🧩', 'Pedindo do jeito certo'],
	['dia', '☕', 'Claude no dia a dia'],
	['recursos', '🛠️', 'Recursos que quase ninguém usa'],
	['fechamos', '⏱️', 'Ganhando tempo no trabalho'],
];
const Modulos: Cena = ({i}) => {
	const f = useCurrentFrame();
	const ts = MODULOS.map(([w]) => q(i, w));
	const ativo = ts.filter((t) => f >= t).length - 1;
	return (
		<Centro gap={60}>
			<TextoCinetico texto="5 módulos curtos" inicio={q(i, 'cinco') - 4} tamanho={96} destaque={['5']} />
			<div style={{display: 'flex', gap: 24}}>
				{MODULOS.map(([w, ic, t], k) => {
					const m = useMola(ts[k] - 2);
					const on = k === ativo;
					return (
						<div key={w} style={{width: 310, height: 340, padding: 30, borderRadius: 30, background: on ? `linear-gradient(160deg, ${C.verde}33, ${C.painel})` : C.painel, border: `3px solid ${on ? C.verde : C.borda}`, boxShadow: on ? `0 0 60px ${C.verde}55` : 'none', transform: `translateY(${(1 - m) * 100 + (on ? -20 : 0)}px)`, opacity: m, fontFamily: FONTE, display: 'flex', flexDirection: 'column', gap: 18}}>
							<div style={{fontSize: 24, fontWeight: 800, color: on ? C.verde : C.suave, letterSpacing: 3}}>MÓDULO {k + 1}</div>
							<div style={{fontSize: 70}}>{ic}</div>
							<div style={{fontSize: 36, fontWeight: 800, color: C.texto, lineHeight: 1.15}}>{t}</div>
						</div>
					);
				})}
			</div>
		</Centro>
	);
};

// ---------- 17 · Tarefa da aula ----------
const Tarefa: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tH = q(i, 'hoje');
	const linhas = [
		['escrever', '✍️  Responder e-mails de clientes'],
		['ler', '📖  Ler relatórios longos'],
		['organizar', '🗂️  Organizar a agenda da semana'],
	];
	return (
		<Centro gap={40}>
			<div style={{display: 'flex', gap: 24}}>
				<Pilula inicio={q(i, 'pratica')} cor={C.verde} tamanho={36}>
					📝 Toda aula tem tarefa prática
				</Pilula>
				<Pilula inicio={q(i, 'fazendo')} cor={C.violeta} tamanho={36}>
					É fazendo que se aprende
				</Pilula>
			</div>
			<div style={{width: 1100, padding: '50px 60px', borderRadius: 36, background: '#F6F3EA', transform: `rotate(-1.5deg) scale(${useMola(tH - 6)})`, boxShadow: '0 30px 90px #000C', fontFamily: FONTE}}>
				<div style={{fontSize: 30, fontWeight: 800, color: '#7C3AED', letterSpacing: 3, marginBottom: 20}}>TAREFA DE HOJE</div>
				<div style={{fontSize: 44, fontWeight: 800, color: '#1E1B2E', marginBottom: 30}}>3 tarefas da sua semana que tomam tempo</div>
				{linhas.map(([w, t]) => {
					const t0 = q(i, w);
					const n = Math.floor(interpolate(f - t0, [0, 22], [0, t.length], clamp));
					return (
						<div key={w} style={{fontSize: 40, color: '#1E1B2E', borderBottom: '3px dashed #C9C2B0', padding: '16px 0', minHeight: 50, fontWeight: 500}}>
							{t.slice(0, n)}
						</div>
					);
				})}
			</div>
		</Centro>
	);
};

// ---------- 18 · Encerramento ----------
const Fim: Cena = ({i}) => (
	<Centro gap={40}>
		<Rotulo inicio={q(i, 'proxima')}>Próxima aula</Rotulo>
		<TextoCinetico texto="Criando sua conta e conhecendo a tela" inicio={q(i, 'conta') - 6} tamanho={96} destaque={['conta', 'tela']} style={{maxWidth: 1400}} />
		<div style={{marginTop: 30}}>
			<Pilula inicio={q(i, 'vejo')} cor={C.violeta} tamanho={50}>
				👋 Te vejo lá!
			</Pilula>
		</div>
	</Centro>
);

// ---------- Cenas genéricas, montadas a partir de "dados" no roteiro.json ----------
const dadosDe = (i: number) => (TRECHOS[i] as any).dados ?? {};

const Lista: Cena = ({i}) => {
	const d = dadosDe(i);
	const f = useCurrentFrame();
	const proib = !!d.proibido;
	const itens: [string, string, string][] = d.itens;
	return (
		<Centro gap={46}>
			{d.rotulo && <Rotulo inicio={0} cor={d.alerta ? C.vermelho : C.verde}>{d.rotulo}</Rotulo>}
			<TextoCinetico texto={d.titulo} inicio={2} tamanho={86} destaque={[]} style={{maxWidth: 1500}} />
			<div style={{display: 'flex', flexDirection: d.linha ? 'row' : 'column', gap: d.linha ? 26 : 22, alignItems: d.linha ? 'center' : 'flex-start', flexWrap: 'wrap', justifyContent: 'center'}}>
				{itens.map(([w, ic, t], k) => {
					const t0 = q(i, w);
					const m = useMola(t0, {damping: 13});
					return (
						<div key={k} style={{display: 'flex', alignItems: 'center', gap: 22, padding: d.linha ? '22px 36px' : '18px 34px 18px 22px', borderRadius: 24, background: C.painel, border: `2px solid ${proib ? C.vermelho + '88' : C.borda}`, fontFamily: FONTE, fontSize: d.linha ? 46 : 44, fontWeight: 700, color: C.texto, transform: `translateX(${(1 - m) * -80}px) scale(${0.85 + 0.15 * m})`, opacity: Math.min(1, m * 1.4), minWidth: d.linha ? undefined : 820}}>
							<span style={{fontSize: 50, position: 'relative'}}>
								{ic}
								{proib && f > t0 + 8 && <span style={{position: 'absolute', left: -6, top: 26, width: 70, height: 7, background: C.vermelho, transform: 'rotate(-35deg)', borderRadius: 4}} />}
							</span>
							{t}
						</div>
					);
				})}
			</div>
			{d.final && (
				<Pilula inicio={q(i, d.final[0])} cor={C.ok} tamanho={40}>
					{d.final[1]}
				</Pilula>
			)}
		</Centro>
	);
};

const Cartoes: Cena = ({i}) => {
	const d = dadosDe(i);
	const cores = [C.verde, C.violeta, C.ambar, C.vermelho];
	return (
		<Centro gap={56}>
			<TextoCinetico texto={d.titulo} inicio={2} tamanho={92} destaque={[]} />
			<div style={{display: 'flex', gap: 40}}>
				{(d.itens as string[][]).map(([w, ic, t, sub], k) => (
					<Cartao key={k} inicio={q(i, w)} icone={ic} titulo={t} sub={sub} cor={cores[k % 4]} largura={440} />
				))}
			</div>
			{d.final && (
				<Pilula inicio={q(i, d.final[0])} cor={C.verde} tamanho={40}>
					{d.final[1]}
				</Pilula>
			)}
		</Centro>
	);
};

const Frase: Cena = ({i}) => {
	const d = dadosDe(i);
	return (
		<Centro gap={50}>
			{d.rotulo && <Rotulo inicio={0} cor={d.alerta ? C.vermelho : C.verde}>{d.rotulo}</Rotulo>}
			<TextoCinetico texto={d.frase} inicio={q(i, d.palavra) - 4} tamanho={120} destaque={d.destaque ?? []} style={{maxWidth: 1600}} />
			{d.pilula && (
				<Pilula inicio={q(i, d.pilula[0])} cor={C.ambar} tamanho={40}>
					{d.pilula[1]}
				</Pilula>
			)}
			{d.pilulas && (
				<div style={{display: 'flex', gap: 22, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 1600}}>
					{(d.pilulas as string[][]).map(([w, t], k) => (
						<Pilula key={k} inicio={q(i, w)} cor={[C.ambar, C.violeta, C.ok][k % 3]} tamanho={(d.pilulas as string[][]).length > 2 ? 36 : 40}>
							{t}
						</Pilula>
					))}
				</div>
			)}
			{d.carimbo && <Carimbo inicio={q(i, d.carimbo[0]) + 6} texto={d.carimbo[1]} cor={C.ok} rot={-5} />}
		</Centro>
	);
};

const Mito: Cena = ({i}) => {
	const d = dadosDe(i);
	const f = useCurrentFrame();
	const tR = q(i, d.risca);
	const tV = q(i, d.quando);
	const m = useMola(tV - 4, {damping: 12});
	return (
		<Centro gap={50}>
			<div style={{display: 'flex', alignItems: 'center', gap: 24}}>
				<div style={{fontFamily: FONTE, fontWeight: 900, fontSize: 34, color: C.vermelho, letterSpacing: 6, opacity: interpolate(f, [0, 10], [0, 1], clamp)}}>MITO #{d.n}</div>
			</div>
			<div style={{fontFamily: FONTE, fontWeight: 800, fontSize: 104, color: C.texto, textAlign: 'center', opacity: interpolate(f, [2, 12], [0, 1], clamp), transform: `scale(${interpolate(f, [2, 14], [1.15, 1], clamp)})`}}>
				<Riscado inicio={tR}>“{d.mito}”</Riscado>
			</div>
			<div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '30px 50px', borderRadius: 30, background: `${C.ok}14`, border: `3px solid ${C.ok}`, transform: `scale(${m})`, opacity: m, boxShadow: `0 0 60px ${C.ok}44`}}>
				<Check inicio={tV} tamanho={76} />
				<div style={{fontFamily: FONTE, fontWeight: 800, fontSize: 60, color: C.texto}}>{d.verdade}</div>
			</div>
		</Centro>
	);
};

const ChatGenerico: Cena = ({i}) => {
	const d = dadosDe(i);
	const props = {pedido: d.pedido, resposta: d.resposta, tDigita: 4, velDigita: 6, velResposta: 7, pensar: 12};
	return (
		<AbsoluteFill>
			<Chat {...props} conversas={d.conversas} zoom={camera([[0, 0.92, 0, -40]])} />
			{d.pilulas && (
				<div style={{position: 'absolute', left: 110, top: 560, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start'}}>
					{(d.pilulas as string[][]).map(([w, t], k) => (
						<Pilula key={k} inicio={q(i, w)} cor={[C.ambar, C.verde, C.violeta][k % 3]} tamanho={30}>
							{t}
						</Pilula>
					))}
				</div>
			)}
		</AbsoluteFill>
	);
};

const Abertura: Cena = ({i}) => {
	const d = dadosDe(i);
	return (
		<Centro gap={40}>
			<Rotulo inicio={0}>{d.rotulo}</Rotulo>
			<TextoCinetico texto={d.titulo} inicio={Math.max(2, q(i, d.palavra) - 10)} tamanho={128} peso={900} destaque={d.titulo.split(' ').slice(-2)} atraso={4} style={{maxWidth: 1600}} />
			{d.sub && (
				<div style={{marginTop: 20}}>
					<Pilula inicio={q(i, d.sub[0])} cor={C.violeta} tamanho={46}>
						{d.sub[1]}
					</Pilula>
				</div>
			)}
		</Centro>
	);
};

const Tour: Cena = ({i}) => {
	const d = dadosDe(i);
	const destaque = d.alvo ? [{alvo: d.alvo, inicio: q(i, d.quando)}] : [];
	return (
		<AbsoluteFill>
			<Chat pedido="" resposta="" tDigita={1e9} destaque={destaque as any} zoom={camera([[0, 0.92, 0, -40]])} />
			{d.pilulas && (
				<div style={{position: 'absolute', top: 70, ...(d.direita ? {right: 90, alignItems: 'flex-end'} : {left: 0, right: 0, alignItems: 'center'}), display: 'flex', flexDirection: d.direita ? 'column' : 'row', gap: 18, justifyContent: 'center'}}>
					{(d.pilulas as string[][]).map(([w, t], k) => (
						<Pilula key={k} inicio={q(i, w)} cor={[C.ambar, C.verde, C.violeta][k % 3]} tamanho={32}>
							{t}
						</Pilula>
					))}
				</div>
			)}
		</AbsoluteFill>
	);
};

const TarefaGen: Cena = ({i}) => {
	const d = dadosDe(i);
	const f = useCurrentFrame();
	return (
		<Centro gap={40}>
			<div style={{width: 1150, padding: '50px 60px', borderRadius: 36, background: '#F6F3EA', transform: `rotate(-1.5deg) scale(${useMola(2)})`, boxShadow: '0 30px 90px #000C', fontFamily: FONTE}}>
				<div style={{fontSize: 30, fontWeight: 800, color: '#7C3AED', letterSpacing: 3, marginBottom: 20}}>TAREFA DE HOJE</div>
				<div style={{fontSize: 46, fontWeight: 800, color: '#1E1B2E', marginBottom: 26}}>{d.titulo}</div>
				{(d.itens as string[][]).map(([w, t]) => {
					const t0 = q(i, w);
					const n = Math.floor(interpolate(f - t0, [0, 22], [0, t.length], clamp));
					return (
						<div key={w} style={{fontSize: 40, color: '#1E1B2E', borderBottom: '3px dashed #C9C2B0', padding: '16px 0', minHeight: 50, fontWeight: 500}}>
							{t.slice(0, n)}
						</div>
					);
				})}
			</div>
		</Centro>
	);
};

const GENERICAS: Record<string, Cena> = {lista: Lista, cartoes: Cartoes, frase: Frase, mito: Mito, chat: ChatGenerico, abertura: Abertura, tour: Tour, tarefa: TarefaGen};
const Generica: Cena = (p) => {
	const C2 = GENERICAS[(TRECHOS[p.i] as any).tipo];
	return <C2 {...p} />;
};

// ---------- Teclado do celular: autocompletar ----------
const Teclado: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tT = q(i, 'teclado');
	const tB = q(i, 'bom');
	const tD = q(i, 'dia');
	const tA = q(i, 'aprendeu');
	const cel = useMola(tT - 6, {damping: 15});
	const digitado = f < tB ? '' : 'Bom'.slice(0, Math.floor((f - tB) / 3) + 1) + (f >= tD + 6 ? ' dia' : '');
	const sug = ['dia', 'trabalho', 'noite'];
	return (
		<AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 110, paddingBottom: 100}}>
			<div style={{width: 520, height: 860, borderRadius: 70, background: '#0A0F1F', border: `10px solid ${C.borda}`, boxShadow: '0 40px 120px #000C', transform: `translateY(${(1 - cel) * 200}px) rotate(${(1 - cel) * -8}deg)`, opacity: cel, display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: FONTE}}>
				<div style={{flex: 1, padding: '80px 34px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'}}>
					<div style={{alignSelf: 'flex-end', padding: '18px 26px', borderRadius: 28, background: C.violeta, color: 'white', fontSize: 38, minWidth: 60, minHeight: 46}}>
						{digitado}
						<span style={{display: 'inline-block', width: 3, height: 38, background: 'white', marginLeft: 3, verticalAlign: 'middle', opacity: Math.floor(f / 8) % 2 ? 1 : 0.2}} />
					</div>
				</div>
				<div style={{display: 'flex', background: C.painel2, borderTop: `2px solid ${C.borda}`}}>
					{sug.map((s, k) => {
						const ativo = k === 0 && f >= tD && f < tD + 12;
						const aparece = interpolate(f - tB - 6 - k * 3, [0, 6], [0, 1], clamp);
						return (
							<div key={s} style={{flex: 1, textAlign: 'center', padding: '26px 0', fontSize: 34, fontWeight: k === 0 ? 800 : 500, color: k === 0 ? C.verde : C.suave, background: ativo ? `${C.verde}33` : 'transparent', borderRight: k < 2 ? `2px solid ${C.borda}` : 'none', opacity: aparece, boxShadow: k === 0 && f >= tD - 4 && f < tD + 12 ? `inset 0 0 0 4px ${C.ambar}` : 'none'}}>
								{s}
							</div>
						);
					})}
				</div>
				<div style={{height: 300, background: C.painel, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 8, padding: 16}}>
					{'qwertyuiopasdfghjklçzxcvbnm,.'.split('').map((l, k) => (
						<div key={k} style={{borderRadius: 10, background: C.painel2, color: C.suave, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{l}</div>
					))}
				</div>
			</div>
			<div style={{display: 'flex', flexDirection: 'column', gap: 34, width: 760}}>
				<TextoCinetico texto="Como a IA funciona?" inicio={q(i, 'como') - 4} tamanho={84} destaque={['ia']} style={{justifyContent: 'flex-start'}} />
				<div style={{display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONTE, fontSize: 64, fontWeight: 800, color: C.texto, opacity: interpolate(f - tD, [0, 8], [0, 1], clamp)}}>
					<span style={{padding: '10px 26px', borderRadius: 18, background: C.painel2}}>bom</span>
					<span style={{color: C.suave}}>→</span>
					<span style={{padding: '10px 26px', borderRadius: 18, background: `${C.verde}22`, color: C.verde, border: `3px solid ${C.verde}`}}>dia</span>
				</div>
				<div>
					<Pilula inicio={tA} cor={C.violeta} tamanho={38}>
						🧠 aprendeu quais palavras andam juntas
					</Pilula>
				</div>
			</div>
		</AbsoluteFill>
	);
};

// ---------- Aula 2: telas ilustrativas (visual próprio do curso) ----------
const Janela: React.FC<{url: string; children: React.ReactNode; entrada?: number}> = ({url, children, entrada = 0}) => {
	const m = useMola(entrada, {damping: 16});
	return (
		<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 60}}>
			<div style={{width: 1500, height: 820, borderRadius: 26, background: C.painel, border: `2px solid ${C.borda}`, boxShadow: '0 40px 120px #000C', overflow: 'hidden', fontFamily: FONTE, transform: `translateY(${(1 - m) * 120}px) scale(${0.92 + 0.08 * m})`, opacity: m, display: 'flex', flexDirection: 'column'}}>
				<div style={{height: 84, background: C.fundo2, borderBottom: `2px solid ${C.borda}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px'}}>
					<div style={{display: 'flex', gap: 10}}>
						{['#FB7185', '#FBBF24', '#4ADE80'].map((c) => (
							<div key={c} style={{width: 16, height: 16, borderRadius: 8, background: c}} />
						))}
					</div>
					<div style={{color: C.suave, fontSize: 28}}>← →</div>
					<div style={{flex: 1, height: 50, borderRadius: 25, background: C.painel2, border: `2px solid ${C.borda}`, display: 'flex', alignItems: 'center', padding: '0 24px', gap: 12, fontSize: 26, color: C.texto}}>
						<span style={{fontSize: 22}}>🔒</span>
						{url}
					</div>
				</div>
				<div style={{flex: 1, position: 'relative'}}>{children}</div>
			</div>
		</div>
	);
};

const Navegador: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tD = q(i, 'claude');
	const tE = q(i, 'enter');
	const url = 'claude.ai';
	const n = Math.max(0, Math.min(url.length, Math.floor((f - tD) / 2.5)));
	const carregou = f >= tE + 6;
	const barra = interpolate(f, [tE, tE + 10], [0, 100], clamp);
	return (
		<AbsoluteFill>
			<Janela url={(f >= tD ? url.slice(0, n) : '') + (f < tE && Math.floor(f / 8) % 2 ? '|' : '')}>
				{f >= tE && !carregou && <div style={{position: 'absolute', top: 0, left: 0, height: 6, width: `${barra}%`, background: C.verde}} />}
				{!carregou ? (
					<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', color: C.suave, fontSize: 40, fontWeight: 700}}>
						<div style={{opacity: interpolate(f - q(i, 'barra'), [0, 8], [0, 1], clamp)}}>⬆️ Digite o endereço na barra</div>
					</AbsoluteFill>
				) : (
					<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 30, opacity: interpolate(f - tE - 6, [0, 10], [0, 1], clamp)}}>
						<div style={{width: 110, height: 110, borderRadius: 34, background: `linear-gradient(135deg, ${C.verde}, ${C.violeta})`}} />
						<div style={{fontSize: 64, fontWeight: 800, color: C.texto}}>Página inicial</div>
						<div style={{fontSize: 30, color: C.suave}}>tela ilustrativa</div>
					</AbsoluteFill>
				)}
			</Janela>
			<div style={{position: 'absolute', top: 40, right: 90}}>
				<Pilula inicio={tE - 4} cor={C.verde} tamanho={32}>
					✅ Endereço oficial
				</Pilula>
			</div>
		</AbsoluteFill>
	);
};

const Botao: React.FC<{texto: string; icone: React.ReactNode; realce: number; principal?: boolean}> = ({texto, icone, realce, principal}) => (
	<div style={{position: 'relative', width: 620, padding: '26px 0', borderRadius: 20, background: principal ? C.texto : C.painel2, color: principal ? C.fundo : C.texto, border: `2px solid ${C.borda}`, fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, transform: `scale(${1 + realce * 0.04})`}}>
		{icone}
		{texto}
		{realce > 0 && <div style={{position: 'absolute', inset: -10, borderRadius: 30, border: `4px solid ${C.ambar}`, boxShadow: `0 0 50px ${C.ambar}AA`, opacity: realce}} />}
	</div>
);

const Login: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tG = q(i, 'google');
	const tM = q(i, 'e-mail');
	const r1 = interpolate(f - tG, [0, 6, 60, 70], [0, 1, 1, 0], clamp);
	const r2 = interpolate(f - tM, [0, 6], [0, 1], clamp);
	return (
		<AbsoluteFill>
			<Janela url="claude.ai">
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', gap: 30}}>
					<div style={{fontSize: 60, fontWeight: 800, color: C.texto, marginBottom: 20}}>Entrar</div>
					<Botao texto="Continuar com Google" principal realce={r1} icone={<span style={{width: 44, height: 44, borderRadius: 22, background: C.fundo, color: C.texto, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900}}>G</span>} />
					<div style={{color: C.suave, fontSize: 26}}>ou</div>
					<Botao texto="Continuar com e-mail" realce={r2} icone={<span>✉️</span>} />
					<div style={{color: C.suave, fontSize: 22, marginTop: 20}}>tela ilustrativa</div>
				</AbsoluteFill>
			</Janela>
			<div style={{position: 'absolute', top: 40, right: 90, display: 'flex', gap: 18}}>
				<Pilula inicio={q(i, 'rapido')} cor={C.ok} tamanho={30}>
					⚡ Google: dois cliques
				</Pilula>
			</div>
		</AbsoluteFill>
	);
};

const Codigo: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tC = q(i, 'codigo');
	const tS = q(i, 'spam');
	const m = useMola(q(i, 'mensagem') - 4);
	const cod = '482 913';
	const n = Math.max(0, Math.min(cod.length, Math.floor((f - tC - 10) / 3)));
	return (
		<Centro gap={50}>
			<div style={{width: 1000, borderRadius: 30, background: C.painel, border: `2px solid ${C.borda}`, padding: '40px 50px', fontFamily: FONTE, transform: `translateY(${(1 - m) * 80}px)`, opacity: m, boxShadow: '0 30px 90px #000B'}}>
				<div style={{display: 'flex', gap: 20, alignItems: 'center', marginBottom: 30}}>
					<div style={{fontSize: 50}}>📬</div>
					<div>
						<div style={{fontSize: 30, fontWeight: 800, color: C.texto}}>Seu código de confirmação</div>
						<div style={{fontSize: 22, color: C.suave}}>Caixa de entrada · agora</div>
					</div>
				</div>
				<div style={{fontSize: 28, color: C.suave, marginBottom: 20}}>Use este código para entrar:</div>
				<div style={{fontFamily: MONO, fontSize: 96, letterSpacing: 18, color: C.verde, padding: '20px 30px', borderRadius: 22, background: C.painel2, textAlign: 'center', minHeight: 130}}>{cod.slice(0, n)}</div>
			</div>
			<Pilula inicio={tS} cor={C.ambar} tamanho={38}>
				🕵️ Não chegou? Confira o spam
			</Pilula>
		</Centro>
	);
};

const Tecla: React.FC<{rotulo: string; inicio: number; largura?: number; aperta?: number}> = ({rotulo, inicio, largura = 220, aperta = -999}) => {
	const f = useCurrentFrame();
	const m = useMola(inicio, {damping: 12});
	const baixo = f >= aperta && f < aperta + 26 ? 10 : 0;
	return (
		<div style={{width: largura, height: 170, borderRadius: 30, background: `linear-gradient(180deg, ${C.painel2}, ${C.painel})`, border: `3px solid ${baixo ? C.verde : C.borda}`, boxShadow: baixo ? `0 4px 0 ${C.fundo}, 0 0 50px ${C.verde}66` : `0 14px 0 ${C.fundo}, 0 20px 40px #000A`, transform: `translateY(${baixo}px) scale(${m})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONTE, fontSize: 52, fontWeight: 800, color: baixo ? C.verde : C.texto}}>
			{rotulo}
		</div>
	);
};

const Teclas: Cena = ({i}) => {
	const f = useCurrentFrame();
	const tS = q(i, 'shift');
	const tE = q(i, 'enter');
	const linhas = interpolate(f, [tE + 20, tE + 60], [1, 3], clamp);
	return (
		<Centro gap={50}>
			<Rotulo inicio={q(i, 'dica')} cor={C.ambar}>💡 Dica que quase ninguém conhece</Rotulo>
			<div style={{display: 'flex', alignItems: 'center', gap: 40}}>
				<Tecla rotulo="⇧ Shift" inicio={tS - 6} largura={340} aperta={tS} />
				<div style={{fontFamily: FONTE, fontSize: 90, fontWeight: 800, color: C.suave, opacity: interpolate(f - tS, [0, 8], [0, 1], clamp)}}>+</div>
				<Tecla rotulo="⏎ Enter" inicio={tE - 6} largura={340} aperta={tE} />
			</div>
			<div style={{display: 'flex', gap: 30, alignItems: 'center', opacity: interpolate(f - tE - 10, [0, 10], [0, 1], clamp)}}>
				<div style={{width: 700, padding: '24px 30px', borderRadius: 22, background: C.painel2, border: `2px solid ${C.verde}88`, fontFamily: FONTE, fontSize: 30, color: C.texto, lineHeight: 1.5}}>
					{['Linha 1 do pedido', 'Linha 2 do pedido', 'Linha 3 do pedido'].slice(0, Math.floor(linhas)).map((l) => (
						<div key={l}>{l}</div>
					))}
				</div>
				<Pilula inicio={tE + 14} cor={C.verde} tamanho={34}>
					= pula linha, sem enviar
				</Pilula>
			</div>
		</Centro>
	);
};

export const CENAS: Record<string, Cena> = {
	navegador: Navegador,
	login: Login,
	codigo: Codigo,
	teclas: Teclas,
	generica: Generica,
	teclado: Teclado,
	gancho: Gancho,
	titulo: Titulo,
	oque: OQue,
	conversa: Conversa,
	assistente: Assistente,
	capacidades: Capacidades,
	comparacao: Comparacao,
	pedirbem: PedirBem,
	ex1: Ex1,
	ex2: Ex2,
	ex3: Ex3,
	semtecnica: SemTecnica,
	limites: Limites,
	limite1: Limite1,
	limite2: Limite2,
	limite3: Limite3,
	modulos: Modulos,
	tarefa: Tarefa,
	fim: Fim,
};
export const ALERTA = new Set(['limites', 'limite1', 'limite2', 'limite3']);
export const ehAlerta = (i: number) => ALERTA.has(TRECHOS[i].cena) || !!(TRECHOS[i] as any).dados?.alerta;
void Y;
void INICIO_FALA;
