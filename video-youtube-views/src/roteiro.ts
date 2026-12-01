import duracoes from './duracoes.json';
import tempos from './palavras.json';
import type {V} from './tipos';

export const FPS = 30;
export const LARGURA = 1920;
export const ALTURA = 1080;

/**
 * Script "How to get more views on YouTube" (~10 min, English).
 * Each entry = one voice file in public/voz/NN.mp3 + one scene.
 * `destaque`: words highlighted in red in the captions.
 * `v`: what appears on screen. `w` = narration word that makes the element appear.
 * Keep each entry on ONE line (the Python scripts read this file line by line).
 */
export type Trecho = {cap: number; texto: string; destaque: string[]; v: V};

export const CAPITULOS = ['', 'How the algorithm thinks', 'The right idea', 'Titles that get clicks', 'The thumbnail', 'The first 30 seconds', 'Keep them watching', 'Reading your numbers', 'Consistency', 'Recap'];

export const ROTEIRO: Trecho[] = [
	// ---------- INTRO ----------
	{cap: 0, texto: "You spend hours filming and editing a video. You hit publish, full of hope, and the next day it has forty views. Most of them are yours.", destaque: ["hours", "forty", "yours"], v: {t: 'contador', w: 'forty', ate: 40, rotulo: 'views', extra: {w: 'yours', txt: '(most of them yours 😅)'}}},
	{cap: 0, texto: "Meanwhile, a smaller channel posts a simple video, and it blows up. That is not luck. There is a method behind it.", destaque: ["blows", "luck", "method"], v: {t: 'grafico', w: 'blows', rotulo: '+1.2M views', fim: {w: 'method', txt: 'NOT LUCK. A METHOD.'}}},
	{cap: 0, texto: "In this video, I will show you, step by step, what really makes YouTube recommend a video, and what you can change in your very next upload.", destaque: ["step", "recommend", "next"], v: {t: 'feed', w: 'recommend', titulo: 'RECOMMENDED FOR YOU'}},
	{cap: 0, texto: "We will cover the algorithm, ideas, titles, thumbnails, the first thirty seconds, retention, and how to read your numbers. Stay until the end, because the last step is the one most people ignore.", destaque: ["algorithm", "ideas", "titles", "thumbnails", "retention", "end"], v: {t: 'indice'}},

	// ---------- 1 ALGORITHM ----------
	{cap: 1, texto: "Chapter one: how the algorithm thinks. The first thing you need to understand is that the algorithm does not watch your video. It watches people.", destaque: ["algorithm", "watch", "people"], v: {t: 'capitulo', fim: {w: 'people', ic: 'olho', txt: 'it watches PEOPLE'}}},
	{cap: 1, texto: "YouTube has a simple goal: keep every viewer satisfied and watching for as long as possible. It recommends what people choose and enjoy.", destaque: ["satisfied", "watching", "choose", "enjoy"], v: {t: 'cards', ic: 'alvo', titulo: "YOUTUBE'S GOAL", itens: [{w: 'satisfied', txt: 'satisfied viewers', cor: 'verde'}, {w: 'long', txt: 'watching for longer', cor: 'azul'}, {w: 'choose', txt: 'recommends what people choose', d: true}]}},
	{cap: 1, texto: "To do that, it runs a test. When you publish, your video is shown to a small group, usually people who already like your channel, or similar topics.", destaque: ["test", "small", "similar"], v: {t: 'ondas', nivel: 1, w: 'small', rotulo: 'TEST: a small group'}},
	{cap: 1, texto: "If that group clicks and watches, the video is shown to a bigger group. Then another one, and another. That is how videos go viral: in waves.", destaque: ["clicks", "watches", "bigger", "waves"], v: {t: 'ondas', nivel: 4, ws: ['bigger', 'another', 'another', 'waves'], rotulo: 'GOING VIRAL = WAVES'}},
	{cap: 1, texto: "Two questions decide if the next wave happens. First: when people see your video, do they click? That is your click through rate, the famous CTR.", destaque: ["click", "rate", "CTR"], v: {t: 'funil', ws: ['see', 'click', 'CTR'], rotulos: ['SAW THE THUMBNAIL', 'CLICKED', 'CTR']}},
	{cap: 1, texto: "Second: after they click, do they keep watching? That is retention, meaning how much of your video people watch, on average.", destaque: ["keep", "retention", "average"], v: {t: 'retencao', w: 'retention', rotulo: 'RETENTION', marca: 'media'}},
	{cap: 1, texto: "And there is a third, quieter piece: satisfaction. Likes, comments, shares and surveys show whether people really enjoyed it.", destaque: ["satisfaction", "Likes", "comments", "shares"], v: {t: 'icones', titulo: 'SATISFACTION', itens: [{w: 'Likes', ic: 'like', txt: 'likes'}, {w: 'comments', ic: 'balao', txt: 'comments'}, {w: 'shares', ic: 'compartilhar', txt: 'shares'}, {w: 'surveys', ic: 'estrela', txt: 'surveys'}]}},
	{cap: 1, texto: "So remember this: your job is not to please the algorithm. It is to make a person want to click, and then not be able to stop watching.", destaque: ["please", "click", "stop"], v: {t: 'texto', linhas: [{txt: 'NOT PLEASING THE ALGORITHM', w: 'please', risca: 'person'}, {txt: '1. MAKE THEM WANT TO CLICK', w: 'click', cor: 'amarelo'}, {txt: '2. MAKE THEM UNABLE TO STOP', w: 'stop', cor: 'vermelho'}]}},

	// ---------- 2 IDEA ----------
	{cap: 2, texto: "Chapter two: the right idea. Most videos fail before they are even filmed, because the idea does not interest anyone except the creator.", destaque: ["idea", "fail", "anyone"], v: {t: 'capitulo', fim: {w: 'fail', ic: 'lampada', txt: 'they fail before filming'}}},
	{cap: 2, texto: "A good video solves a problem, sparks curiosity, or entertains. Ideally, all three at the same time.", destaque: ["problem", "curiosity", "entertains", "three"], v: {t: 'icones', titulo: 'A GOOD VIDEO...', itens: [{w: 'problem', ic: 'ferramenta', txt: 'solves'}, {w: 'curiosity', ic: 'interrogacao', txt: 'intrigues'}, {w: 'entertains', ic: 'risada', txt: 'entertains'}], fim: {w: 'three', txt: 'ALL THREE = 🔥'}}},
	{cap: 2, texto: "Before you film, do a quick test. Would anyone search for this? Would anyone send it to a friend? If the answer is no, change the idea.", destaque: ["search", "friend", "change"], v: {t: 'cards', ic: 'checklist', titulo: 'QUICK TEST', itens: [{w: 'search', txt: 'would anyone search for it?', ok: true}, {w: 'friend', txt: 'would they send it to a friend?', ok: true}, {w: 'change', txt: 'no? change the idea', d: true, ok: false}]}},
	{cap: 2, texto: "A great source of ideas is the search bar itself. Type your channel's topic and look at what YouTube suggests. Those are things real people are searching for.", destaque: ["search", "suggests", "real"], v: {t: 'busca', consulta: 'how to edit videos', w: 'Type', ws: 'suggests', sugestoes: ['how to edit videos on phone', 'how to edit videos for youtube', 'how to edit videos fast', 'how to edit videos for free']}},
	{cap: 2, texto: "Another powerful strategy is to look for outlier videos. Open channels in your niche and sort by most popular.", destaque: ["outlier", "niche", "popular"], v: {t: 'outlier', w: 'outlier', mostrar: 'popular'}},
	{cap: 2, texto: "Look for the video that got way more views than the channel usually gets. If a channel with ten thousand subscribers has a video with a million views, the topic was the reason.", destaque: ["way", "ten", "million", "topic"], v: {t: 'outlier', w: 'way', destacar: 'million', rotulo: '10K subscribers → 1M views', fim: {w: 'topic', txt: 'THE TOPIC WAS THE REASON'}}},
	{cap: 2, texto: "That shows proven demand. You are not going to copy the video. You will take the topic and make a better version, a more current one, or one with your own point of view.", destaque: ["proven", "copy", "better", "current", "view"], v: {t: 'cards', ic: 'grafico', titulo: 'PROVEN DEMAND', itens: [{w: 'copy', txt: 'copy the video', ok: false}, {w: 'better', txt: 'a better version', ok: true}, {w: 'current', txt: 'more current', ok: true}, {w: 'view', txt: 'your point of view', ok: true}]}},
	{cap: 2, texto: "Comments are a gold mine too. Read the questions people ask on your videos, and on other channels. Every question is a ready made idea.", destaque: ["Comments", "gold", "questions", "ready"], v: {t: 'comentarios', ws: ['Comments', 'questions', 'videos', 'channels'], itens: ['How did you make that effect?', 'What software do you use?', 'Please make a video about lighting!', 'Does this work on mobile too?'], fim: {w: 'Every', txt: '1 question = 1 ready idea 💡'}}},
	{cap: 2, texto: "And think about who you want to reach. A video for everyone ends up being for no one. Talk to one specific person, with one specific problem.", destaque: ["reach", "everyone", "specific"], v: {t: 'publico', w: 'everyone', w2: 'specific'}},

	// ---------- 3 TITLES ----------
	{cap: 3, texto: "Chapter three: titles that make people click. Your title and thumbnail are the packaging of your video. If the packaging does not grab attention, the content never gets a chance.", destaque: ["title", "thumbnail", "packaging", "chance"], v: {t: 'capitulo', fim: {w: 'packaging', ic: 'presente', txt: 'title + thumbnail = packaging'}}},
	{cap: 3, texto: "A good title promises a clear result, or puts a question in the viewer's head. Compare: “My video about editing” with “I edited the same video three ways, and the result surprised me”.", destaque: ["result", "question", "Compare"], v: {t: 'titulos', ruim: 'My video about editing', bom: 'I edited the same video 3 ways and the result surprised me', wr: 'My', wb: 'edited'}},
	{cap: 3, texto: "The second title creates curiosity. People want to know what the result was, and the only way to find out is to click.", destaque: ["curiosity", "result", "click"], v: {t: 'icone', ic: 'interrogacao', rotulo: 'CURIOSITY', cursor: 'click'}},
	{cap: 3, texto: "Some formulas work really well. Numbers, like five mistakes that are killing your channel. Challenges, like I tried this for thirty days. And contrasts, like cheap versus expensive.", destaque: ["formulas", "Numbers", "Challenges", "contrasts"], v: {t: 'formulas', itens: [{w: 'Numbers', rot: 'NUMBERS', ex: '5 mistakes killing your channel'}, {w: 'Challenges', rot: 'CHALLENGE', ex: 'I tried this for 30 days'}, {w: 'contrasts', rot: 'CONTRAST', ex: 'Cheap vs. expensive'}]}},
	{cap: 3, texto: "Keep your title short, around sixty characters, so it does not get cut off on phones. And put the most important words at the beginning.", destaque: ["short", "sixty", "phones", "beginning"], v: {t: 'celular', w: 'cut', rotulo: '≈ 60 characters'}},
	{cap: 3, texto: "But be careful: curiosity is not lying. If your title promises something the video does not deliver, people leave in the first few seconds, and the algorithm notices.", destaque: ["careful", "lying", "deliver", "notices"], v: {t: 'retencao', w: 'leave', rotulo: 'PROMISED BUT DID NOT DELIVER', marca: 'despenca'}},
	{cap: 3, texto: "Clickbait that tricks people kills retention and trust. Honest clickbait, that promises and delivers, is exactly what makes a channel grow.", destaque: ["tricks", "kills", "Honest", "delivers", "grow"], v: {t: 'versus', a: {w: 'tricks', txt: 'CLICKBAIT THAT TRICKS', sub: 'retention ↓  trust ↓'}, b: {w: 'Honest', txt: 'HONEST CLICKBAIT', sub: 'promises and delivers ↑'}}},

	// ---------- 4 THUMBNAIL ----------
	{cap: 4, texto: "Chapter four: the thumbnail. It is seen at a tiny size, surrounded by dozens of others. That is why it has to be understood in less than one second.", destaque: ["thumbnail", "tiny", "dozens", "second"], v: {t: 'capitulo', fim: {w: 'second', ic: 'relogio', txt: 'understood in < 1 second'}}},
	{cap: 4, texto: "The golden rule is: one idea per thumbnail. One main element, big and clear. If there is too much going on, the eye does not know where to look.", destaque: ["golden", "one", "main", "much"], v: {t: 'thumbs', modo: 'poluida', wa: 'main', wb: 'much'}},
	{cap: 4, texto: "Use very little text, three or four words at most. And do not repeat the title. Your thumbnail and title should complete each other, like two halves of a story.", destaque: ["little", "four", "repeat", "complete"], v: {t: 'thumbs', modo: 'texto', wa: 'little', wb: 'complete'}},
	{cap: 4, texto: "Faces with emotion grab attention, because our brains are wired to notice expressions. Surprise, curiosity, fear. But the emotion has to match the video.", destaque: ["Faces", "emotion", "Surprise", "match"], v: {t: 'rostos', ws: ['Surprise', 'curiosity', 'fear'], fim: {w: 'match', txt: 'the emotion matches the video'}}},
	{cap: 4, texto: "Contrast is essential. Bold colors, a simple background, and an outline around the main element make your thumbnail pop in the feed.", destaque: ["Contrast", "Bold", "simple", "outline", "pop"], v: {t: 'thumbs', modo: 'contraste', wa: 'Contrast', wb: 'Bold', itens: [{w: 'Bold', txt: 'bold colors'}, {w: 'simple', txt: 'simple background'}, {w: 'outline', txt: 'outline'}]}},
	{cap: 4, texto: "Here is a simple trick: shrink your thumbnail down to the size of a stamp, and put it next to your competitors' thumbnails. If it disappears, redo it.", destaque: ["trick", "stamp", "competitors", "redo"], v: {t: 'feed', w: 'shrink', encolhe: 'stamp', titulo: 'THE STAMP TEST', fim: {w: 'redo', txt: 'DISAPPEARS? REDO IT.'}}},
	{cap: 4, texto: "And use the thumbnail test in YouTube Studio, if it is available on your channel. You upload up to three versions, and YouTube itself shows you which one works best.", destaque: ["test", "three", "best"], v: {t: 'abtest', w: 'three', w2: 'best'}},

	// ---------- 5 FIRST 30s ----------
	{cap: 5, texto: "Chapter five: the first thirty seconds. This is where most videos lose half their audience. The viewer clicked, but has not decided to stay yet.", destaque: ["thirty", "half", "decided"], v: {t: 'capitulo', fim: {w: 'half', ic: 'relogio', txt: 'this is where you lose HALF'}}},
	{cap: 5, texto: "The biggest mistake is starting slow. Hey guys, how is it going, before we start, let me tell you something. By then, the viewer is already back on the feed.", destaque: ["mistake", "slow", "back"], v: {t: 'intro_lenta', w: 'Hey', w2: 'back'}},
	{cap: 5, texto: "Start right away with what you promised in the title and thumbnail. That confirms to the viewer that they are in the right place.", destaque: ["right", "promised", "place"], v: {t: 'cards', ic: 'raio', titulo: 'START RIGHT AWAY', itens: [{w: 'promised', txt: 'deliver what you promised'}, {w: 'confirms', txt: 'confirm the promise'}, {w: 'place', txt: '"I\'m in the right place"', d: true, ok: true}]}},
	{cap: 5, texto: "A simple hook has three parts. First, confirm the promise. Then, create a conflict or a question. Finally, show what they will gain by staying until the end.", destaque: ["hook", "promise", "conflict", "gain"], v: {t: 'gancho', ws: ['promise', 'conflict', 'gain']}},
	{cap: 5, texto: "For example: this channel went from zero to one hundred thousand subscribers in one year. But at the start, it made one mistake that almost ruined everything. And today, you will see how to avoid it.", destaque: ["zero", "hundred", "mistake", "avoid"], v: {t: 'gancho', exemplo: true, ws: ['zero', 'But', 'today']}},
	{cap: 5, texto: "Show results early, whenever you can. A before and after, a clip of the most exciting moment, a preview of what is coming. That holds attention.", destaque: ["results", "before", "after", "preview"], v: {t: 'antesdepois', w: 'before', w2: 'after', itens: [{w: 'clip', txt: 'clip of the best moment'}, {w: 'preview', txt: 'preview of what is coming'}]}},
	{cap: 5, texto: "And cut anything that is not essential. Long intros, logo animations, and asking people to subscribe at the start can all wait.", destaque: ["cut", "essential", "intros", "subscribe"], v: {t: 'cortes', ws: ['intros', 'logo', 'subscribe'], itens: ['15s logo animation', 'long intro', '"smash that subscribe"']}},

	// ---------- 6 RETENTION ----------
	{cap: 6, texto: "Chapter six: how to keep people watching until the end. A good hook pulls the viewer in. Now you have to keep them there.", destaque: ["keep", "hook", "there"], v: {t: 'capitulo', fim: {w: 'hook', ic: 'ima', txt: 'hook → keep them'}}},
	{cap: 6, texto: "Open small curiosity loops. Say things like, in a minute I will show you the most common mistake. The brain wants to close that loop, so people keep watching.", destaque: ["curiosity", "loops", "close", "watching"], v: {t: 'ciclo', w: 'Say', w2: 'close', frase: '"in a minute I will show you the most common mistake..."'}},
	{cap: 6, texto: "Change something on screen every few seconds. A cut, a zoom, some text, an image, a sound effect. Small changes reset attention.", destaque: ["Change", "seconds", "reset"], v: {t: 'ritmo', ws: ['cut', 'zoom', 'text', 'image', 'sound']}},
	{cap: 6, texto: "Cut pauses, repetition and long breaths. A ten minute video with five minutes of content loses to a tight five minute video.", destaque: ["pauses", "repetition", "loses", "tight"], v: {t: 'duracao', w: 'ten', w2: 'loses'}},
	{cap: 6, texto: "Structure your video in blocks, with a beginning, a middle and an end, and save your best point for closer to the end. If you give everything away at the start, there is no reason to stay.", destaque: ["blocks", "best", "end", "reason"], v: {t: 'blocos', ws: ['beginning', 'middle', 'end'], w: 'best'}},
	{cap: 6, texto: "Use your retention graph. Look at where people leave. A sharp drop shows you the exact moment that got boring or confusing.", destaque: ["graph", "leave", "drop", "boring"], v: {t: 'retencao', w: 'graph', rotulo: 'RETENTION GRAPH', marca: 'queda', wm: 'drop'}},
	{cap: 6, texto: "And look at where the curve goes up. That means people went back to rewatch that part. Make more moments like that in your next videos.", destaque: ["up", "rewatch", "more"], v: {t: 'retencao', rotulo: 'RETENTION GRAPH', marca: 'pico', wm: 'up'}},
	{cap: 6, texto: "At the end, do not just say goodbye and stop. Point to a next video that continues the topic. That keeps the viewer on your channel, and that counts for a lot.", destaque: ["goodbye", "next", "continues", "lot"], v: {t: 'telafinal', w: 'next'}},

	// ---------- 7 NUMBERS ----------
	{cap: 7, texto: "Chapter seven: learn to read your numbers. YouTube Studio shows you everything you need, but very few people look at the right data.", destaque: ["numbers", "Studio", "right"], v: {t: 'capitulo', fim: {w: 'Studio', ic: 'grafico', txt: 'the RIGHT data'}}},
	{cap: 7, texto: "Start with impressions and click through rate. Impressions are how many times your thumbnail was shown. CTR is how many of those times someone clicked.", destaque: ["impressions", "rate", "shown", "CTR"], v: {t: 'studio', foco: 'ctr', ws: ['impressions', 'CTR']}},
	{cap: 7, texto: "There is no perfect CTR, because it varies by niche and traffic source. The best thing is to compare your videos with each other, and aim to beat your own average.", destaque: ["perfect", "varies", "compare", "average"], v: {t: 'barras', w: 'compare', media: 'average'}},
	{cap: 7, texto: "If your CTR is low, the problem is the title or the thumbnail. If your CTR is good, but retention is low, the problem is the intro or the pacing.", destaque: ["low", "title", "thumbnail", "intro", "pacing"], v: {t: 'diagnostico'}},
	{cap: 7, texto: "Next, check your average view duration, and the percentage of the video people watched. These numbers show if you are keeping the promise of your title.", destaque: ["duration", "percentage", "promise"], v: {t: 'studio', foco: 'duracao', ws: ['duration', 'percentage']}},
	{cap: 7, texto: "Also look at your traffic sources. If most of it comes from the home page and suggested videos, the algorithm is recommending you. That is the best sign you can get.", destaque: ["traffic", "home", "suggested", "sign"], v: {t: 'trafego', w: 'traffic', w2: 'home', w3: 'sign'}},
	{cap: 7, texto: "And watch the first twenty four hours, compared to your other videos. If a video is doing better than normal, make more videos on that topic.", destaque: ["twenty", "four", "better", "topic"], v: {t: 'linhas24', w: 'twenty', w2: 'better'}},
	{cap: 7, texto: "Do not panic over one weak video. Every video is an experiment. What matters is finding out what worked, what did not, and adjusting.", destaque: ["weak", "experiment", "adjusting"], v: {t: 'ciclo_exp', ws: ['experiment', 'finding', 'adjusting']}},

	// ---------- 8 CONSISTENCY ----------
	{cap: 8, texto: "Chapter eight: the step almost everyone ignores. Consistency. You do not have to post every day, but you need a rhythm you can actually keep.", destaque: ["ignores", "Consistency", "rhythm", "keep"], v: {t: 'capitulo', fim: {w: 'Consistency', ic: 'calendario', txt: 'CONSISTENCY'}}},
	{cap: 8, texto: "One good video a week is worth more than three rushed videos that burn you out. Pick a day and stick to it, so your audience builds the habit of coming back.", destaque: ["week", "burn", "day", "habit"], v: {t: 'calendario', w: 'week', w2: 'stick'}},
	{cap: 8, texto: "Create series and repeatable formats. When someone likes one episode, they want to watch the next. That boosts session time, and turns visitors into subscribers.", destaque: ["series", "episode", "next", "subscribers"], v: {t: 'serie', w: 'series', w2: 'subscribers'}},
	{cap: 8, texto: "Shorts can help people discover your channel. Use clips of your best moments, or quick tips that make people want to know more.", destaque: ["Shorts", "discover", "clips", "more"], v: {t: 'shorts', w: 'Shorts', w2: 'more'}},
	{cap: 8, texto: "Organize your videos into playlists by topic. That way, when one video ends, the next one starts on its own, and watch time on your channel grows.", destaque: ["playlists", "own", "grows"], v: {t: 'playlist', w: 'ends', w2: 'grows'}},
	{cap: 8, texto: "Reply to comments, especially in the first few hours. That builds a community, and an active community is what keeps a channel alive.", destaque: ["Reply", "first", "community", "alive"], v: {t: 'comunidade', w: 'Reply', w2: 'community'}},
	{cap: 8, texto: "And above all, get a little better with every video. Change one thing at a time: the hook, the thumbnail, the pacing. Small gains add up to big results.", destaque: ["better", "one", "Small", "big"], v: {t: 'escada', ws: ['hook', 'thumbnail', 'pacing'], w: 'big'}},

	// ---------- 9 RECAP ----------
	{cap: 9, texto: "So let's recap. The algorithm follows people. It measures whether they click, whether they keep watching, and whether they are satisfied.", destaque: ["recap", "click", "watching", "satisfied"], v: {t: 'checklist', parte: 0, ws: ['click', 'watching', 'satisfied']}},
	{cap: 9, texto: "Choose ideas with proven demand. Write titles that are curious and honest. Make simple thumbnails, with one idea and lots of contrast.", destaque: ["proven", "curious", "honest", "simple"], v: {t: 'checklist', parte: 1, ws: ['demand', 'titles', 'thumbnails']}},
	{cap: 9, texto: "Get straight to the point, open curiosity loops, cut the boring parts, and use your data to improve the next video.", destaque: ["straight", "loops", "boring", "data"], v: {t: 'checklist', parte: 2, ws: ['straight', 'loops', 'boring', 'data']}},
	{cap: 9, texto: "And stay consistent. The channels that grow are not the lucky ones. They are the ones that kept testing and improving.", destaque: ["consistent", "lucky", "testing", "improving"], v: {t: 'grafico', w: 'grow', rotulo: 'testing + improving', fim: {w: 'testing', txt: 'NOT LUCK. CONSISTENCY.'}}},
	{cap: 9, texto: "Now tell me in the comments: which of these tips are you going to try first in your next video?", destaque: ["comments", "try", "first"], v: {t: 'pergunta', w: 'comments'}},
	{cap: 9, texto: "If this video helped you, hit like, subscribe, and watch the next video showing up on your screen right now. See you there!", destaque: ["like", "subscribe", "next"], v: {t: 'cta', ws: ['like', 'subscribe', 'next']}},
];

