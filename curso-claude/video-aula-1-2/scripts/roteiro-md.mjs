// Gera ../roteiros/1.1-o-que-e-o-claude.md a partir de src/roteiro.json (texto falado + o que aparece na tela).
import {readFileSync, writeFileSync} from 'node:fs';
const r = JSON.parse(readFileSync('src/roteiro.json', 'utf8'));
const dur = JSON.parse(readFileSync('src/duracoes.json', 'utf8'));
const TELA = {
	gancho: 'Chat ilustrativo: lista bagunçada vira plano por prioridade; cronômetro até 10 s.',
	titulo: 'Título "CLAUDE DO ZERO" + verbos escrever/resumir/estudar/organizar.',
	oque: '"O que é o Claude?" → "Assistente de inteligência artificial", "criado pela Anthropic".',
	conversa: 'Duas bolhas de conversa + "resposta em segundos".',
	teclado: 'Celular com teclado: digita "Bom", sugestão "dia" acende.',
	assistente: 'Cartões: muito rápido · leu muita coisa · 24 horas por dia.',
	capacidades: 'Seis cartões: e-mail, explicar, resumir PDF, ideias, revisar, planejamento.',
	comparacao: 'ChatGPT ≈ Claude + três pontos com check.',
	pedirbem: '"Qual IA é melhor?" riscado → "PEDIR BEM".',
	ex1: 'Chat: mensagem para o chefe. Etiquetas: pronta, educada, no tom certo.',
	ex2: 'Chat: inflação para 12 anos. Etiqueta de preço R$ 5 → R$ 6.',
	ex3: 'Chat: jantar com frango, arroz, tomate e cebola. Ingredientes caindo.',
	semtecnica: '"Conhecimento técnico" riscado → "Saber explicar o que quer".',
	limites: '"O Claude não é perfeito." (fundo em tom de alerta).',
	limite1: '1 · Pode errar: números, datas, leis, saúde → confira.',
	limite2: '2 · Não substitui profissional: exame, advogado → carimbo "A decisão é sua".',
	limite3: '3 · Não lê pensamento: pedido vago × pedido com contexto, barras de qualidade.',
	modulos: 'Os 5 módulos acendendo em sequência.',
	tarefa: 'Cartão de papel "Tarefa de hoje" sendo preenchido.',
	fim: '"Próxima aula: Criando sua conta e conhecendo a tela".',
	navegador: 'Navegador ilustrativo: digita claude.ai na barra, página carrega.',
	login: 'Tela ilustrativa "Entrar": Continuar com Google / Continuar com e-mail (realce em cada um).',
	codigo: 'E-mail com código de confirmação sendo exibido + "Confira o spam".',
	teclas: 'Teclas Shift + Enter sendo apertadas; caixa com 3 linhas.',
};
const tela = (x) => {
	if (x.cena !== 'generica') return TELA[x.cena];
	const d = x.dados;
	if (x.tipo === 'chat') return `Chat ilustrativo. Pedido: "${d.pedido}"`;
	if (x.tipo === 'mito') return `Mito #${d.n}: "${d.mito}" riscado → "${d.verdade}".`;
	if (x.tipo === 'frase') return `Frase de impacto: "${d.frase}".`;
	if (x.tipo === 'abertura') return `${d.rotulo}: "${d.titulo}".`;
	if (x.tipo === 'tour') return `Interface ilustrativa${d.alvo ? `, realce em: ${d.alvo}` : ''}${d.pilulas ? ` · etiquetas: ${d.pilulas.map((p) => p[1]).join(' · ')}` : ''}.`;
	if (x.tipo === 'tarefa') return `Cartão "Tarefa de hoje": ${d.itens.map((i) => i[1].trim()).join(' · ')}`;
	return `${d.titulo}: ${d.itens.map((i) => i[2]).join(' · ')}${d.final ? ` → ${d.final[1]}` : ''}`;
};
let t = 0;
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
let md = `# Aula 1.2 · Criando sua conta e conhecendo a tela

- **Duração:** ~10 min · ${r.length} trechos
- **Objetivo:** o aluno cria a conta com segurança, conhece cada parte da tela, organiza as conversas, ajusta as configurações e instala o app no celular.
- **Vídeo:** \`video-aula-1-2/exportados/aula-1-2-conta-e-tela.mp4\`. Este roteiro é gerado de \`video-aula-1-1/src/roteiro.json\` (rode \`node scripts/roteiro-md.mjs\`).

---
`;
r.forEach((x, i) => {
	const d = dur[String(i).padStart(2, '0')] + 0.73;
	md += `\n## ${String(i + 1).padStart(2, '0')} · ${mmss(t)}\n\n**[TELA]** ${tela(x)}\n\n**[NARRAÇÃO]**\n> ${x.texto}\n`;
	t += d;
});
md += `\n---\n\n### Tarefa da aula\n\n1. Crie a conta em **claude.ai**.\n2. Instale o app no celular e entre com a mesma conta.\n3. Mande: *"Olá! Me explique em 3 frases o que você pode fazer por mim."*\n4. Renomeie a conversa para **Minha primeira conversa**.\n`;
writeFileSync('../roteiros/1.2-conta-e-tela.md', md);
console.log('ok', mmss(t));
