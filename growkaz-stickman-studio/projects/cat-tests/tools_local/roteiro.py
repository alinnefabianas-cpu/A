# Roteiro "6 Tests Cats Give Their Favorite Human (Science Explained)" (~15 min)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
BARS = lambda rows, w=None: {'tpl': 'data', 'kind': 'bars', 'rows': rows, 'w': w}
CH = lambda n, s, st, **k: dict({'tpl': 'chapter', 'n': n, 'str': s, 'set': st, 'kicker': f'TEST #{n}'}, **k)
W = lambda pose='walk', **k: dict({'tpl': 'wild', 'cat': {'pose': pose}}, **k)
LAB = lambda **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
VS = lambda l, r, w, **k: BP('versus', l=l, r=r, w=w, **k)

# ---- 0: COLD OPEN ----
t(0, "Your cat stares at you from across the room. Then, very slowly, it closes its eyes. A few minutes later, it flops onto its back right in front of you. And that night, it pushes your glass off the table, while looking straight into your eyes.",
  R(human={'pose': 'sitBack', 'expr': 'neutral'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, cam='push'),
  CF('blink'),
  R(human={'pose': 'stand', 'expr': 'surprised'}, cat={'mode': 'floor', 'pose': 'belly', 'expr': 'happy'}, cam='pushClose'),
  {'tpl': 'table', 'obj': 'glass', 'cat': 'swat', 'push': 'pushes', 'fall': True, 'cam': 'push'})
t(0, "It all looks random. But your cat is watching you very closely, and every reaction you give teaches it something about you.",
  BF('confused'),
  CF('stare', fx='freeze'))
t(0, "Most people never notice these tests. And many fail them without ever knowing it.",
  BF('worried'))
t(0, "Can I trust this human? Is this human safe? Does this human understand me?",
  CARDS([['CAN I TRUST YOU?', 'trust'], ['ARE YOU SAFE?', 'safe'], ['DO YOU GET ME?', 'understand']], 'YOUR CAT WANTS TO KNOW'))
t(0, "Today, we're looking at six tests cats give to their favorite human, what science says about each one, and exactly how to pass them all.",
  {'tpl': 'title', 'lines': ['6 TESTS CATS GIVE', 'THEIR FAVORITE HUMAN'], 'sub': 'WHAT SCIENCE SAYS'})
t(0, "Quick note: cats don't sit down and plan tests the way a teacher would. But they're always learning from how we respond. So think of these as everyday moments where your cat is figuring you out.",
  CF('smug'),
  R(human={'pose': 'sitBack', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, cam='left'))
t(0, "And stay until the end, because one study shows just how deep your cat's bond with you can really go.",
  CARDS([['THE SLOW BLINK', 'stay'], ['THE BELLY TEST', 'end'], ['THE MEOW TEST', 'study'], ['THE GRAVITY TEST', 'deep'], ['THE GIFT TEST', 'bond'], ['THE SLEEP TEST', 'really']], '6 TESTS'))

# ---- 1: SLOW BLINK ----
t(1, "Test number one: the slow blink test.",
  CH(1, 'THE SLOW BLINK', 'living'))
t(1, "You're relaxing on the couch, and your cat is sitting across the room, looking at you. Its eyes narrow, and it gives you a long, slow blink. Then it waits.",
  R(human={'pose': 'sitBack', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'blink'}, cam='push'),
  CF('blink'))
t(1, "This is one of the clearest trust signals a cat can give. In nature, closing your eyes in front of another animal is risky. It means you're not watching for danger.",
  BP('blinkEyes'),
  W('walk'))
t(1, "So a cat that slowly closes its eyes near you is basically saying: I don't see you as a threat. I feel relaxed around you.",
  CF('sleepy'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'loaf', 'expr': 'blink'}, cam='pushClose'))
t(1, "And here's where the test comes in. Your cat is waiting to see what you do next. Do you stare back with wide, unblinking eyes? To a cat, a hard, direct stare can feel like a challenge, or even a threat.",
  BF('surprised'),
  CF('wide'),
  VS('"JUST LOOKING"', '"A CHALLENGE"', 'challenge', pose='sit'))
t(1, "In 2020, researchers at the University of Sussex put this to the test. When owners slow blinked at their cats, the cats were more likely to slow blink back.",
  LAB(cam='left'),
  CARDS([['OWNER SLOW BLINKS', 'owners'], ['CAT BLINKS BACK', 'back']], 'SUSSEX STUDY, 2020'))
t(1, "Then a researcher the cats had never met tried it. After a few slow blinks, the cats were more likely to walk over and approach this stranger.",
  LAB(cam='push'),
  CARDS([['STRANGER SLOW BLINKS', 'tried'], ['CAT APPROACHES', 'approach']], 'SUSSEX STUDY, 2020'))
t(1, "The researchers think cats may have learned that humans react well to slow blinking, maybe because we reward it with attention. Either way, it now works in both directions.",
  CF('blink'),
  R(human={'pose': 'sitBack', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'blink'}, cam='left'))
t(1, "It's especially useful with shy cats. If you meet a nervous cat at a friend's house, don't walk straight up to it. Sit down, look a little to the side, and slow blink. Then let the cat decide when to come closer.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, cam='push'),
  R(human={'pose': 'sit', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'walk', 'expr': 'blink'}, cam='pushClose'))
t(1, "So how do you pass? Look at your cat with soft, relaxed eyes. Narrow them a little, like a gentle smile. Then close them slowly for a second or two, and look slightly away.",
  BF('smile'),
  BP('blinkEyes'),
  CF('blink'))
t(1, "If your cat blinks back, congratulations. You just had a real conversation in cat language.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, fx='hearts', cam='pushClose'))

# ---- 2: BELLY TEST ----
t(2, "Test number two: the belly test.",
  CH(2, 'THE BELLY TEST', 'living'))
t(2, "Your cat walks up to you, flops down on the floor, and rolls over, showing off its soft, fluffy belly. It looks like an invitation. So you reach down to rub it, and suddenly your hand is grabbed, kicked, and bitten.",
  R(human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'belly', 'expr': 'happy'}, cam='push'),
  CF('happy'),
  R(human={'pose': 'kneel', 'expr': 'shocked'}, cat={'mode': 'floor', 'pose': 'swat', 'expr': 'wide'}, fx='bite', cam='pushClose'))
t(2, "Sound familiar? This is the test most cat owners fail, and honestly, it's not your fault.",
  BF('shocked'))
t(2, "The belly is the most vulnerable part of a cat's body. The vital organs are right there, with no ribs to protect them. In a fight, that's the one place a cat never wants to expose.",
  BP('touchMap'),
  W('crouch', danger=True, cam='push'))
t(2, "So when a cat shows you its belly, it's usually not asking for a belly rub. It's showing trust. It's saying: I feel safe enough around you to be this exposed.",
  VS('"RUB MY BELLY"', '"I TRUST YOU"', 'trust', pose='sit'),
  CF('blink'))
t(2, "Behavior experts sometimes call this the social roll. Cats often do it as a greeting when you come home, or when they simply want your attention.",
  R(human={'pose': 'stand', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'belly', 'expr': 'happy'}, cam='left'),
  R(set='bedroom', human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'belly', 'expr': 'blink'}, cam='push'))
