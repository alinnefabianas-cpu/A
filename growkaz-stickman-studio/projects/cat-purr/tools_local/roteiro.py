# Roteiro "Why Do Cats Purr? The Secret Meaning Behind Your Cat's Purr | Feline Psychology" (~16 min)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
H = lambda pose='sitBack', expr='smile': {'pose': pose, 'expr': expr}
C = lambda mode='floor', pose='sit', expr='open': {'mode': mode, 'pose': pose, 'expr': expr}
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
BARS = lambda rows, w=None: {'tpl': 'data', 'kind': 'bars', 'rows': rows, 'w': w}
CH = lambda n, s, st, kicker=None, **k: dict({'tpl': 'chapter', 'n': n, 'str': s, 'set': st, 'kicker': kicker or f'PART {n}'}, **k)
LAB = lambda **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
VS = lambda l, r, w, **k: BP('versus', l=l, r=r, w=w, **k)
VS2 = lambda l, r, w, lk, rk: BP('versus', l=l, r=r, w=w, lk=lk, rk=rk, nocross=True)
LAP = lambda e='happy', **k: R(human=H('sitBack', 'happy'), cat=C('lap', 'loaf', e), **k)
PURR = lambda e='blink', **k: R(**dict(dict(human=H('sitBack', 'happy'), cat=C('lap', 'loaf', e), fx='purr'), **k))
VET = lambda e='wide', **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True, 'cat': C('floor', 'loaf', e), 'fx': 'purr'}, **k)
KIT = lambda **k: dict({'tpl': 'kittens'}, **k)
WILD = lambda pose='walk', **k: dict({'tpl': 'wild', 'cat': {'pose': pose}}, **k)

# ---- 0: COLD OPEN ----
t(0, "Your cat curls up on your lap, closes its eyes, and starts to rumble. That soft, steady motor sound. It's one of the most relaxing sounds in the world.",
  PURR('blink', cam='push'),
  CF('blink', fx='purr'))
t(0, "And we all know what it means. A purring cat is a happy cat. Right?",
  LAP('happy', fx='hearts', cam='pushClose'),
  CF('happy'))
t(0, "Well, here's the strange part. Cats also purr at the vet, on the cold metal table, while they're being poked with needles. They purr when they're injured. They purr when they give birth. Some even purr in their final moments.",
  VET('wide', cam='push'),
  CF('stare', s='lab'),
  BF('confused'))
t(0, "So if a purr isn't always happiness, then what is it? How do cats even make that sound? And why do they do it, even when things are going badly?",
  CF('open'),
  VS('ALWAYS HAPPY?', "IT'S COMPLICATED", 'badly'))
t(0, "Today, we're going to take the purr apart. How it works, the first purr of a kitten's life, the hidden message inside the purr that cats use to get food, the stress purr, the healing theory, and what your cat's purr can do for you.",
  {'tpl': 'title', 'lines': ['WHY DO', 'CATS PURR?'], 'sub': 'THE SECRET MEANING BEHIND THE PURR'})
t(0, "And by the end, you'll be able to tell the difference between a purr that says, life is good, and a purr that says, please help me.",
  VS2('LIFE IS GOOD', 'PLEASE HELP ME', 'help', 'ONE PURR SAYS', 'ANOTHER SAYS'),
  PURR('happy', cam='pushClose'))

# ---- 1: HOW A PURR WORKS ----
t(1, "Let's start with the most basic question. How does a cat purr? For a long time, even scientists weren't sure.",
  CH(1, 'HOW A PURR WORKS', 'lab', kicker='PART 1'))
t(1, "When a cat meows, it pushes air past its vocal folds, the same way we talk. But a purr is different. It happens both when the cat breathes in and when it breathes out. That's why it sounds continuous, like an engine.",
  CF('open'),
  BP('purrWave'))
t(1, "The classic explanation goes like this. The muscles of the larynx, the voice box, twitch very fast, opening and closing the gap between the vocal folds about twenty five times every second.",
  BP('purrWave'),
  LAB(cam='push'))
t(1, "Each time that gap snaps open or shut, the air inside vibrates. Twenty five tiny bursts per second blur together into one smooth rumble. That's the purr.",
  BP('purrWave'),
  CF('blink', fx='purr'))
t(1, "Scientists thought those twitches were controlled by a kind of rhythm generator in the brain, like a metronome that switches on when the cat is in a purring mood.",
  LAB(cam='pushClose'),
  CARDS([['BRAIN SENDS A RHYTHM', 'rhythm'], ['LARYNX MUSCLES TWITCH', 'twitches'], ['AIR VIBRATES', 'purring']], 'THE CLASSIC THEORY'))