// ---------- tempo ----------
export const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const PAUSA = 0.55; // respiro entre trechos (s)
const MEDIDAS = duracoes as Record<string, number>;
const TEMPOS = tempos as Record<string, {t: string; ini: number; fim: number}[]>;
const estimar = (t: string) => t.split(/\s+/).length / 2.7 + 0.3;

export type Palavra = {txt: string; ini: number; fim: number};
export type Bloco = Trecho & {n: number; arquivo: string; temVoz: boolean; inicio: number; fala: number; total: number; palavras: Palavra[]; novoCap: boolean};

/** Casa as palavras do texto com os tempos reais da voz, letra por letra. */
const alinhar = (texto: string, ts: {t: string; ini: number; fim: number}[]): Palavra[] | null => {
	const letras: number[] = [];
	let fluxo = '';
	for (const tk of ts) {
		const n = norm(tk.t);
		for (let i = 0; i < n.length; i++) {
			fluxo += n[i];
			letras.push(tk.ini + ((tk.fim - tk.ini) * (i + 0.5)) / n.length);
		}
	}
	const out: Palavra[] = [];
	let pos = 0;
	for (const txt of texto.split(/\s+/)) {
		const alvo = norm(txt);
		if (!alvo) continue;
		const achou = fluxo.indexOf(alvo, pos);
		if (achou < 0 || achou - pos > 14) return null;
		out.push({txt, ini: Math.round(letras[achou] * FPS), fim: Math.round(letras[achou + alvo.length - 1] * FPS)});
		pos = achou + alvo.length;
	}
	return out;
};