t(2, "But watch the rest of the body too. A relaxed roll comes with soft eyes, a loose body, and a calm tail. If the ears go flat, the tail starts thumping, or the paws pull in tight, the cat isn't relaxed anymore. That's a defensive position, and a clear sign to keep your hands away.",
  CARDS([['SOFT EYES = RELAXED', 'soft'], ['LOOSE BODY = RELAXED', 'loose'], ['FLAT EARS = STOP', 'flat'], ['THUMPING TAIL = STOP', 'thumping']], 'READ THE ROLL'),
  CF('wide'))
t(2, "If you touch the belly anyway, the cat's defensive reflexes can switch on. Those strong back legs and sharp claws are exactly what a cat would use to protect itself.",
  BP('petMeter'),
  {'tpl': 'insert', 'kind': 'claws'})
t(2, "How a cat feels about touch also depends on its past. Kittens that are gently handled by people between about two and seven weeks of age usually grow up much more relaxed about being touched.",
  {'tpl': 'kittens', 'mode': 'nurse', 'cam': 'pushClose'},
  R(human={'pose': 'kneel', 'expr': 'smile'}, cat={'mode': 'hands', 'pose': 'loaf', 'expr': 'happy', 'kitten': True}, cam='push'))
t(2, "To pass the belly test, don't go straight for the belly. Enjoy the moment, talk softly, and pet the places most cats love instead: the cheeks, the chin, and the base of the ears.",
  BP('touchMap'),
  R(human={'pose': 'kneel', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, fx='hearts', cam='push'))
t(2, "Some cats really do enjoy belly rubs, and that's great. But let your cat be the one to tell you. A cat that trusts you with its belly is already paying you one of its biggest compliments.",
  CF('smug'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, cam='pushClose'))

# ---- 3: MEOW TEST ----
t(3, "Test number three: the meow test.",
  CH(3, 'THE MEOW TEST', 'office'))
t(3, "Here's something surprising. Adult cats almost never meow at each other.",
  BF('surprised', 'office'))
t(3, "Kittens meow to get their mother's attention. But as cats grow up, they mostly talk to other cats with scent, body language, and the occasional hiss or growl.",
  {'tpl': 'kittens', 'mode': 'nurse', 'cam': 'push'},
  CARDS([['KITTEN TO MOM: MEOW', 'Kittens'], ['CAT TO CAT: SCENT & BODY', 'grow'], ['CAT TO YOU: MEOW!', 'growl']]))
t(3, "So why does your cat meow at you so much? Because it learned that you respond to sound. The meow is, in many ways, a language cats use mainly with humans.",
  R(set='office', human={'pose': 'sit', 'expr': 'neutral'}, cat={'mode': 'keyboard', 'pose': 'sit', 'expr': 'open', 'meow': True}, fx='meow', cam='push'),
  CF('open', 'office', meow=True))
t(3, "And every cat builds its own set of meows for its own human. A short chirp for hello. A long, loud meow for food. A soft little mew when it wants to be let in.",
  CARDS([['CHIRP = HELLO', 'chirp'], ['LOUD MEOW = FOOD', 'food'], ['SOFT MEW = LET ME IN', 'soft']], "YOUR CAT'S DICTIONARY"),
  CF('happy', 'office'))
t(3, "Cats also learn the sounds of your routine. The rattle of the food bag, the click of a can opening, even your footsteps in the hallway. To your cat, all of these are part of the conversation.",
  {'tpl': 'insert', 'kind': 'bowl'},
  CF('wide', 'office'))
t(3, "That's the test. Your cat is experimenting with sounds, and carefully watching which ones get a reaction from you.",
  CF('smug', 'office'),
  BF('confused', 'office'))
t(3, "Some cats even hide a high pitched cry inside their purr when they want food. Scientists found this cry sounds a bit like a human baby's, which makes it very hard for us to ignore.",
  BP('purrcry'),
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'chest', 'pose': 'loaf', 'expr': 'open'}, cam='pushClose'))
t(3, "And the communication goes both ways. Researchers in Japan found that cats can recognize their owner's voice. When cats heard their owner call their name, they reacted more, moving their ears and heads, than when a stranger called them.",
  LAB(cam='left'),
  CARDS([['STRANGER CALLS', 'stranger'], ['OWNER CALLS', 'heard'], ['EARS & HEAD TURN', 'ears']], 'TOKYO STUDY, 2013'))