t(1, "But in 2023, a team of researchers in Vienna found something surprising. They studied the voice boxes of cats and found that they could make purr-like low sounds with nothing but air flowing through them. No brain signal needed.",
  BF('surprised', who='doc', s='lab'),
  LAB(cam='push'))
t(1, "The secret seems to be special pads of tissue inside a cat's vocal folds. They make the folds heavier, so they can vibrate very slowly. That's how a small animal can make such a deep sound.",
  CARDS([['SPECIAL PADS', 'pads'], ['HEAVIER VOCAL FOLDS', 'heavier'], ['VERY LOW SOUND', 'deep']], '2023 DISCOVERY'),
  CF('open'))
t(1, "So the real answer might be a mix of both. The brain and the muscles start the purr, and the unusual shape of the voice box helps keep that low rumble going. Science is still working out the details.",
  VS2('BRAIN + MUSCLES', 'VOICE BOX SHAPE', 'shape', 'STARTS THE PURR', 'KEEPS IT GOING'),
  PURR('blink', cam='push'))
t(1, "And here's a fun fact. Purrs can be surprisingly loud. The record holder, a British cat named Merlin, purred at around sixty seven decibels. That's louder than a normal conversation.",
  BARS([['NORMAL CONVERSATION', 0.6, 'ABOUT 60 DB'], ["MERLIN'S PURR", 0.67, 'ABOUT 67 DB']], 'louder'),
  CF('happy', fx='purr'))
t(1, "Other cats purr so quietly you can only feel it. If you're not sure, rest your hand gently on your cat's throat or chest. That little buzz is the purr.",
  LAP('blink', cam='pushClose'),
  CF('blink'))

# ---- 2: THE FIRST PURR ----
t(2, "To understand why cats purr, we have to go back to the very beginning of a cat's life.",
  CH(2, 'THE FIRST PURR', 'kittens'))
t(2, "Kittens are born blind and deaf. They can't see their mother, and they can't hear her call. But they can feel. And that's where the purr comes in.",
  KIT(cam='push'),
  CARDS([['BLIND', 'blind'], ['DEAF', 'deaf'], ['BUT THEY CAN FEEL', 'feel']], 'NEWBORN KITTENS'))
t(2, "A mother cat purrs while she nurses. The vibration travels through her body, and the kittens can feel it. It's like a beacon that says, I'm here. Food is here. You're safe.",
  KIT(mode='knead', cam='pushClose'),
  CARDS([["I'M HERE", 'here'], ['FOOD IS HERE', 'Food'], ["YOU'RE SAFE", 'safe']], "MOM'S PURR"))
t(2, "And within just a few days of birth, the kittens start purring too. They purr while they nurse, which tells their mother that everything is fine. Milk is flowing, and no one is in trouble.",
  KIT(cam='push'),
  CF('blink', s='living', fx='purr'))
t(2, "There's a clever detail here. A kitten can purr and suckle at the same time, because the purr doesn't need its mouth. It can say, I'm okay, without ever letting go.",
  KIT(mode='knead', cam='pushClose'),
  VS2('NEEDS THE MOUTH', 'MOUTH STAYS FREE', 'mouth', 'MEOW', 'PURR'))
t(2, "So the very first purr in a cat's life isn't really about happiness. It's about connection. It's a quiet signal between a mother and her kittens that says, we're together, and we're okay.",
  CF('happy', fx='purr'),
  KIT(cam='push'))
t(2, "Keep that idea in mind, because it explains almost everything else about purring. A purr is a signal of closeness, comfort, and safety, and sometimes, a request for them.",
  CARDS([['CLOSENESS', 'closeness'], ['COMFORT', 'comfort'], ['SAFETY', 'safety'], ['A REQUEST', 'request']], 'WHAT A PURR SAYS'),
  PURR('blink', cam='push'))

# ---- 3: THE HAPPY PURR ----
t(3, "Now, let's talk about the purr everyone knows. The happy purr.",
  CH(3, 'THE HAPPY PURR', 'living'))
t(3, "Your cat is on your lap. Its body is soft and loose. Its eyes are half closed. Maybe it's kneading you with its paws. And it's purring like a little motor.",
  PURR('blink', cam='pushClose'),
  PURR('blink', fx='hearts', cam='push'))
