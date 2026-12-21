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
};
const tela = (x) => {
	if (x.cena !== 'generica') return TELA[x.cena];
	const d = x.dados;
	if (x.tipo === 'chat') return `Chat ilustrativo. Pedido: "${d.pedido}"`;
	if (x.tipo === 'mito') return `Mito #${d.n}: "${d.mito}" riscado → "${d.verdade}".`;
	if (x.tipo === 'frase') return `Frase de impacto: "${d.frase}".`;
	return `${d.titulo}: ${d.itens.map((i) => i[2]).join(' · ')}${d.final ? ` → ${d.final[1]}` : ''}`;
};
let t = 0;
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
let md = `# Aula 1.1 · O que é o Claude (e por que vale aprender agora)

- **Duração:** ~10 min · ${r.length} trechos
- **Objetivo:** o aluno entende o que é o Claude, como a IA funciona por dentro, o que ela faz bem, onde erra e como aproveitar o curso.
- **Vídeo:** \`video-aula-1-1/exportados/aula-1-1-o-que-e-o-claude.mp4\`. Este roteiro é gerado de \`video-aula-1-1/src/roteiro.json\` (rode \`node scripts/roteiro-md.mjs\`).

---
`;
r.forEach((x, i) => {
	const d = dur[String(i).padStart(2, '0')] + 0.73;
	md += `\n## ${String(i + 1).padStart(2, '0')} · ${mmss(t)}\n\n**[TELA]** ${tela(x)}\n\n**[NARRAÇÃO]**\n> ${x.texto}\n`;
	t += d;
});
md += `\n---\n\n### Tarefa da aula\n\nAnote **3 tarefas da sua semana** que tomam tempo e envolvem escrever, ler ou organizar. Na aula 1.3 você vai resolver uma delas com o Claude.\n`;
writeFileSync('../roteiros/1.1-o-que-e-o-claude.md', md);
console.log('ok', mmss(t));
