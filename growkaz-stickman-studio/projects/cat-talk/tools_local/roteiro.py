# Roteiro "How You Should Be Talking to Your Cat (So They Understand)" (~15 min)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
H = lambda pose='sitBack', expr='smile': {'pose': pose, 'expr': expr}
C = lambda mode='floor', pose='sit', expr='open': {'mode': mode, 'pose': pose, 'expr': expr}
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
BARS = lambda rows, w=None: {'tpl': 'data', 'kind': 'bars', 'rows': rows, 'w': w}
CH = lambda n, s, st, **k: dict({'tpl': 'chapter', 'n': n, 'str': s, 'set': st, 'kicker': f'RULE #{n}'}, **k)
W = lambda pose='walk', **k: dict({'tpl': 'wild', 'cat': {'pose': pose}}, **k)
LAB = lambda **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
VS = lambda l, r, w, **k: BP('versus', l=l, r=r, w=w, **k)
LAP = lambda **k: R(human=H('sitBack', 'happy'), cat=C('lap', 'loaf', 'happy'), fx='hearts', **k)

# ---- 0: COLD OPEN ----
t(0, "You say good morning to your cat. You tell it about your day. You ask it why it knocked your plant off the table. And your cat just stares back at you.",
  R(human=H('sitBack', 'smile'), cat=C('floor', 'sit', 'stare'), cam='push'),
  {'tpl': 'table', 'obj': 'plant', 'cat': 'swat', 'push': 'knocked', 'fall': True, 'cam': 'push'},
  CF('stare'))
t(0, "So does your cat actually understand anything you say? Or are you just talking to a very fluffy wall?",
  BF('confused'),
  CF('smug'))
t(0, "The answer is surprising. Scientists have tested this with voice recordings, hidden cameras, and some very clever experiments. And it turns out your cat understands a lot more than it lets on.",
  LAB(cam='left'),
  CARDS([['VOICE RECORDINGS', 'recordings'], ['HIDDEN CAMERAS', 'cameras'], ['CLEVER EXPERIMENTS', 'experiments']], 'THE RESEARCH'),
  CF('smug'))
t(0, "But cats don't understand us the way we think. They don't care much about your exact words. They care about how you say them, how you look at them, and how you move.",
  CARDS([['HOW YOU SAY IT', 'say'], ['HOW YOU LOOK AT THEM', 'look'], ['HOW YOU MOVE', 'move']], 'WHAT CATS NOTICE'),
  CF('open'))
t(0, "Today, we're looking at how you should be talking to your cat, so they actually understand you. Seven rules, all backed by science.",
  {'tpl': 'title', 'lines': ['HOW TO TALK', 'TO YOUR CAT'], 'sub': 'SO THEY UNDERSTAND'})
t(0, "Quick note before we start: every cat is different. Some are chatty, some are shy, and some were never handled much as kittens. So think of these rules as a starting point, and watch how your own cat responds.",
  CF('open'),
  R(human=H('sitBack', 'smile'), cat=C('floor', 'loaf', 'open'), cam='push'))
t(0, "And by the end, you'll also know how to understand what your cat is saying back to you.",
  CF('happy'),
  LAP(cam='push'))

# ---- 1: YOUR CAT KNOWS YOUR VOICE ----
t(1, "Rule number one: your cat already knows your voice, so use it.",
  CH(1, 'YOUR CAT KNOWS YOUR VOICE', 'living'))
t(1, "In 2013, two researchers in Tokyo, Atsuko Saito and Kazutaka Shinozuka, visited cats in their own homes. They played recordings of people calling the cat's name. Some of the voices belonged to strangers, and one belonged to the cat's owner.",
  LAB(cam='push'),
  CARDS([['STRANGER', 'strangers'], ['STRANGER', 'and'], ['THE OWNER', 'owner']], 'SAITO & SHINOZUKA, 2013'))
t(1, "When the strangers called, the cats got bored pretty quickly. But when the owner's voice came on, the cats reacted more. Their ears turned. Their heads moved toward the sound.",
  CF('sleepy'),
  CF('wide', fx='freeze'),
  BP('earRadar', w='ears'))