t(3, "This is the purr of a kitten with its mother, all grown up. Adult cats keep many kitten behaviors when they live with people. Kneading, purring, and climbing onto someone warm.",
  BP('neoteny'),
  KIT(mode='knead', cam='pushClose'))
t(3, "Scientists call this neoteny. In a way, when your cat purrs and kneads on your lap, it's treating you a little like its mother. Warm, safe, and a source of food.",
  BP('neoteny'),
  LAP('blink', fx='hearts', cam='push'))
t(3, "Cats also purr with each other. Cats that are bonded often purr while they groom each other, or while they nap in a pile. It's the sound of a relaxed social group.",
  R(cats='groom', cam='push'),
  R(cats='pile', fx='zzz', cam='pushClose'))
t(3, "And many cats purr when they greet you. You come home, your cat trots over with its tail straight up, rubs against your legs, and starts purring. That's a friendly hello.",
  R(human=H('stand', 'happy'), cat=C('floor', 'rub', 'happy'), fx='purr', cam='push'),
  CARDS([['TAIL UP', 'tail'], ['RUBBING', 'rubs'], ['PURRING', 'purring']], 'A HAPPY HELLO'))
t(3, "How do you know a purr is a happy one? Look at the whole cat. A happy purr comes with a relaxed body, soft eyes or slow blinks, ears in a natural position, and often kneading or rubbing.",
  CARDS([['RELAXED BODY', 'relaxed'], ['SLOW BLINKS', 'blinks'], ['NATURAL EARS', 'ears'], ['KNEADING', 'kneading']], 'HAPPY PURR SIGNS'),
  CF('blink'))
t(3, "If you see all of that, you can relax too. That purr really does mean, life is good right now.",
  PURR('happy', fx='hearts', cam='pushClose'))

# ---- 4: THE FEED ME PURR ----
t(4, "But some purrs have a hidden agenda. And this next one is the cleverest purr of all.",
  CH(4, 'THE FEED ME PURR', 'bedroom'))
t(4, "Have you ever noticed that your cat's purr sounds different when it wants breakfast? More urgent? A little harder to ignore? You're not imagining it.",
  R(set='bedroom', human=H('sitBack', 'sleepy'), cat=C('floor', 'sit', 'wide'), fx='purr', cam='push'),
  CF('stare', s='bedroom'))
t(4, "In 2009, researchers at the University of Sussex recorded cats purring in two situations. When they were relaxed, and when they were asking their owners for food.",
  LAB(cam='push'),
  CARDS([['RELAXED PURR', 'relaxed'], ['FOOD PURR', 'food']], '2009 STUDY'))
t(4, "Then they played the recordings to people, including people who had never owned a cat. And most of them said the food purrs sounded more urgent and less pleasant.",
  BARS([['RELAXED PURR', 0.35, 'CALM'], ['FOOD PURR', 0.75, 'MORE URGENT']], 'urgent'),
  BF('confused'))
t(4, "When the scientists looked closer at the sound, they found the trick. Hidden inside the low purr, the cats were adding a high pitched cry. Something like a quiet meow, tucked into the rumble.",
  BP('purrcry'),
  CF('wide', s='bedroom'))
t(4, "And that cry was in the same pitch range as a human baby's cry. A sound our brains are built to notice and respond to. It's almost impossible to ignore.",
  BP('purrcry'),
  BF('surprised'))
t(4, "Here's the genius part. A loud meow at five in the morning might get your cat kicked out of the bedroom. But a purr with a crying sound mixed in? That feels gentle, and it still gets you out of bed.",
  VS2('KICKED OUT', 'BREAKFAST', 'bed', 'LOUD MEOW', 'CRY PURR'),
  R(set='bedroom', human=H('stand', 'sleepy'), cat=C('floor', 'walk', 'happy'), cam='left'))
t(4, "The researchers also noticed that this soliciting purr seemed to be more common in cats that lived with just one person. Probably because that person learned to respond to it, and the cat learned that it works.",
  CARDS([['ONE PERSON', 'one'], ['RESPONDS EVERY TIME', 'respond'], ['CAT LEARNS IT WORKS', 'works']], 'WHY IT GROWS'),
  CF('smug', s='bedroom'))
t(4, "So if your cat has a special breakfast purr, congratulations. You've been trained. And your cat has developed a sound that is designed, very precisely, for you.",
  CF('smug'),
  R(human=H('stand', 'happy'), cat=C('floor', 'sit', 'happy'), fx='purr', cam='pushClose'))