t(3, "They might not come running. Cats are cats. But they know exactly who's talking.",
  CF('smug'),
  R(human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'loaf', 'expr': 'smug'}, cam='left'))
t(3, "Some cats are naturally chatty. Siamese cats, for example, are famous for it. Others hardly make a sound. Neither one loves you more. They just have different ways of talking.",
  R(set='office', human={'pose': 'sit', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'open', 'meow': True}, fx='meow', cam='left'),
  CF('sleepy', 'office'))
t(3, "To pass the meow test, talk back. Answer your cat's meows, use a calm and friendly tone, and say its name the same gentle way every time. Many cats seem to pay extra attention when we speak in a slightly higher, softer voice.",
  BP('voicePitch', w='higher'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'happy', 'meow': True}, fx='meow', cam='push'))

# ---- 4: GRAVITY TEST ----
t(4, "Test number four: the gravity test.",
  CH(4, 'THE GRAVITY TEST', 'living'))
t(4, "You put your glass on the table. Your cat jumps up, sits right next to it, and looks at you. Then, very slowly, one paw reaches out.",
  {'tpl': 'table', 'obj': 'glass', 'cat': 'sit', 'human': 'stand', 'cam': 'push'},
  {'tpl': 'paw', 'obj': 'glass', 'mode': 'tap', 'taps': ['paw', 'reaches']})