t(1, "So yes, your cat can pick your voice out of a crowd. But here's the funny part. Most cats didn't get up and walk over. They just moved their ears and their heads.",
  R(human=H('sitBack', 'confused'), cat=C('floor', 'loaf', 'smug'), cam='push'),
  CF('smug'))
t(1, "The researchers had an idea about why. Dogs were bred for thousands of years to follow human commands. Cats mostly moved in with us on their own, hunting mice around our farms and grain stores. Nobody ever needed a cat to come when called.",
  W('crouch', mouse=True),
  CARDS([['DOGS: BRED TO OBEY', 'Dogs'], ['CATS: MOVED IN ON THEIR OWN', 'Cats']], 'WHY CATS DON\'T COME'))
t(1, "So your cat hears you just fine. It simply decides for itself whether you're worth getting up for.",
  CF('smug'),
  BF('smile'))
t(1, "And your cat knows its own name too. In 2019, the same team showed that cats can tell their name apart from other similar sounding words, even when a stranger says it.",
  LAB(cam='left'),
  CF('wide'))
t(1, "A later study, in 2022, found that cats living with other cats even learn the names of their furry roommates.",
  CARDS([['THEIR OWN NAME', 'learn'], ["THEIR ROOMMATES' NAMES", 'roommates']], 'CATS KNOW...'),
  CF('open'))
t(1, "In that study, cats heard the name of a cat they lived with, and then saw a face on a screen. When the face didn't match the name, they stared longer, as if something didn't add up.",
  LAB(cam='push'),
  CF('wide'))
t(1, "So here's how to use this. Say your cat's name in a calm, friendly voice, and follow it with something good. A treat, a play session, or some gentle attention.",
  R(human=H('kneel', 'smile'), cat=C('floor', 'sit', 'happy'), cam='push'),
  {'tpl': 'insert', 'kind': 'bowl'})
t(1, "And never use its name right before something bad, like a scolding or being stuffed into a carrier. If the name predicts trouble, your cat will learn to ignore it.",
  CARDS([['NAME + SCOLDING', 'scolding'], ['= A NAME TO IGNORE', 'ignore']], 'CAREFUL'),
  BF('worried'))

# ---- 2: USE YOUR CAT VOICE ----
t(1, "Also, try to keep one main name. A lot of us call our cats ten different nicknames. That's fine for fun, but use the real name, in the same tone, when you actually want your cat's attention.",
  BF('smile'),
  CF('smug'))
t(2, "Rule number two: use your cat voice.",
  CH(2, 'USE YOUR CAT VOICE', 'living'))
t(2, "You know the one. Higher, softer, a little sing song. The voice most people use with babies. A lot of people feel silly doing it. But science says your cat actually responds to it.",
  BF('smile'),
  BP('voicePitch', w='Higher'))
t(2, "In 2022, a team at Paris Nanterre University recorded owners talking in two different ways. Once in their normal adult voice, and once in the high pitched voice they used for their cat.",
  LAB(cam='push'),
  CARDS([['NORMAL ADULT VOICE', 'normal'], ['CAT VOICE', 'pitched']], 'DE MOUZON ET AL., 2022'))
t(2, "When the owner switched to the cat voice, the cats reacted. They moved their ears, turned their heads, and changed what they were doing. With the normal adult voice, they mostly ignored it.",
  CF('wide'),
  R(human=H('sitBack', 'smile'), cat=C('floor', 'sit', 'wide'), cam='pushClose'))
t(2, "But here's the twist. When a stranger used the exact same cat voice, the cats didn't care at all. It only worked when it came from their own human.",
  BF('surprised'),
  CF('smug'))
t(2, "The researchers think each cat learns that this special voice means it's being talked to. Not the TV. Not a phone call. Them.",
  CARDS([['NOT THE TV', 'TV'], ['NOT A PHONE CALL', 'phone'], ['THEM!', 'Them']], 'YOUR CAT VOICE MEANS...'))
t(2, "That also explains why cats seem to tune out so much human talk. In a busy home, most words aren't meant for them. Your cat voice is the signal that says: this one's for you.",
  R(set='office', human=H('sitBack', 'neutral'), cat=C('floor', 'loaf', 'sleepy'), cam='push'),
  CF('sleepy'))
