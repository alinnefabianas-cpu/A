import duracoes from './duracoes.json';
import tempos from './palavras.json';
import type {V} from './tipos';

export const FPS = 30;
export const LARGURA = 1920;
export const ALTURA = 1080;

/**
 * Script "How to Get Your First 1,000 Subscribers" (~10 min, English).
 * Each entry = one voice file in public/voz/NN.mp3 + one scene.
 * `destaque`: words highlighted in red in the captions.
 * `v`: what appears on screen. `w` = narration word that makes the element appear.
 * Keep each entry on ONE line (the Python scripts read this file line by line).
 */
export type Trecho = {cap: number; texto: string; destaque: string[]; v: V};

export const CAPITULOS = ['', 'Why people subscribe', 'Pick your lane', 'Your channel page', 'Videos that earn subs', 'How to ask', 'Start with search', 'Build a community', 'Shorts that convert', 'Mistakes that keep you stuck', 'Recap'];

export const ROTEIRO: Trecho[] = [
	// ---------- INTRO ----------
	{cap: 0, texto: "Most YouTube channels never reach one thousand subscribers. Not because their creators are lazy, but because they spend months focusing on the wrong things.", destaque: ["never", "thousand", "wrong"], v: {t: 'meta', w: 'never', ate: 87, rotulo: 'stuck for months...', wr: 'wrong'}},
	{cap: 0, texto: "Views are great, but views come and go. Subscribers are the people who come back, again and again, every time you upload.", destaque: ["Views", "go", "Subscribers", "back"], v: {t: 'versus', a: {w: 'Views', txt: 'VIEWS', sub: 'come and go', ic: 'olho'}, b: {w: 'Subscribers', txt: 'SUBSCRIBERS', sub: 'come back every upload', ic: 'sino'}}},
	{cap: 0, texto: "And one thousand subscribers is a real milestone. Together with watch time or Shorts views, it is one of the requirements for the full YouTube Partner Program.", destaque: ["milestone", "requirements", "Partner"], v: {t: 'cards', ic: 'estrela', titulo: 'THE 1,000 MILESTONE', itens: [{w: 'thousand', txt: '1,000 subscribers', cor: 'amarelo'}, {w: 'watch', txt: '+ watch time or Shorts views', cor: 'azul'}, {w: 'Partner', txt: 'full Partner Program', d: true}]}},
	{cap: 0, texto: "In this video, I will show you how to turn random viewers into loyal subscribers, step by step. From your niche, to your channel page, to the exact moment you should ask people to subscribe.", destaque: ["random", "loyal", "niche", "page", "moment"], v: {t: 'indice', itens: [['random', 'WHY THEY SUB', 'coracao'], ['niche', 'YOUR NICHE', 'alvo'], ['page', 'CHANNEL PAGE', 'play'], ['moment', 'WHEN TO ASK', 'sino']], fim: {w: 'subscribe', txt: '★ + SEARCH, COMMUNITY, SHORTS & MISTAKES'}}},

	// ---------- 1 WHY ----------
	{cap: 1, texto: "Chapter one: why people subscribe. Here is the truth: nobody subscribes just to be nice. People subscribe because they expect something from your future videos.", destaque: ["truth", "nice", "future"], v: {t: 'capitulo', fim: {w: 'future', ic: 'calendario', txt: 'they want your NEXT videos'}}},
	{cap: 1, texto: "A view is a reaction to one video. A subscription is a bet on your next ten videos. That is a much bigger decision.", destaque: ["reaction", "bet", "ten", "bigger"], v: {t: 'texto', linhas: [{txt: 'VIEW = 1 VIDEO', w: 'view'}, {txt: 'SUBSCRIBE = A BET ON THE NEXT 10', w: 'subscription', cor: 'amarelo'}, {txt: 'MUCH BIGGER DECISION', w: 'bigger', cor: 'vermelho'}]}},
	{cap: 1, texto: "So the question in a viewer's head is simple: if I subscribe, will I get more of this? If the answer is unclear, they just leave.", destaque: ["question", "more", "unclear", "leave"], v: {t: 'icone', ic: 'interrogacao', rotulo: '"WILL I GET MORE OF THIS?"'}},
	{cap: 1, texto: "That is why channels about everything grow so slowly. One video about cooking, one about gaming, one about travel. The viewer cannot predict what comes next.", destaque: ["everything", "slowly", "predict"], v: {t: 'trio', itens: [{w: 'cooking', rot: 'COOKING', txt: 'PASTA!', e: 'feliz', c1: 'laranja', c2: 'vermelho'}, {w: 'gaming', rot: 'GAMING', txt: 'BOSS FIGHT', e: 'surpresa', c1: 'roxo', c2: 'azul'}, {w: 'travel', rot: 'TRAVEL', txt: 'TOKYO', e: 'curioso', c1: 'ciano', c2: 'verde'}], fim: {w: 'predict', txt: 'NEXT VIDEO = ???'}}},
	{cap: 1, texto: "Your goal is to make the value of subscribing obvious. When someone lands on your channel, they should instantly understand what they will get, and who it is for.", destaque: ["value", "obvious", "instantly", "who"], v: {t: 'cards', ic: 'alvo', titulo: 'MAKE IT OBVIOUS', itens: [{w: 'value', txt: 'the value of subscribing', cor: 'verde'}, {w: 'get', txt: 'what they will get', cor: 'azul'}, {w: 'who', txt: 'who it is for', d: true}]}},
	{cap: 1, texto: "There are three main reasons people hit subscribe. They learned something useful. They were entertained. Or they felt connected to you as a person.", destaque: ["three", "learned", "entertained", "connected"], v: {t: 'icones', titulo: '3 REASONS TO SUBSCRIBE', itens: [{w: 'learned', ic: 'lampada', txt: 'learned'}, {w: 'entertained', ic: 'risada', txt: 'entertained'}, {w: 'connected', ic: 'coracao', txt: 'connected'}]}},
	{cap: 1, texto: "The best channels usually combine at least two of them. Useful and fun. Fun and personal. That combination is what makes people want to stay.", destaque: ["combine", "Useful", "fun", "personal", "stay"], v: {t: 'venn', ws: ['Useful', 'fun', 'personal'], rotulos: ['USEFUL', 'FUN', 'PERSONAL'], centro: {w: 'combination', txt: 'STAY'}}},

	// ---------- 2 NICHE ----------
	{cap: 2, texto: "Chapter two: pick your lane. You have probably heard that you need a niche. But a niche is not just a topic. It is a topic for a specific audience.", destaque: ["lane", "niche", "topic", "audience"], v: {t: 'capitulo', fim: {w: 'audience', ic: 'pessoa', txt: 'topic + audience = niche'}}},
	{cap: 2, texto: "Cooking is a topic. Quick dinners for busy parents is a niche. Fitness is a topic. Home workouts for beginners over forty is a niche.", destaque: ["topic", "Quick", "Fitness", "Home"], v: {t: 'pares', ca: 'TOPIC', cb: 'NICHE', itens: [{wa: 'Cooking', a: 'Cooking', wb: 'Quick', b: 'Quick dinners for busy parents'}, {wa: 'Fitness', a: 'Fitness', wb: 'Home', b: 'Home workouts, beginners 40+'}]}},
	{cap: 2, texto: "A good niche sits right where three things meet: what you enjoy, what you know, and what people are actively looking for.", destaque: ["three", "enjoy", "know", "looking"], v: {t: 'venn', ws: ['enjoy', 'know', 'looking'], rotulos: ['YOU ENJOY', 'YOU KNOW', 'PEOPLE WANT'], centro: {w: 'looking', txt: 'NICHE', atraso: 25}}},
	{cap: 2, texto: "If you only follow your passion, you might make videos nobody searches for. If you only follow demand, you will burn out in a few months.", destaque: ["passion", "nobody", "demand", "burn"], v: {t: 'versus', a: {w: 'passion', txt: 'ONLY PASSION', sub: 'nobody searches for it', ic: 'xis'}, b: {w: 'demand', txt: 'ONLY DEMAND', sub: 'burnout in a few months', ic: 'xis'}, cor: 'vermelho'}},
	{cap: 2, texto: "Do not worry about choosing the perfect niche forever. Start narrow, so YouTube and viewers understand you. You can always expand once you have an audience.", destaque: ["perfect", "narrow", "understand", "expand"], v: {t: 'cards', ic: 'alvo', titulo: 'START NARROW', itens: [{w: 'perfect', txt: 'no "perfect forever" niche', ok: false}, {w: 'narrow', txt: 'start narrow', ok: true}, {w: 'understand', txt: 'be easy to understand', ok: true}, {w: 'expand', txt: 'expand later', d: true, ok: true}]}},
	{cap: 2, texto: "A simple test: can you describe your channel in one sentence? I help this kind of person do this kind of thing. If you cannot, viewers cannot either.", destaque: ["test", "sentence", "help", "cannot"], v: {t: 'texto', linhas: [{txt: 'THE ONE SENTENCE TEST', w: 'sentence', cor: 'cinza'}, {txt: 'I HELP [ WHO ]', w: 'help', cor: 'amarelo'}, {txt: 'DO [ WHAT ]', w: 'thing', cor: 'amarelo'}]}},
	{cap: 2, texto: "Then write down twenty video ideas inside that niche. If you struggle to find twenty, the niche is too small. If you could list two hundred, it might be too broad.", destaque: ["twenty", "small", "hundred", "broad"], v: {t: 'grade', w: 'write', n: 20, wp: 'small', wb: 'broad', rotulo: '20 IDEAS?'}},

	// ---------- 3 CHANNEL PAGE ----------
	{cap: 3, texto: "Chapter three: your channel page. When viewers like a video, many of them tap your name to check out the channel. This is your shop window.", destaque: ["page", "name", "window"], v: {t: 'capitulo', fim: {w: 'window', ic: 'olho', txt: 'your shop window'}}},
	{cap: 3, texto: "In a few seconds, they decide if this channel is worth following. So your banner should say what the channel is about, and how often you upload.", destaque: ["seconds", "banner", "about", "often"], v: {t: 'canal', foco: 'banner', ws: ['banner', 'about', 'often']}},
	{cap: 3, texto: "Your profile picture should be simple and recognizable, even at a tiny size. A clear face or a bold logo works better than a detailed image.", destaque: ["picture", "tiny", "face", "logo", "detailed"], v: {t: 'canal', foco: 'avatar', ws: ['picture', 'face', 'detailed']}},
	{cap: 3, texto: "Add a channel trailer for people who are not subscribed yet. Keep it short: who you are, what you make, and why they should subscribe.", destaque: ["trailer", "short", "who", "why"], v: {t: 'canal', foco: 'trailer', ws: ['trailer', 'who', 'make', 'why']}},
	{cap: 3, texto: "Then organize your best videos into playlists and sections on your home tab. A visitor should see your strongest content first, not your oldest experiment.", destaque: ["playlists", "sections", "strongest", "oldest"], v: {t: 'canal', foco: 'playlists', ws: ['playlists', 'strongest', 'oldest']}},
	{cap: 3, texto: "Use the same visual style in your thumbnails too. When people scroll through your videos, the channel should look like a series, not a random collection.", destaque: ["same", "style", "series", "random"], v: {t: 'estilo', wa: 'random', wb: 'series'}},
	{cap: 3, texto: "Your description and links matter as well. Write a short description with the words people would search for, and link your other social profiles.", destaque: ["description", "search", "link"], v: {t: 'cards', ic: 'balao', titulo: 'ABOUT SECTION', itens: [{w: 'short', txt: 'short description', cor: 'azul'}, {w: 'search', txt: 'words people search for', cor: 'amarelo'}, {w: 'social', txt: 'links to your socials', cor: 'verde'}]}},

	// ---------- 4 VIDEOS THAT EARN SUBS ----------
	{cap: 4, texto: "Chapter four: videos that earn subscribers. Not every video brings subscribers. Some get lots of views but almost no new followers. Others do the opposite.", destaque: ["earn", "views", "followers", "opposite"], v: {t: 'capitulo', fim: {w: 'opposite', ic: 'grafico', txt: 'views ≠ subscribers'}}},
	{cap: 4, texto: "In YouTube Studio, look at subscribers gained for each video. Then divide by the views. That gives you a simple conversion rate for every upload.", destaque: ["subscribers", "divide", "conversion"], v: {t: 'conversao', ws: ['subscribers', 'divide', 'conversion'], views: '5,000', subs: '100', pct: '2%'}},
	{cap: 4, texto: "You will often find that your best converting videos are not your most viewed ones. They are the ones that promised a clear benefit, and delivered it.", destaque: ["converting", "viewed", "benefit", "delivered"], v: {t: 'tabela', w: 'converting', wd: 'benefit', titulo: 'SUBSCRIBERS PER 1,000 VIEWS', linhas: [['Funny fail compilation', '82K', '1.1'], ['My studio tour', '12K', '3.4'], ['Complete beginner guide', '9K', '14.8'], ['Reacting to a trend', '41K', '0.9']], destaque: 2}},
	{cap: 4, texto: "The biggest driver of subscriptions is binge potential. If someone finishes one video and immediately wants another, they are very likely to subscribe.", destaque: ["binge", "finishes", "another", "subscribe"], v: {t: 'playlist', w: 'finishes', w2: 'subscribe'}},
	{cap: 4, texto: "So build videos that connect to each other. Make series, make part two, and mention related videos naturally while you talk.", destaque: ["connect", "series", "two", "related"], v: {t: 'serie', w: 'series', w2: 'related'}},
	{cap: 4, texto: "Another powerful format is the complete guide. A long, useful video that solves a big problem is something people save, share, and come back to.", destaque: ["complete", "guide", "save", "share", "back"], v: {t: 'icones', titulo: 'THE COMPLETE GUIDE', itens: [{w: 'save', ic: 'estrela', txt: 'saved'}, {w: 'share', ic: 'compartilhar', txt: 'shared'}, {w: 'back', ic: 'relogio', txt: 'rewatched'}]}},
	{cap: 4, texto: "Be careful with videos that only chase trends. A trend can bring a spike of views, but those viewers often came for the trend, not for you.", destaque: ["chase", "trends", "spike", "you"], v: {t: 'curvas', modo: 'trend', w: 'spike', wm: 'came', rotulo: 'they came for the TREND'}},
	{cap: 4, texto: "Trends are fine as a door into your channel. Just make sure the video still fits your niche, so new viewers find more of what they liked.", destaque: ["door", "fits", "niche", "liked"], v: {t: 'cards', ic: 'presente', titulo: 'TRENDS, THE SMART WAY', itens: [{w: 'door', txt: 'a trend = a door in', cor: 'azul'}, {w: 'fits', txt: 'still fits your niche', ok: true}, {w: 'liked', txt: 'more of what they liked', d: true, ok: true}]}},

	// ---------- 5 HOW TO ASK ----------
	{cap: 5, texto: "Chapter five: how to ask people to subscribe. Yes, you should ask. People forget, and a simple reminder at the right time really works.", destaque: ["ask", "forget", "right", "works"], v: {t: 'capitulo', fim: {w: 'right', ic: 'sino', txt: 'ask at the RIGHT time'}}},
	{cap: 5, texto: "The wrong time is the first ten seconds. Please subscribe before I even start. The viewer does not know you yet, so the request feels empty.", destaque: ["wrong", "first", "know", "empty"], v: {t: 'pedido', modo: 'cedo', w: 'first', w2: 'empty'}},
	{cap: 5, texto: "The right time is right after you deliver value. You just solved a problem, or made them laugh. That is when they are thinking, this channel is good.", destaque: ["right", "value", "solved", "good"], v: {t: 'pedido', modo: 'certo', w: 'after', w2: 'good'}},
	{cap: 5, texto: "And give them a reason. Do not just say subscribe. Say what they will get. For example: I post a new editing tutorial every Thursday, so subscribe to catch the next one.", destaque: ["reason", "get", "Thursday", "next"], v: {t: 'versus', a: {w: 'just', txt: '"SUBSCRIBE!"', sub: 'no reason to', ic: 'xis'}, b: {w: 'example', txt: '"NEW TUTORIAL EVERY THU"', sub: 'a clear reason', ic: 'check'}}},
	{cap: 5, texto: "You can also point to the next video in an end screen. A viewer who watches two of your videos is far more likely to subscribe than one who watches just one.", destaque: ["next", "end", "two", "likely"], v: {t: 'telafinal', w: 'next'}},
	{cap: 5, texto: "Turn on the video watermark in YouTube Studio as well. It adds a small subscribe button to your videos, so viewers on a computer can subscribe without leaving.", destaque: ["watermark", "button", "computer", "leaving"], v: {t: 'marca', w: 'watermark', w2: 'button'}},

	// ---------- 6 SEARCH ----------
	{cap: 6, texto: "Chapter six: start with search. When your channel is small, YouTube has little data about your audience, so the home page rarely recommends you at first.", destaque: ["search", "small", "data", "rarely"], v: {t: 'capitulo', fim: {w: 'search', ic: 'lupa', txt: 'search first'}}},
	{cap: 6, texto: "But search works differently. When someone types a question, YouTube looks for the best answer, even if it comes from a tiny channel.", destaque: ["differently", "question", "answer", "tiny"], v: {t: 'busca', consulta: 'how to edit on capcut', w: 'types', ws: 'answer', sugestoes: ['how to edit on capcut for beginners', 'how to edit on capcut pc', 'how to edit on capcut smooth transitions', 'how to edit on capcut like a pro'], selo: 'BEST ANSWER WINS'}},
	{cap: 6, texto: "Searchable videos keep bringing views for months, or even years. That is why people call them evergreen. Each one is a little machine that keeps finding new subscribers.", destaque: ["months", "years", "evergreen", "machine"], v: {t: 'curvas', modo: 'evergreen', w: 'months', wm: 'evergreen', rotulo: 'EVERGREEN: views for years'}},
	{cap: 6, texto: "To find searchable topics, write down the exact questions beginners in your niche ask. How to, why does, what is the best, and versus comparisons.", destaque: ["questions", "How", "why", "versus"], v: {t: 'formulas', itens: [{w: 'How', rot: 'HOW TO', ex: 'How to edit on CapCut', th: 'HOW TO'}, {w: 'why', rot: 'WHY', ex: 'Why does my video look blurry?', th: 'WHY?'}, {w: 'versus', rot: 'VERSUS', ex: 'CapCut vs. Premiere', th: 'A vs B'}]}},
	{cap: 6, texto: "Put the main question in your title, say it out loud early in the video, and answer it clearly. That helps YouTube understand exactly what your video is about.", destaque: ["title", "loud", "clearly", "understand"], v: {t: 'cards', ic: 'lupa', titulo: 'MAKE IT SEARCHABLE', itens: [{w: 'title', txt: 'the question in the title', ok: true}, {w: 'loud', txt: 'say it out loud, early', ok: true}, {w: 'clearly', txt: 'answer it clearly', ok: true}]}},
	{cap: 6, texto: "A good mix for a small channel is mostly searchable videos, plus a few broader ideas that could get recommended. Search builds the base, and browse brings the spikes.", destaque: ["mix", "searchable", "broader", "base", "spikes"], v: {t: 'mix', wa: 'searchable', wb: 'broader', wc: 'base', a: 'SEARCH', b: 'BROWSE', pa: 70}},

	// ---------- 7 COMMUNITY ----------
	{cap: 7, texto: "Chapter seven: build a community. Subscribers stick around when they feel like they know you, and that they are part of something.", destaque: ["community", "know", "part"], v: {t: 'capitulo', fim: {w: 'part', ic: 'pessoa', txt: 'make them part of it'}}},
	{cap: 7, texto: "Reply to comments, and pin a good one. End your video with a question that people actually want to answer, not just leave a comment below.", destaque: ["Reply", "pin", "question", "answer"], v: {t: 'comunidade', w: 'Reply', w2: 'question'}},
	{cap: 7, texto: "Use community posts when they are available on your channel. Polls, behind the scenes photos, and previews of the next video keep you present between uploads.", destaque: ["posts", "Polls", "behind", "previews"], v: {t: 'post', w: 'posts', ws: ['Polls', 'behind', 'previews']}},
	{cap: 7, texto: "Small collaborations work too. Find a creator at a similar size, in a related niche, and make something together. Each of you meets an audience that already trusts the other.", destaque: ["collaborations", "similar", "together", "trusts"], v: {t: 'collab', w: 'similar', w2: 'together', w3: 'trusts'}},
	{cap: 7, texto: "Avoid sub for sub groups. Those subscribers never watch your videos, so they do nothing for your growth, and that kind of fake engagement can break YouTube's rules.", destaque: ["Avoid", "never", "nothing", "rules"], v: {t: 'texto', linhas: [{txt: 'SUB FOR SUB', w: 'Avoid', risca: 'never', cor: 'vermelho'}, {txt: 'NEVER WATCH = NO GROWTH', w: 'nothing'}, {txt: 'FAKE ENGAGEMENT ✗', w: 'rules', cor: 'vermelho'}]}},
	{cap: 7, texto: "Real community grows slowly, one conversation at a time. But it is what turns a viewer into a fan who shares your videos for you.", destaque: ["slowly", "conversation", "viewer", "fan", "shares"], v: {t: 'escada', ws: ['conversation', 'viewer', 'fan'], rot: ['TALK', 'VIEWER', 'FAN'], sub: ['', '', ''], w: 'shares', fimTxt: 'THEY SHARE FOR YOU', ic: 'coracao'}},

	// ---------- 8 SHORTS ----------
	{cap: 8, texto: "Chapter eight: Shorts that convert. Shorts can bring a lot of views very fast. But many creators notice those views rarely turn into subscribers.", destaque: ["Shorts", "fast", "rarely", "subscribers"], v: {t: 'capitulo', fim: {w: 'rarely', ic: 'raio', txt: 'fast views ≠ subscribers'}}},
	{cap: 8, texto: "That usually happens when the Short has nothing to do with the main channel. Someone enjoys a random funny clip, and then finds tutorials they never asked for.", destaque: ["nothing", "random", "tutorials", "never"], v: {t: 'pares', ca: 'THEY WATCHED', cb: 'THEY FOUND', ok: false, itens: [{wa: 'random', a: 'A random funny clip', wb: 'tutorials', b: '40-minute editing tutorials'}]}},
	{cap: 8, texto: "The fix is to make Shorts that feel like a trailer for your long videos. Same topic, same style, same promise, just shorter.", destaque: ["trailer", "topic", "style", "shorter"], v: {t: 'shorts', w: 'trailer', w2: 'shorter'}},
	{cap: 8, texto: "A great Short teaches one quick idea, or shows one surprising result, and makes people curious about the full version.", destaque: ["quick", "surprising", "curious", "full"], v: {t: 'cards', ic: 'raio', titulo: 'A SHORT THAT CONVERTS', itens: [{w: 'quick', txt: 'one quick idea', cor: 'amarelo'}, {w: 'surprising', txt: 'one surprising result', cor: 'rosa'}, {w: 'curious', txt: 'curious for the full version', d: true}]}},
	{cap: 8, texto: "You can link a related video directly from your Short. Use it, so people who enjoyed the Short have an easy next step into your long content.", destaque: ["link", "related", "next", "long"], v: {t: 'pares', ca: 'SHORT', cb: 'LINKED VIDEO', ok: true, itens: [{wa: 'link', a: '0:45 quick tip', wb: 'next', b: 'the full 12-minute guide'}]}},
	{cap: 8, texto: "Then track it in Studio. Check how many subscribers each Short brings, not only how many views. A Short with fewer views but more subscribers is the real winner.", destaque: ["track", "subscribers", "fewer", "winner"], v: {t: 'tabela', w: 'track', wd: 'fewer', titulo: 'SHORTS · SUBSCRIBERS GAINED', colunas: ['SHORT', 'VIEWS', 'SUBS'], linhas: [['Funny dog edit', '1.4M', '120'], ['CapCut trick in 30s', '96K', '840'], ['Day in my life', '210K', '95']], destaque: 1}},

	// ---------- 9 MISTAKES ----------
	{cap: 9, texto: "Chapter nine: the mistakes that keep channels stuck. Mistake number one: quitting too early. Most channels that grow had months of slow progress before anything worked.", destaque: ["stuck", "quitting", "early", "months"], v: {t: 'capitulo', fim: {w: 'quitting', ic: 'xis', txt: '#1 quitting too early'}}},
	{cap: 9, texto: "Growth on YouTube is not a straight line. It looks flat for a long time, and then one video finds its audience, and everything speeds up.", destaque: ["straight", "flat", "one", "speeds"], v: {t: 'grafico', w: 'speeds', rotulo: 'one video clicks'}},
	{cap: 9, texto: "Mistake number two: copying big creators. Their style works because people already know them. A small channel needs to be clearer, faster, and more specific.", destaque: ["two", "copying", "know", "clearer", "specific"], v: {t: 'versus', a: {w: 'copying', txt: 'COPY BIG CREATORS', sub: 'works only when people know you', ic: 'xis'}, b: {w: 'clearer', txt: 'CLEARER + FASTER', sub: 'and more specific', ic: 'check'}}},
	{cap: 9, texto: "Mistake number three: changing everything after every video. One weak upload is not a signal. Look for patterns across five or ten videos before changing direction.", destaque: ["three", "everything", "weak", "patterns"], v: {t: 'texto', linhas: [{txt: 'CHANGING EVERYTHING', w: 'changing', risca: 'weak', cor: 'cinza'}, {txt: '1 WEAK VIDEO = NOISE', w: 'signal', cor: 'vermelho'}, {txt: '5–10 VIDEOS = A PATTERN', w: 'patterns', cor: 'verde'}]}},
	{cap: 9, texto: "Mistake number four: ignoring the people you already have. Your first one hundred subscribers are gold. Talk to them, learn from them, and make videos for them.", destaque: ["four", "ignoring", "hundred", "gold"], v: {t: 'comentarios', ws: ['ignoring', 'hundred', 'Talk', 'learn'], itens: ['Been here since video 3!', 'Can you do one on color grading?', 'This helped me so much', 'What mic do you use?'], fim: {w: 'gold', txt: 'your first 100 = GOLD'}}},
	{cap: 9, texto: "And mistake number five: bad audio. People forgive a simple camera, but they click away fast when the sound is hard to understand.", destaque: ["five", "audio", "forgive", "away"], v: {t: 'versus', a: {w: 'camera', txt: 'SIMPLE CAMERA', sub: 'people forgive it', ic: 'check'}, b: {w: 'away', txt: 'BAD AUDIO', sub: 'they click away', ic: 'xis'}, corA: 'verde', corB: 'vermelho'}},

	// ---------- 10 RECAP ----------
	{cap: 10, texto: "So let's recap. People subscribe for future value, so make it obvious what your channel offers, and who it is for.", destaque: ["recap", "future", "obvious", "who"], v: {t: 'checklist', titulo: 'WHY THEY SUBSCRIBE', ws: ['future', 'obvious', 'who'], itens: ['They expect future value', 'Make the value obvious', 'Say who it is for']}},
	{cap: 10, texto: "Pick a focused niche, polish your channel page, and make videos that lead into each other, like series and complete guides.", destaque: ["niche", "page", "series", "guides"], v: {t: 'checklist', titulo: 'BUILD THE CHANNEL', ws: ['niche', 'page', 'series'], itens: ['A focused niche', 'A polished channel page', 'Series + complete guides']}},
	{cap: 10, texto: "Ask for the subscribe after you deliver value, and give a reason. Start with searchable videos, then add broader ideas.", destaque: ["after", "reason", "searchable", "broader"], v: {t: 'checklist', titulo: 'GET THE SUBSCRIBE', ws: ['after', 'reason', 'searchable'], itens: ['Ask after delivering value', 'Give them a reason', 'Searchable videos first']}},
	{cap: 10, texto: "Build a real community, use Shorts as trailers, and judge every video by the subscribers it brings, not just the views.", destaque: ["community", "trailers", "judge", "subscribers"], v: {t: 'checklist', titulo: 'KEEP GROWING', ws: ['community', 'trailers', 'judge'], itens: ['A real community', 'Shorts as trailers', 'Track subscribers per video']}},
	{cap: 10, texto: "Your first thousand subscribers are the hardest. After that, every new video has people waiting for it. And that changes everything.", destaque: ["thousand", "hardest", "waiting", "everything"], v: {t: 'meta', w: 'thousand', ate: 1000, rotulo: 'people waiting for your next video', wr: 'waiting', festa: true}},
	{cap: 10, texto: "Now tell me in the comments: how many subscribers does your channel have right now? Let's see where everyone is starting from.", destaque: ["comments", "subscribers", "starting"], v: {t: 'pergunta', w: 'comments', titulo: 'HOW MANY SUBSCRIBERS DO YOU HAVE?', resposta: 'Starting from 214 subscribers!'}},
	{cap: 10, texto: "If this helped you, subscribe, and if you want more views on every video, watch the next one on your screen. It explains how the algorithm decides what to recommend. See you there!", destaque: ["subscribe", "views", "next", "algorithm"], v: {t: 'cta', ws: ['helped', 'subscribe', 'next'], prox: {txt: 'NOT LUCK', titulo: 'How to get more views on YouTube'}}},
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