const distribuir = (texto: string, frames: number): Palavra[] => {
	const ps = texto.split(/\s+/).filter((p) => norm(p));
	const peso = ps.map((p) => p.replace(/[^\p{L}\p{N}]/gu, '').length + 2 + (/[.?!:]$/.test(p) ? 7 : /,$/.test(p) ? 4 : 0));
	const soma = peso.reduce((a, b) => a + b, 0);
	let acc = 0;
	return ps.map((txt, i) => {
		const ini = (acc / soma) * frames;
		acc += peso[i];
		return {txt, ini: Math.round(ini), fim: Math.round((acc / soma) * frames)};
	});
};

let cursor = Math.round(0.4 * FPS);
export const BLOCOS: Bloco[] = ROTEIRO.map((t, n) => {
	const id = String(n).padStart(2, '0');
	const seg = MEDIDAS[id] ?? estimar(t.texto);
	const fala = Math.round(seg * FPS);
	const novoCap = n === 0 || t.cap !== ROTEIRO[n - 1].cap;
	const total = fala + Math.round((novoCap && n > 0 ? PAUSA + 0.25 : PAUSA) * FPS);
	const b: Bloco = {...t, n, arquivo: `voz/${id}.mp3`, temVoz: id in MEDIDAS, inicio: cursor, fala, total, novoCap, palavras: (TEMPOS[id] && alinhar(t.texto, TEMPOS[id])) || distribuir(t.texto, fala)};
	cursor += total;
	return b;
});

export const DURACAO_TOTAL = cursor + Math.round(2 * FPS);

/** Frame (relativo à cena) em que a palavra é dita. `n` = ocorrência (0 = primeira). */
export const em = (b: Bloco, palavra: string, n = 0): number => {
	const alvo = norm(palavra);
	const exatas = b.palavras.filter((p) => norm(p.txt) === alvo);
	const achadas = exatas.length ? exatas : b.palavras.filter((p) => norm(p.txt).startsWith(alvo));
	const p = achadas[Math.min(n, achadas.length - 1)];
	if (!p) throw new Error(`Palavra "${palavra}" não está no trecho ${b.n}`);
	return p.ini;
};