t(2, "There's another reason a soft, higher voice works. Cats hear much higher sounds than we do, up to around sixty four kilohertz. And loud, deep, booming voices can sound like a threat.",
  BARS([['YOU', 0.31, '~20 kHz'], ['YOUR CAT', 1.0, '~64 kHz']], w='sixty'),
  BF('angry'),
  CF('wide'))
t(2, "And watch your tone, not just your pitch. A calm, slow rhythm tends to relax cats, while fast, sharp sounds can put them on alert. Even a loud shush may sound a little like a hiss to your cat.",
  CF('wide'),
  R(human=H('sitBack', 'smile'), cat=C('floor', 'loaf', 'sleepy'), cam='push'))
t(2, "So skip the shouting. Keep your voice soft, warm, and a little higher than normal. You're not being silly. You're speaking their dialect.",
  LAP(cam='pushClose'),
  CF('happy'))

# ---- 3: TALK WITH YOUR EYES ----
t(2, "And talk to your cat often. Say hello when you come home. Narrate what you're doing. The more your cat hears your cat voice paired with good moments, the more meaning it carries.",
  R(human=H('stand', 'happy'), cat=C('floor', 'walk', 'happy'), cam='push'),
  CF('happy'))
t(3, "Rule number three: talk with your eyes.",
  CH(3, 'TALK WITH YOUR EYES', 'bedroom'))
t(3, "To a cat, a long, direct stare can feel like a challenge. Between cats, a hard stare is how a tense standoff begins. So if you gaze at your cat to show love, it may read it very differently.",
  CF('stare', fx='freeze'),
  VS('"I LOVE YOU"', '"A CHALLENGE"', 'challenge', pose='sit'))
t(3, "Instead, try the slow blink. Look at your cat with soft, relaxed eyes. Then slowly close them for a second or two, and open them again.",
  BP('blinkEyes'),
  CF('blink'))
t(3, "In 2020, psychologists at the University of Sussex put this to the test. When owners slow blinked at their cats, the cats were more likely to slow blink back.",
  LAB(cam='push'),
  CF('blink'))
t(3, "Then a researcher who had never met the cats tried it. After a slow blink, the cats were more likely to approach this total stranger, compared to when the stranger just sat there with a neutral face.",
  R(human=H('kneel', 'smile'), cat=C('floor', 'walk', 'happy'), cam='push'),
  CF('happy'))
t(3, "Nobody knows exactly how the slow blink started. One idea is that closing your eyes in front of someone shows you're relaxed and not a threat. Some people call it a cat kiss.",
  BP('blinkEyes'),
  LAP(cam='push'))
t(3, "Cats also read your face. A 2016 study found that cats were more likely to show positive behaviors when their owner was smiling than when the owner was frowning.",
  BF('smile'),
  BF('angry'))
t(3, "And a study in 2020 found that cats can match happy and angry human faces with happy and angry voices. Your cat is reading your mood, not just your words.",
  CF('open'),
  CARDS([['HAPPY FACE + HAPPY VOICE', 'happy'], ['ANGRY FACE + ANGRY VOICE', 'angry']], 'QUARANTA ET AL., 2020'))
t(3, "So when you talk to your cat, let your face do some of the talking. Soft eyes, a slow blink, and a relaxed smile.",
  R(set='bedroom', human=H('sitBack', 'happy'), cat=C('bedFoot', 'loaf', 'blink'), cam='push'),
  CF('blink', 'bedroom'))

# ---- 4: TALK WITH YOUR BODY ----
t(3, "Here's how to practice. Sit a few feet away while your cat is calm. Catch its eye, give it a slow blink, then look slightly away. Don't force it. If your cat blinks back, congratulations: you just had a real conversation.",
  R(human=H('sitBack', 'smile'), cat=C('floor', 'loaf', 'blink'), cam='push'),
  CF('blink'))
t(4, "Rule number four: your body is talking louder than your words.",
  CH(4, 'TALK WITH YOUR BODY', 'living'))
t(4, "Imagine a giant walking toward you, fast, arms reaching down. That's what a standing human can look like to a cat. So when you say hello, get low. Crouch down, turn a little sideways, and let your cat come to you.",
  R(human=H('stand', 'neutral'), cat=C('floor', 'crouch', 'wide'), cam='pull'),
  R(human=H('kneel', 'smile'), cat=C('floor', 'walk', 'happy'), cam='push'))