t(4, "Tap. Tap. Push.",
  {'tpl': 'table', 'obj': 'glass', 'cat': 'swat', 'push': 'Push', 'fall': True, 'freeze': True})
t(4, "Part of this is pure instinct. For a hunter, tapping a small object is how you check it out. Is it alive? Will it run? Will it bite?",
  BP('tapQuestions'),
  W('crouch', mouse=True))
t(4, "But there's a second part, and it's all about you. The first time your cat knocked something over, you probably jumped up, shouted its name, and came running. To your cat, that was a huge success.",
  R(human={'pose': 'stand', 'expr': 'shocked'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'smug'}, cam='left'),
  BF('shocked'),
  CF('smug'))
t(4, "Cats learn very quickly which actions get your attention. If knocking things down is the fastest way to make you look up from your phone, guess what your cat will do the next time it's bored.",
  CARDS([['KNOCK', 'knocking'], ['YOU REACT', 'attention'], ['REPEAT', 'next']], 'THE ATTENTION LOOP'),
  {'tpl': 'table', 'obj': 'keys', 'cat': 'swat', 'push': 'bored', 'fall': True, 'cam': 'left'})
t(4, "And cats may understand more physics than we think. In a 2016 study from Kyoto University, researchers shook a container. Sometimes it rattled, and sometimes it didn't. Then they turned it over. The cats looked longer when the result didn't match the sound, like when it rattled, but nothing fell out.",
  LAB(cam='left'),
  CARDS([['SHAKE: RATTLE', 'rattled'], ['TURN IT OVER', 'turned'], ['NOTHING FALLS?!', 'nothing']], 'KYOTO STUDY, 2016'))
t(4, "It seems cats have a basic sense that things fall, and they notice when the world doesn't behave the way it should.",
  CF('stare'))
t(4, "Some cats also push things off when they want breakfast. If knocking your pen to the floor gets you out of bed to fill the bowl, your cat just learned a very powerful trick.",
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'nightstand', 'pose': 'swat', 'expr': 'smug'}, cam='push'),
  {'tpl': 'insert', 'kind': 'bowl'})
t(4, "So this test is really asking one question: will you play with me? A bored cat will make its own entertainment, usually at the expense of your things.",
  CF('wide'),
  R(cat={'mode': 'shelf', 'pose': 'sit', 'expr': 'smug'}, cam='up'))
t(4, "To pass, don't yell, chase, or spray water. That only teaches your cat to fear you, not to leave the table alone.",
  BP('punish'))
t(4, "Instead, calmly move breakables out of reach, and give your cat two short play sessions a day with a toy that moves like prey. A tired, happy cat has much less reason to test gravity.",
  {'tpl': 'table', 'obj': 'plant', 'cat': 'sit', 'human': 'stand', 'cam': 'right'},
  R(human={'pose': 'stand', 'expr': 'happy', 'wand': True}, cat={'mode': 'floor', 'pose': 'jump', 'expr': 'wide'}, cam='right'),
  R(cat={'mode': 'box', 'expr': 'sleepy'}, cam='pushClose'))

# ---- 5: GIFT TEST ----
t(5, "Test number five: the gift test.",
  CH(5, 'THE GIFT TEST', 'bedroom'))
t(5, "You wake up, step out of bed, and there it is. A mouse. Or a bird. Or, if you're lucky, a toy. And your cat is sitting right next to it, looking very proud of itself.",
  R(set='bedroom', human={'pose': 'stand', 'expr': 'shocked'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'smug'}, fx='gift', cam='push'),
  BF('shocked', 'bedroom'),
  CF('smug', 'bedroom'))
t(5, "It might feel gross, but this is one of the most fascinating things cats do. Hunting is deeply wired into every cat, even well fed indoor cats that have never been hungry a day in their lives.",
  W('crouch', mouse=True, cam='push'),
  BP('preyCycle'))