# ---- 5: THE STRESS PURR ----
t(5, "Now we get to the purr that confuses people the most. The purr of a cat that's scared, sick, or hurting.",
  CH(5, 'THE STRESS PURR', 'lab'))
t(5, "Vets see it all the time. A cat comes in after an accident, or with a painful illness. It's hiding at the back of the carrier, and it's purring loudly the whole time.",
  VET('wide', cam='push'),
  CF('stare', s='lab'))
t(5, "Cats also purr while giving birth, which is hard and painful work. And many owners who have been with a cat at the very end of its life remember that it purred.",
  KIT(cam='push'),
  CF('sleepy', s='bedroom'))
t(5, "So why would a cat purr when it feels terrible? The most popular idea is that the purr works as self soothing. A way for the cat to calm itself down.",
  VS('PURR = HAPPY?', 'PURR = SELF SOOTHING', 'soothing'),
  CF('blink', fx='purr'))
t(5, "Think about how a person might hum to themselves when they're nervous, or rock back and forth when they're upset. The purr might be the cat's version of that. A familiar, comforting rhythm from kittenhood.",
  BF('confused'),
  CF('blink', fx='purr'))
t(5, "It might also be a social signal, the same one from the nest. Remember, a kitten's purr says, I'm here, please take care of me. A sick cat purring at the vet might be saying something very similar. I'm not a threat. Please be gentle.",
  CARDS([["I'M NOT A THREAT", 'threat'], ['PLEASE BE GENTLE', 'gentle']], 'A STRESSED PURR MAY SAY'),
  VET('blink', cam='pushClose'))
t(5, "This is why you can't judge a purr by itself. A purr only tells you that the cat is in a state where purring makes sense. To know what kind of state, you have to look at the rest of the cat.",
  CF('stare'),
  VS2('THE PURR', 'THE WHOLE CAT', 'rest', 'NOT JUST', 'LOOK AT'))
t(5, "A stress purr often comes with a tense, hunched body. Ears turned sideways or back. Wide pupils. Fast breathing. Hiding. Or a cat that won't eat.",
  CARDS([['HUNCHED BODY', 'hunched'], ['EARS BACK', 'Ears'], ['WIDE PUPILS', 'pupils'], ['FAST BREATHING', 'breathing'], ['HIDING', 'Hiding'], ['NOT EATING', 'eat']], 'STRESS PURR SIGNS'),
  CF('wide'))
t(5, "If your cat is purring but also hiding, not eating, or acting very differently from normal, don't let the purr fool you. Call your vet. Cats are experts at hiding pain, and the purr can be part of that disguise.",
  BF('smile', who='doc', s='lab'),
  VET('stare', cam='push'))

# ---- 6: THE HEALING PURR ----
t(6, "And now for the most fascinating theory about purring. The idea that a cat's purr might actually help it heal.",
  CH(6, 'THE HEALING PURR', 'lab'))
t(6, "There's an old saying among vets. If you put a cat and a bunch of broken bones in a room, the bones will heal. It's a joke, of course. But it points at something real.",
  LAB(cam='push'),
  CF('smug', s='lab'))
t(6, "Cats seem to recover from broken bones unusually well, and they suffer from fewer bone and muscle problems from rest than many other animals. Researchers started wondering if the purr had something to do with it.",
  VS2('BROKEN BONES', 'HEAL WELL', 'recover', 'EVEN AFTER', 'CATS OFTEN'),
  BF('thinking', who='doc', s='lab'))
t(6, "Here's the connection. Most cats purr at a low frequency, roughly between twenty five and one hundred and fifty vibrations per second. Many purrs sit at the very bottom of that range.",
  BP('purrWave'),
  BARS([['LOWEST PURRS', 0.2, '25 HZ'], ['HIGHEST PURRS', 0.95, '150 HZ']], 'range'))
t(6, "And in human medicine, low frequency vibrations in that range have been studied for helping bones grow stronger and helping wounds and muscles recover.",
  CARDS([['STRONGER BONES', 'bones'], ['WOUND HEALING', 'wounds'], ['MUSCLE RECOVERY', 'muscles']], 'LOW FREQUENCY VIBRATION'),
  LAB(cam='pushClose'))
t(6, "So the theory goes like this. Cats spend a huge part of the day resting. Up to sixteen hours. And for an animal that rests that much, the purr could act like a built in, low energy vibration therapy, keeping bones and muscles in shape.",
  R(cat=C('sun', 'curl', 'sleepy'), fx='zzz', cam='push'),
  BARS([['TIME SPENT RESTING', 0.66, 'UP TO 16 HOURS A DAY']], 'sixteen'),
  CF('blink', fx='purr'))