t(4, "Timing matters too. A cat that's eating, sleeping, or using the litter box isn't in the mood for a chat. Pick calm moments, like after a meal or a play session.",
  {'tpl': 'insert', 'kind': 'bowl'},
  CF('sleepy'))
t(4, "Then offer one finger at nose height. To a cat, this is a bit like a handshake. Cats greet each other by touching noses, and a finger lets your cat sniff you and say hello in its own way.",
  R(human=H('kneel', 'smile'), cat=C('floor', 'sit', 'open'), cam='pushClose'),
  CF('open'))
t(4, "Watch the tail. A cat that walks toward you with its tail straight up is saying hello in a friendly way. Researchers studying groups of cats found that the tail up signal usually comes right before friendly contact, like rubbing and sniffing.",
  R(human=H('stand', 'smile'), cat=C('floor', 'walk', 'happy'), cam='push'),
  CARDS([['TAIL UP', 'up'], ['FRIENDLY HELLO', 'friendly'], ['RUBBING & SNIFFING', 'rubbing']], 'CAFAZZO & NATOLI, 2009'))
t(4, "And if your cat rubs its head on you, even better. It's marking you with its scent, and adding you to its group.",
  R(human=H('kneel', 'happy'), cat=C('floor', 'rub', 'happy'), fx='hearts', cam='pushClose'))
t(4, "Now the most important part: let your cat choose. In 2021, researchers tested a simple set of rules for meeting cats. Give the cat choice and control, pay close attention to its signals, and keep touch to the areas cats like best.",
  LAB(cam='left'),
  CARDS([['CHOICE', 'choice'], ['ATTENTION', 'attention'], ['TOUCH', 'touch']], 'HAYWOOD ET AL., 2021'))
t(4, "When people followed these rules, the cats were friendlier and showed fewer signs of conflict. In other words, the less you force it, the more your cat wants to be with you.",
  CF('happy'),
  LAP(cam='push'))
t(4, "And where you touch matters. Most cats prefer the cheeks, the chin, and the area around the ears. The belly and the base of the tail are risky zones, even when your cat rolls over and shows them to you.",
  BP('touchMap'),
  R(human=H('kneel', 'surprised'), cat=C('floor', 'belly', 'happy'), cam='push'))
t(4, "A cat lying belly up is usually saying I trust you, not please rub my belly. Big difference.",
  VS('"RUB MY BELLY"', '"I TRUST YOU"', 'trust', pose='sit'),
  CF('smug'))
t(4, "And always leave an exit. Make sure your cat can walk away whenever it wants. A cat that knows it can leave is much more likely to stay.",
  R(human=H('sitBack', 'smile'), cat=C('floor', 'walk', 'open'), cam='left'),
  CF('blink'))
t(4, "One more body tip: when your cat comes looking for attention, actually give it. A 2019 study found that cats spent more time near a person who was paying attention to them, by sitting on the floor and responding, than near a person who was ignoring them.",
  CARDS([['ATTENTIVE HUMAN', 'paying'], ['IGNORING HUMAN', 'ignoring']], 'VITALE & UDELL, 2019'),
  R(human=H('kneel', 'happy'), cat=C('floor', 'sit', 'happy'), cam='push'))

# ---- 5: TEACH THEM WORDS ----
t(5, "Rule number five: yes, you can teach your cat words.",
  CH(5, 'TEACH THEM WORDS', 'office'))
t(5, "Cats may be better at learning words than most people think. In 2024, Japanese researchers showed cats a picture on a screen while playing a made up word. After just two short rounds of about nine seconds each, the cats seemed to link the word to the picture.",
  LAB(cam='push'),
  CARDS([['A PICTURE', 'picture'], ['A MADE UP WORD', 'made'], ['~9 SECONDS', 'nine']], 'TAKAGI ET AL., 2024'))
t(5, "How could they tell? When the word and the picture were switched, the cats stared at the screen longer. A surprise reaction, as if they were thinking: wait, that's not right.",
  CF('wide', fx='freeze'),
  BF('surprised'))
t(5, "Your cat is already doing this at home. It knows the sound of the treat bag, the can opener, and the word dinner. It learned all of those without a single lesson.",
  {'tpl': 'insert', 'kind': 'bowl'},
  R(human=H('stand', 'smile'), cat=C('floor', 'sit', 'wide'), cam='push'))