t(5, "In the wild, cats often carry their catch back to a safe place, their home base, to eat in peace. Your home is your cat's safe base, and you're part of it.",
  W('walk', cam='right'),
  R(human={'pose': 'sitBack', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'walk', 'expr': 'happy'}, cam='push'))
t(5, "Some experts also think it's linked to the way mother cats bring prey to their kittens, to teach them how to hunt. So your cat might be treating you like a very large, very clumsy kitten who can't catch anything on its own.",
  {'tpl': 'kittens', 'mode': 'knead', 'cam': 'pushClose'},
  CF('smug'),
  BF('surprised'))
t(5, "And indoor cats give gifts too. A hair tie on your pillow, a sock in your shoe, or a toy dropped right at your feet at three in the morning. It's the same instinct, just with much safer prey.",
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'bedNext', 'pose': 'sit', 'expr': 'smug'}, fx='gift', cam='push'),
  CF('happy', 'bedroom'))
t(5, "And don't worry if your cat never brings you anything. Plenty of loving cats never do. It doesn't mean they care about you any less. They're just a different kind of hunter.",
  CF('blink'))
t(5, "Either way, your reaction matters. If you scream, scold, or punish your cat, it can't understand why. In its mind, it did something good, and you answered with fear and anger.",
  BF('angry', 'bedroom'),
  CF('wide', 'bedroom'))
t(5, "To pass the gift test, stay calm. Don't punish your cat. Wait until it walks away, then quietly remove the gift. And if your cat goes outside, keeping it indoors at dawn and dusk helps protect local wildlife.",
  R(set='bedroom', human={'pose': 'kneel', 'expr': 'neutral'}, cat={'mode': 'floor', 'pose': 'walk', 'expr': 'open'}, cam='left'),
  R(cat={'mode': 'sill', 'pose': 'sit', 'expr': 'stare'}, cam='push'))
t(5, "Even better, give your cat daily play hunts with a wand toy. Let it stalk, chase, and finally catch the toy, then offer a small treat. That completes the hunt, and your cat gets all the satisfaction, with no real victims.",
  BP('preyCycle'),
  R(human={'pose': 'stand', 'expr': 'happy', 'wand': True}, cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, cam='right'),
  {'tpl': 'insert', 'kind': 'bowl'})

# ---- 6: SLEEP TEST ----
t(6, "Test number six: the sleep test.",
  CH(6, 'THE SLEEP TEST', 'bedroom'))
t(6, "Cats sleep around twelve to sixteen hours a day. And for an animal that is both a hunter and prey, sleep is the most dangerous time of all. A sleeping cat can't watch for threats.",
  R(set='bedroom', cat={'mode': 'bedFoot', 'pose': 'curl', 'expr': 'sleepy'}, fx='zzz', cam='push'),
  W('crouch', danger=True, cam='right'))
t(6, "So when a cat chooses where to sleep, it chooses carefully. Somewhere warm, somewhere quiet, and above all, somewhere safe.",
  R(cat={'mode': 'sill', 'pose': 'curl', 'expr': 'sleepy'}, cam='push'),
  R(cat={'mode': 'box', 'expr': 'sleepy'}, cam='pushClose'))
t(6, "Now think about where your cat sleeps. On your lap? On your chest? Curled up next to your pillow? Pressed against your legs at the foot of the bed?",
  BP('heatmap'),
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'bedNext', 'pose': 'curl', 'expr': 'sleepy'}, cam='push'),
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'bedFoot', 'pose': 'curl', 'expr': 'sleepy'}, cam='left'))
t(6, "When a cat falls asleep on you, it's trusting you with its safety at its most vulnerable moment. You're not just a warm bed. You're its bodyguard.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'curl', 'expr': 'sleepy'}, fx='hearts', cam='pushClose'),
  CF('sleepy'))
t(6, "And there's an even bigger compliment. If your cat sleeps with its back turned toward you, don't feel ignored. Many cats rest with their back to someone they trust, as if that person is watching the side they can't.",
  R(set='bedroom', human={'pose': 'lie', 'expr': 'happy'}, cat={'mode': 'bedNext', 'pose': 'curl', 'expr': 'sleepy'}, cam='right'),
  VS('"I\'M IGNORING YOU"', '"WATCH MY BACK"', 'trust', pose='sit'))