t(6, "It would also explain why cats purr when they're injured. The purr wouldn't just be a feeling. It could be part of the repair kit.",
  VET('blink', cam='push'),
  CF('blink', s='lab'))
t(6, "But let's be honest about the science. This is a hypothesis. It's a fascinating and reasonable one, but no one has proven that a cat's purr heals its own bones. It still needs to be tested properly.",
  VS('PROVEN FACT', 'INTERESTING HYPOTHESIS', 'hypothesis'),
  BF('thinking', who='doc', s='lab'))
t(6, "So please don't skip the vet because your cat is purring. If your cat is hurt, the purr is not a treatment. It might just be your cat being tough, and quietly asking for help.",
  BF('smile', who='doc', s='lab'),
  CF('stare'))

# ---- 7: WHICH CATS PURR ----
t(7, "Here's a question you might not have thought about. Do all cats purr? What about lions and tigers?",
  CH(7, 'DO BIG CATS PURR?', 'wild'))
t(7, "The cat family is roughly split into two groups. The big roaring cats, like lions, tigers, leopards, and jaguars. And everyone else, including your cat.",
  WILD('walk', cam='right'),
  VS2('ROARING CATS', 'PURRING CATS', 'else', 'GROUP 1', 'GROUP 2'))
t(7, "The big roaring cats have a voice box built for power. It lets them produce a deep roar that can be heard from kilometers away. But they can't purr the way your cat does, continuously, breathing in and out.",
  WILD('crouch', cam='push'),
  CARDS([['LION', 'lions'], ['TIGER', 'tigers'], ['LEOPARD', 'leopards'], ['JAGUAR', 'jaguars']], 'THE ROARING CATS'))
t(7, "Some of them make a purr-like sound when they breathe out, especially when they're relaxed with each other. But it's not the true, nonstop purr.",
  WILD('walk', cam='left'),
  CF('open'))
t(7, "Meanwhile, many smaller wild cats purr just like house cats. Cheetahs purr. Pumas, also called mountain lions or cougars, purr. Lynxes and ocelots purr.",
  CARDS([['CHEETAH', 'Cheetahs'], ['PUMA', 'Pumas'], ['LYNX', 'Lynxes'], ['OCELOT', 'ocelots']], 'THE PURRING CATS'),
  WILD('crouch', cam='pushClose'))
t(7, "So the trade off is roughly this. You can roar, or you can purr. Very few cats get to do both. And your cat got the purr.",
  VS2('ROAR', 'PURR', 'purr', 'BIG CATS', 'YOUR CAT'),
  PURR('happy', cam='push'))
t(7, "Which, if you think about it, is the better deal for living on a sofa. A cat that roared every time it wanted breakfast would not be very popular.",
  CF('smug'),
  LAP('happy', fx='hearts', cam='pushClose'))

# ---- 8: WHAT PURRING DOES FOR YOU ----
t(8, "So far, we've talked about what a purr does for the cat. But what does it do for you?",
  CH(8, 'WHAT THE PURR DOES FOR YOU', 'living'))
t(8, "If you've ever fallen asleep with a purring cat on your chest, you already know part of the answer. The purr is calming. It's slow, steady, and predictable, a lot like the white noise people use to fall asleep.",
  R(set='bedroom', human=H('sitBack', 'sleepy'), cat=C('lap', 'loaf', 'sleepy'), fx='zzz', cam='push'),
  CF('sleepy', fx='purr'))
t(8, "And there's some interesting research about cat owners. In 2009, a study from the University of Minnesota followed thousands of adults for about ten years.",
  LAB(cam='push'),
  BF('thinking', who='doc', s='lab'))
t(8, "It found that people who had owned a cat had a lower risk of dying from a heart attack than people who never had. Roughly a third lower.",
  BARS([['NEVER OWNED A CAT', 0.75, 'HIGHER RISK'], ['OWNED A CAT', 0.5, 'ABOUT A THIRD LOWER']], 'third'),
  BF('surprised'))
t(8, "Now, that doesn't prove that cats or purrs protect your heart. People who own cats might be different in other ways. But many researchers think the calming effect of living with a cat could be part of the story.",
  VS('PROVEN CAUSE', 'INTERESTING LINK', 'story'),
  LAP('blink', cam='pushClose'))
t(8, "Petting a calm, purring animal can help many people slow down and relax. The purr gives you something gentle to focus on, and it's also a reward. Your cat is telling you that you're doing something right.",
  PURR('blink', fx='hearts', cam='push'),
  CF('happy', fx='purr'))