t(5, "So pick a few simple words and use them the same way every time. One word for food. One word for treats. One word for play time. And say it right before the good thing happens.",
  CARDS([['"DINNER"', 'food'], ['"TREAT"', 'treats'], ['"PLAY"', 'play']], 'ONE WORD, ONE MEANING'))
t(5, "Consistency is everything. If dinner sometimes means food and sometimes means nothing, the word stops meaning anything at all.",
  BF('confused'),
  CF('smug'))
t(5, "And keep it short. Your cat won't follow a long sentence like, come here sweetie, it's time for your dinner now. One clear word, in the same tone every time, works much better.",
  BF('smile'),
  CF('smug'))
t(5, "Many cats can even learn tricks, like sit, high five, or come when called, with clicker training and tiny treats. Keep each session short, just a few minutes, and always end on a win.",
  R(human=H('kneel', 'smile'), cat=C('floor', 'sit', 'happy'), cam='push'),
  CF('happy'))
t(5, "Cats can even follow your finger. In 2005, a study in Hungary found that cats could follow a human's pointing gesture to find hidden food, about as well as dogs could.",
  CARDS([['CATS FOLLOW POINTING', 'pointing'], ['AS WELL AS DOGS', 'dogs']], 'MIKLOSI ET AL., 2005'),
  R(human=H('stand', 'smile'), cat=C('floor', 'walk', 'open'), cam='push'))
t(5, "So when you talk to your cat, use gestures too. Point to the toy. Pat the spot on the couch. Your cat is watching your hands as much as your mouth.",
  R(human=H('sitBack', 'smile'), cat=C('floor', 'sit', 'open'), cam='pushClose'),
  CF('open'))

# ---- 6: LISTEN BACK ----
t(6, "Rule number six: talking is only half of a conversation. You also have to listen.",
  CH(6, 'LISTEN BACK', 'living'))
t(6, "Here's something amazing. Adult cats almost never meow at each other. They talk with scent, body language, and the occasional hiss. The meow is mostly a kitten sound, a way of calling mom.",
  CF('open'),
  {'tpl': 'kittens', 'mode': 'nurse', 'cam': 'push'})
t(6, "But cats that live with people keep meowing as adults. And they meow at us. It seems cats figured out that humans are terrible with smells, but great at reacting to sounds.",
  R(human=H('sitBack', 'smile'), cat=C('floor', 'sit', 'open'), cam='push'),
  BF('smile'))
t(6, "One study even found that the meows of house cats sound more pleasant to human ears than the meows of their wild relatives. Over time, cats may have tuned their voices for us.",
  W('walk'),
  CARDS([['HOUSE CAT MEOW: SWEETER', 'house'], ['WILDCAT MEOW: HARSHER', 'wild']], 'NICASTRO, 2004'))
t(6, "Some cats also talk with chirps and trills. That little brrrp sound is usually a friendly greeting. It's the same kind of sound a mother cat uses to call her kittens to follow her.",
  {'tpl': 'kittens', 'mode': 'nurse', 'cam': 'pushClose'},
  CF('happy'))
t(6, "Some cats even hide a cry inside their purr. In 2009, researchers at the University of Sussex found that cats asking for food mix a high pitched, baby like sound into their purr. People find it urgent and hard to ignore.",
  BP('purrcry'),
  CF('smug'))
t(6, "And a purr doesn't always mean happy. Cats also purr when they're stressed, hurt, or giving birth. So always read the purr together with the rest of the body.",
  CF('sleepy'),
  BF('worried'))
t(6, "And every cat develops its own set of meows with its own human. A 2015 study found that people were not very good at guessing what an unfamiliar cat's meows meant. With their own cat, they did a little better.",
  R(human=H('sitBack', 'confused'), cat=C('floor', 'sit', 'open'), cam='push'),
  CF('open'))
t(6, "So pay attention. Notice the meow at the door, the meow at the bowl, the meow at bedtime. And answer it. When you respond to your cat's meows, you're building a little private language that only the two of you understand.",
  R(human=H('kneel', 'smile'), cat=C('floor', 'sit', 'happy'), cam='pushClose'),
  CF('happy'))