t(6, "It's also why so many cats follow you from room to room, wait outside the bathroom door, or nap right next to wherever you happen to be working. Being close to you simply feels safer.",
  R(set='office', human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'keyboard', 'pose': 'loaf', 'expr': 'sleepy'}, cam='push'),
  R(human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'walk', 'expr': 'happy'}, cam='left'))
t(6, "Your cat might also test you while you sleep. A paw on your face at five in the morning. Kneading on your chest. It's checking that you're still there, and maybe reminding you that breakfast is late.",
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'chest', 'pose': 'knead', 'expr': 'happy'}, cam='push'),
  CF('open', 'bedroom'),
  BF('sleepy', 'bedroom'))
t(6, "To pass the sleep test, try not to move your cat every time it settles on you. Give it cozy, safe spots around the house. And keep a calm routine, especially around meals, so those five a.m. wake up calls slowly fade away.",
  R(human={'pose': 'sitBack', 'expr': 'smile'}, cat={'mode': 'lap', 'pose': 'curl', 'expr': 'sleepy'}, cam='push'),
  {'tpl': 'insert', 'kind': 'bowl'},
  BF('smile'))

# ---- 7: RESULTS / ENDING ----
t(7, "So, did you pass?",
  CH(7, 'DID YOU PASS?', 'living', kicker='THE RESULTS'))
t(7, "Here's a hint. In a 2017 study at Oregon State University, cats were offered a choice between food, toys, interesting smells, and a person to interact with. Half of the cats chose time with a human, even over food.",
  CARDS([['FOOD', 'food'], ['TOYS', 'toys'], ['SMELLS', 'smells'], ['A HUMAN', 'human']], 'OREGON STATE, 2017'),
  R(human={'pose': 'kneel', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, fx='hearts', cam='push'))
t(7, "In 2019, the same team ran an experiment called the secure base test. Each cat spent a few minutes in a new room with its owner, then alone, and then with its owner again.",
  LAB(cam='left'),
  R(set='office', human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'walk', 'expr': 'open'}, cam='push'),
  CF('wide', 'office'))
t(7, "Most cats, about two out of three, showed what scientists call secure attachment. When their owner came back, they relaxed, greeted them, and calmly went back to exploring. That's almost exactly the same rate seen in human babies.",
  BARS([['SECURE', 0.64, '~64%'], ['INSECURE', 0.36, '~36%']], w='Most'),
  R(set='office', human={'pose': 'sit', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, fx='hearts', cam='pushClose'))
t(7, "The researchers also found that this attachment style stayed fairly stable, even after the cats took a training and socialization class. The bond a cat forms with its human seems to be a deep and lasting part of who it is.",
  LAB(cam='push'),
  CF('blink', 'office'))
t(7, "In other words, for many cats, their favorite human isn't just a food machine. You're their safe base in a big, unpredictable world.",
  BF('awe'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, fx='hearts', cam='push'))
t(7, "So let's review. Slow blink back. Respect the belly. Talk to your cat. Play instead of punishing. Stay calm about gifts. And let your cat sleep near you in peace.",
  CARDS([['SLOW BLINK BACK', 'blink'], ['RESPECT THE BELLY', 'belly'], ['TALK TO YOUR CAT', 'Talk'], ["PLAY, DON'T PUNISH", 'Play'], ['STAY CALM ABOUT GIFTS', 'calm'], ['LET IT SLEEP NEAR YOU', 'sleep']], 'HOW TO PASS'))
t(7, "And remember, every cat is an individual. Some cats will give you all six tests in one afternoon. Others take months to trust someone new. Go at your cat's pace, and let it come to you.",
  CF('open'),
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'walk', 'expr': 'happy'}, cam='left'))
t(7, "Every one of these tests is really the same question: can I trust you? And every time you answer with patience, your cat trusts you a little bit more.",
  CF('blink'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'chest', 'pose': 'loaf', 'expr': 'happy'}, fx='hearts', cam='pushClose'))
t(7, "Which test has your cat given you? Tell me in the comments, and subscribe for more cat science.",
  {'tpl': 'end', 'question': 'Which test did YOUR cat give you?'})