t(8, "In a way, the purr works in both directions. It calms the cat, and it calms you. Two animals, from very different species, helping each other relax with one simple sound.",
  VS2('CALMER', 'CALMER', 'you', 'THE CAT', 'YOU'),
  PURR('blink', fx='hearts', cam='pushClose'))

# ---- 9: HOW TO READ THE PURR ----
t(9, "So how do you use all of this at home? Here's how to read your cat's purr like a behaviorist.",
  CH(9, 'HOW TO READ THE PURR', 'living', kicker='THE GUIDE'))
t(9, "Rule number one. Look at the context. Where is your cat, and what just happened? Purring on your lap after dinner is very different from purring under the bed after a car ride.",
  VS2('LAP AFTER DINNER', 'UNDER THE BED', 'bed', 'PROBABLY HAPPY', 'LOOK CLOSER'),
  R(cat=C('floor', 'crouch', 'wide'), cam='push'))
t(9, "Rule number two. Look at the body. Soft and loose is good. Tense and hunched is a warning. Check the eyes, the ears, and the tail, the same way you'd read a face.",
  CARDS([['BODY', 'body'], ['EYES', 'eyes'], ['EARS', 'ears'], ['TAIL', 'tail']], 'READ THE WHOLE CAT'),
  CF('open'))
t(9, "Rule number three. Listen to the sound. A slow, even rumble usually means relaxed. A purr with a whiny, meowing edge usually means your cat wants something, probably food.",
  BP('purrcry'),
  CF('smug'))
t(9, "Rule number four. Notice changes. If your cat suddenly purrs a lot more or a lot less than usual, and especially if it also stops eating, hides, or seems sore, that's a reason to see your vet.",
  CARDS([['PURRS MUCH MORE OR LESS', 'suddenly'], ['STOPS EATING', 'eating'], ['HIDES', 'hides'], ['SEEMS SORE', 'sore']], 'SEE THE VET IF'),
  BF('smile', who='doc', s='lab'))
t(9, "And if you want more happy purrs, give your cat what a mother cat gave her kittens. Warmth, safety, food, and gentle touch. A cozy spot in the sun. A predictable routine. Short, calm petting on the cheeks and chin.",
  CARDS([['WARMTH', 'Warmth'], ['SAFETY', 'safety'], ['ROUTINE', 'routine'], ['GENTLE TOUCH', 'petting']], 'MORE HAPPY PURRS'),
  R(cat=C('sun', 'curl', 'blink'), fx='purr', cam='push'))
t(9, "Try a slow blink too. Look at your cat, close your eyes slowly, and open them again. Many cats blink back, and the purring often starts right after.",
  BP('blinkEyes'),
  CF('blink', fx='purr'))
t(9, "And one last thing. Some cats just don't purr much, or they purr so quietly you can't hear it. That doesn't mean they don't love you. Every cat has its own way of showing comfort.",
  CF('open'),
  LAP('blink', cam='pushClose'))

# ---- 10: RECAP + END ----
t(10, "So, let's put it all together. Why do cats purr?",
  CF('open', fx='purr'))
t(10, "It starts in the nest, as a signal between mother and kittens. It becomes the happy purr of a relaxed cat on your lap. It turns into a clever cry for breakfast. It helps a scared or hurting cat calm itself. And it might even help a resting body stay strong.",
  CARDS([['THE NEST PURR', 'nest'], ['THE HAPPY PURR', 'happy'], ['THE FEED ME PURR', 'breakfast'], ['THE STRESS PURR', 'scared'], ['THE HEALING PURR', 'strong']], 'THE 5 PURRS'))
t(10, "But underneath all of them is one idea. A purr means, I need closeness and comfort. Sometimes the cat already has it. And sometimes, it's asking for it.",
  CF('blink'),
  PURR('blink', cam='push'))
t(10, "So the next time your cat purrs, don't just enjoy the sound. Look at the whole cat, and ask yourself which purr you're hearing. Your cat has been telling you how it feels all along.",
  CARDS([['CONTEXT', 'Look'], ['BODY', 'whole'], ['SOUND', 'hearing']], 'READ THE PURR'),
  PURR('happy', fx='hearts', cam='pushClose'))
t(10, "Does your cat have a special breakfast purr? Tell me in the comments. And if you want to understand your cat even better, check out the next video.",
  {'tpl': 'end', 'question': 'What does YOUR cat purr for?'})