t(6, "Watch the rest of the body, too. Ears forward means curious. Ears flat or turned sideways means back off. A twitching or thrashing tail means your cat is getting annoyed. And kneading means your cat feels safe.",
  CARDS([['EARS FORWARD: CURIOUS', 'forward'], ['EARS FLAT: BACK OFF', 'flat'], ['TAIL THRASHING: ANNOYED', 'thrashing'], ['KNEADING: SAFE', 'kneading']], 'READ THE BODY'),
  {'tpl': 'kittens', 'mode': 'knead', 'cam': 'pushClose'})

# ---- 7: WHAT NOT TO DO ----
t(7, "Rule number seven: some ways of talking to your cat backfire. Here are the most common ones.",
  CH(7, 'WHAT NOT TO DO', 'bedroom'))
t(7, "Yelling and punishing. Cats don't connect a scolding with something they did minutes ago. They connect it with you. Shouting and squirt bottles mostly teach your cat that you're unpredictable and scary.",
  BF('angry'),
  BP('punish'),
  CF('wide'))
t(7, "Instead, redirect. If your cat scratches the couch, calmly move it to a scratching post, and reward it when it uses the right spot.",
  {'tpl': 'insert', 'kind': 'claws'},
  R(human=H('kneel', 'smile'), cat=C('floor', 'sit', 'happy'), cam='push'))
t(7, "Hands as toys. Wiggling your fingers for your cat to attack teaches it that hands are prey. Use a wand toy instead, so your hands always mean gentle things.",
  BF('worried'),
  R(human=H('sitBack', 'smile'), cat=C('floor', 'swat', 'wide'), cam='pushClose'))
t(7, "Chasing and grabbing. If your cat walks away, let it go. Following a cat that's leaving tells it that you don't listen. Letting it leave tells it that it's safe to come back.",
  R(human=H('stand', 'worried'), cat=C('floor', 'walk', 'smug'), cam='left'),
  CF('smug'))
t(7, "Petting for too long. Many bites happen when a cat has had enough and nobody noticed. Keep petting sessions short, take breaks, and let your cat ask for more.",
  BP('petMeter'),
  CF('wide'))
t(7, "Ignoring the warnings. If your cat hisses or growls, it's not being mean. It's communicating very clearly. Respect it, give it space, and it won't need to escalate to a bite.",
  CF('wide', fx='freeze'),
  BF('worried'))
t(7, "And a tense home. Loud music, slamming doors, and a voice that's always stressed can keep your cat on edge. Remember, cats pick up on how you feel. A calm home is the easiest thing for a cat to understand.",
  BF('worried'),
  R(human=H('sitBack', 'happy'), cat=C('lap', 'loaf', 'sleepy'), fx='zzz', cam='push'))

# ---- 8: RECAP ----
t(8, "None of this takes special training. Just a few small changes in how you speak, look, and move. So let's put it all together.",
  CF('open'))

t(8, "Use your cat's name for good things. Speak a little higher and softer. Blink slowly instead of staring. Get low, and let your cat choose. Teach a few simple words. Listen to every meow. And keep your home calm.",
  CARDS([['NAME = GOOD THINGS', 'name'], ['HIGHER & SOFTER', 'higher'], ['SLOW BLINK', 'Blink'], ['GET LOW, LET THEM CHOOSE', 'low'], ['SIMPLE WORDS', 'words'], ['LISTEN BACK', 'Listen'], ['STAY CALM', 'calm']], 'HOW TO TALK TO YOUR CAT'))
t(8, "Your cat may never answer you in words. But it's listening to everything else. Your voice, your face, your eyes, and the way you move.",
  CF('blink'),
  LAP(cam='push'))
t(8, "And when you start speaking its language, you'll notice the difference. More slow blinks. More head bumps. And a cat that chooses to stay a little closer to you.",
  R(human=H('kneel', 'happy'), cat=C('floor', 'rub', 'happy'), fx='hearts', cam='pushClose'),
  CF('happy'))
t(8, "Try a slow blink at your cat today, and tell me in the comments if it blinked back. And if you want to know what your cat is really thinking, check out the next video.",
  {'tpl': 'end', 'question': 'Did your cat blink back?'})
