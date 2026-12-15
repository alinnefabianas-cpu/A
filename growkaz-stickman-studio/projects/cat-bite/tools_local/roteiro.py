# Roteiro "Why Does My Cat Bite Me? What Your Cat Is Trying to Tell You | Feline Psychology" (~16 min)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
H = lambda pose='sitBack', expr='smile': {'pose': pose, 'expr': expr}
C = lambda mode='floor', pose='sit', expr='open': {'mode': mode, 'pose': pose, 'expr': expr}
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
BARS = lambda rows, w=None: {'tpl': 'data', 'kind': 'bars', 'rows': rows, 'w': w}
CH = lambda n, s, st, kicker=None, **k: dict({'tpl': 'chapter', 'n': n, 'str': s, 'set': st, 'kicker': kicker or f'BITE #{n}'}, **k)
LAB = lambda **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
VS = lambda l, r, w, **k: BP('versus', l=l, r=r, w=w, **k)
LAP = lambda e='happy', **k: R(human=H('sitBack', 'happy'), cat=C('lap', 'loaf', e), **k)
BITE = lambda **k: R(human=H('sitBack', 'shocked'), cat=C('lap', 'sit', 'wide'), fx='bite', **k)

# ---- 0: COLD OPEN ----
t(0, "You're on the couch. Your cat climbs into your lap, purring, eyes half closed. You stroke its back. Everything is perfect.",
  LAP('happy', fx='hearts', cam='push'),
  CF('sleepy'))
t(0, "And then, out of nowhere, chomp. Your cat bites your hand, jumps down, and walks away like nothing happened.",
  BITE(cam='pushClose'),
  CF('wide', fx='freeze'),
  R(cat=C('floor', 'walk', 'open'), cam='left'))
t(0, "If this has happened to you, you're not alone. Biting is one of the most common reasons people search for help with their cats. And one of the most misunderstood.",
  BF('confused'),
  CF('stare'))
t(0, "Here's the thing. Your cat is almost never biting you out of the blue, and almost never out of hate. A bite is a message. A very short, very sharp sentence in cat language.",
  CF('open'),
  VS('OUT OF THE BLUE', 'A MESSAGE', 'message'))
t(0, "Today, we're going to decode that message. The different kinds of bites, what each one means, the warning signs that come before them, and how to stop them, using real feline psychology.",
  {'tpl': 'title', 'lines': ['WHY DOES MY', 'CAT BITE ME?'], 'sub': 'WHAT YOUR CAT IS TRYING TO TELL YOU'})
t(0, "One quick but serious note first. Cat bites can get infected easily. A cat's teeth are thin and sharp, so they push bacteria deep under the skin.",
  CF('stare'),
  CARDS([['THIN, SHARP TEETH', 'thin'], ['BACTERIA GO DEEP', 'bacteria']], 'IMPORTANT'))
t(0, "In a study from the Mayo Clinic, about one in three people who came in with a cat bite on the hand ended up in the hospital. So if a bite breaks the skin and the area gets red, swollen, or painful, see a doctor.",
  BARS([['CAT BITES TO THE HAND', 0.3, 'ABOUT 1 IN 3 HOSPITALIZED']], 'hospital'),
  BF('surprised', who='doc', s='lab'))

# ---- 1: LOVE BITES ----
t(1, "Let's start with the gentlest one. Bite number one: the love bite.",
  CH(1, 'THE LOVE BITE', 'living'))
t(1, "You're petting your cat, and it turns around and gives you a soft little nibble. No pain, no broken skin. Sometimes it even licks you right after.",
  LAP('happy', cam='pushClose'),
  CF('blink'))
t(1, "This usually comes from grooming. When cats that like each other groom each other, they don't just lick. They also nibble, especially around the head and neck.",
  R(cats='groom', cam='push'),
  CF('happy'))
t(1, "Scientists call this allogrooming, and it's one of the clearest signs of a social bond between cats. So when your cat nibbles you gently, there's a good chance it's treating you like family.",
  CARDS([['ALLOGROOMING', 'allogrooming'], ['SOCIAL BOND', 'bond'], ['YOU ARE FAMILY', 'family']], 'WHAT IT MEANS'),
  LAP('blink', fx='hearts', cam='push'))
t(1, "But here's the catch. A love bite can also be the first, polite version of a much less friendly message. Sometimes it means, I like you, and also, that's enough now.",
  VS('LOVE BITE', "THAT'S ENOUGH", 'enough'),
  CF('stare'))
t(1, "The difference is in what comes next. If the nibbles get harder, faster, or come with a twitching tail, your cat is moving into bite number two.",
  BP('biteSigns'),
  CF('wide'))

# ---- 2: PETTING-INDUCED AGGRESSION ----
t(2, "Bite number two is the famous one. Petting induced aggression.",
  CH(2, 'TOO MUCH PETTING', 'living'))
t(2, "This is the bite from the start of the video. Your cat asked for attention, it seemed to enjoy it, and then it suddenly bit you.",
  LAP('happy', cam='push'),
  BITE(cam='pushClose'))
t(2, "It feels like a betrayal. But from your cat's side, it looks very different. To understand it, think of petting like a cup slowly filling with water.",
  BF('confused'),
  BP('petMeter'))
t(2, "The first few strokes feel great. But every stroke adds a little more stimulation. Some cats have a big cup. Others have a tiny one. And when the cup overflows, the cat needs it to stop, right now.",
  BP('petMeter'),
  CF('wide'))
t(2, "Scientists still debate exactly why this happens. Some think repeated touch becomes uncomfortable or even irritating. Others think it triggers a mild conflict: the cat wants contact, but also wants control.",
  LAB(cam='push'),
  CARDS([['TOUCH BUILDS UP', 'touch'], ['CONFLICT: CONTACT VS CONTROL', 'conflict']], 'WHY IT HAPPENS'))
t(2, "Either way, the bite isn't random. Your cat almost always warned you first. We just don't speak the language. So here are the warning signs.",
  CF('stare'),
  BP('biteSigns'))
t(2, "The tail starts twitching, or thumping against your leg. The ears rotate sideways or flatten back. The skin on the back ripples or twitches. And very often, the purring stops.",
  BP('biteSigns'),
  R(human=H('sitBack', 'smile'), cat=C('lap', 'sit', 'stare'), cam='pushClose'))
t(2, "Other signs are easy to miss. Your cat freezes. Its pupils get bigger. Or it turns its head and stares at your hand. That stare is the last warning before teeth.",
  CF('stare'),
  CF('wide', fx='freeze'))
t(2, "Where you touch matters too. In 2015, researchers in the UK stroked cats on different parts of the body and watched their reactions.",
  LAB(cam='left'),
  BP('touchMap'))
t(2, "The cats reacted best when they were touched around the face, especially the cheeks, near the scent glands. And they reacted worst near the base of the tail.",
  BP('touchMap'),
  R(cat=C('floor', 'rub', 'happy'), cam='pushClose'))
t(2, "And the belly? Many cats roll over to show it as a sign of trust, not as an invitation. Reach in, and you've walked straight into a trap with four sets of claws.",
  R(cat=C('sun', 'belly', 'happy'), cam='push'),
  VS('PET MY BELLY', 'I TRUST YOU', 'trust'),
  R(human=H('kneel', 'shocked'), cat=C('floor', 'swat', 'wide'), fx='bite', cam='pushClose'))
t(2, "Some cats simply have a lower tolerance than others. Genetics, early life, and past experiences all play a part. A cat that wasn't handled gently as a kitten may never love long petting sessions, and that's okay. It can still love you.",
  CF('open'),
  BARS([['CAT A: LOVES LONG PETTING', 0.9, 'BIG CUP'], ['CAT B: A FEW STROKES', 0.25, 'SMALL CUP']], 'tolerance'))
t(2, "The fix is simple. Pet for a few seconds, then stop and wait. If your cat pushes its head into your hand, it wants more. If it doesn't, you're done. Short, frequent sessions beat one long one.",
  CARDS([['PET A FEW SECONDS', 'seconds'], ['STOP AND WAIT', 'wait'], ['HEAD PUSH = MORE', 'pushes']], 'THE 3 SECOND RULE'),
  LAP('happy', fx='hearts', cam='push'))

# ---- 3: PLAY AGGRESSION ----
t(3, "Bite number three: the ankle ambush. Also known as play aggression.",
  CH(3, 'THE ANKLE AMBUSH', 'living'))
t(3, "You walk down the hallway, and suddenly your cat leaps out from behind the door and attacks your feet. Then it runs away at full speed.",
  R(human=H('walk', 'surprised'), cat=C('floor', 'crouch', 'wide'), cam='push'),
  R(human=H('stand', 'shocked'), cat=C('floor', 'swat', 'wide'), fx='bite', cam='pushClose'))
t(3, "This one has nothing to do with anger. It's hunting. Your cat is a predator, and its brain is built around one sequence. Stalk, pounce, catch, bring it home.",
  BP('preyCycle'),
  {'tpl': 'wild', 'cat': {'pose': 'crouch'}, 'cam': 'push'})
t(3, "A wild cat repeats that sequence many times a day, because it catches mice, and mice are small. An indoor cat has all that energy and nothing to hunt. So it hunts the only moving thing in the house. You.",
  BP('energy'),
  R(human=H('walk', 'smile'), cat=C('floor', 'crouch', 'stare'), cam='left'))
t(3, "This is most common in young cats, and in cats that live alone without another cat to play with.",
  R(cats='kittensPlay', cam='push'),
  CF('open'))
t(3, "Kittens learn how hard is too hard by playing with their brothers and sisters. Bite too hard, and the other kitten squeals and stops playing. That's how they learn a soft mouth.",
  R(cats='kittensPlay', cam='pushClose'),
  CARDS([['BITE TOO HARD', 'hard'], ['PLAY STOPS', 'stops'], ['LEARN A SOFT MOUTH', 'soft']], 'KITTEN SCHOOL'))
t(3, "A kitten taken from its litter too early, or raised alone, can miss that lesson. And if people played with it using their hands, it learned something else: hands are toys.",
  CF('wide'),
  VS('CUTE GAME', 'HANDS ARE TOYS', 'toys'))
t(3, "That kitten grows up into an adult cat with adult teeth. And the game isn't cute anymore.",
  R(human=H('sitBack', 'shocked'), cat=C('lap', 'swat', 'wide'), fx='bite', cam='pushClose'),
  BF('confused'))
t(3, "So the most important rule is this. Never use your hands or feet as toys. Not even once. Use a wand toy, so there's always distance between the teeth and your skin.",
  CARDS([['NO HANDS', 'hands'], ['NO FEET', 'feet'], ['USE A WAND TOY', 'wand']], 'THE RULE'),
  R(human=H('stand', 'smile'), cat=C('floor', 'swat', 'happy'), cam='push'))
t(3, "That's also why many experts recommend keeping kittens with their mother and littermates until at least eight weeks of age, and ideally longer. Those weeks are when a lot of cat manners are learned.",
  R(cats='pile', cam='push'),
  CARDS([['STAY WITH MOM', 'mother'], ['AT LEAST 8 WEEKS', 'eight'], ['CAT MANNERS', 'manners']], 'EARLY LIFE'))
t(3, "Play with your cat every day, ideally in two or three short sessions. Let it stalk, chase, and pounce. And let it actually catch the toy at the end, so the hunt feels complete.",
  R(human=H('stand', 'happy'), cat=C('floor', 'jump', 'happy'), cam='push'),
  BP('preyCycle'))
t(3, "Then give a small meal or a treat. Hunt, catch, eat, groom, sleep. That's the natural rhythm of a cat's day, and a cat that has done all of that is far less likely to ambush your ankles at midnight.",
  CARDS([['HUNT', 'Hunt'], ['CATCH', 'catch'], ['EAT', 'eat'], ['GROOM', 'groom'], ['SLEEP', 'sleep']], 'THE CAT RHYTHM'),
  R(cat=C('sun', 'curl', 'sleepy'), fx='zzz', cam='pushClose'))
t(3, "And if an ambush happens anyway, don't jerk your foot away or run. That makes you look even more like prey. Freeze, stay boring, and then toss a toy away from you to give the hunter a better target.",
  CARDS([["DON'T RUN", 'run'], ['FREEZE', 'Freeze'], ['TOSS A TOY', 'toss']], 'DURING AN AMBUSH'),
  CF('stare'))

# ---- 4: FEAR ----
t(4, "Bite number four is the most serious one. The fear bite.",
  CH(4, 'THE FEAR BITE', 'living'))
t(4, "A scared cat would always rather run than fight. Fighting is risky, even for the winner. So a cat only bites out of fear when it feels it has no other choice.",
  R(cat=C('floor', 'crouch', 'wide'), cam='pushClose'),
  CF('wide'))
t(4, "That usually means it feels trapped. Picked up when it didn't want to be. Pulled out from under the bed. Held down at the vet. Or cornered by a curious child.",
  CARDS([['PICKED UP', 'Picked'], ['PULLED OUT', 'Pulled'], ['HELD DOWN', 'Held'], ['CORNERED', 'cornered']], 'FEELING TRAPPED'),
  R(human=H('kneel', 'smile'), cat=C('box', 'loaf', 'wide'), cam='push'))
t(4, "A frightened cat looks very different from a playful one. The body crouches low. The ears go flat against the head. The pupils become huge. The tail tucks in or puffs up. And you might hear hissing or growling.",
  CARDS([['CROUCHED LOW', 'crouches'], ['EARS FLAT', 'flat'], ['HUGE PUPILS', 'pupils'], ['HISSING', 'hissing']], 'FEAR'),
  R(cat=C('floor', 'crouch', 'wide'), cam='pushClose'))
t(4, "A hiss is not an attack. It's a request. Please back off. And the best thing you can do is exactly that.",
  VS('ATTACK', 'PLEASE BACK OFF', 'request'),
  CF('wide'))
t(4, "Never corner a scared cat. Always leave it a way out. Get down low, look away, move slowly, and let the cat come to you, not the other way around.",
  CARDS([['LEAVE A WAY OUT', 'out'], ['LOOK AWAY', 'look'], ['LET IT COME TO YOU', 'come']], 'HOW TO HELP'),
  R(human=H('sitBack', 'smile'), cat=C('floor', 'walk', 'open'), cam='push'))
t(4, "The vet is one of the most common places for fear bites. You can make it easier by leaving the carrier out at home all the time, with a soft blanket and the occasional treat inside. Then the carrier stops meaning something scary is about to happen.",
  R(cat=C('box', 'loaf', 'happy'), cam='push'),
  CARDS([['LEAVE THE CARRIER OUT', 'carrier'], ['SOFT BLANKET', 'blanket'], ['TREATS INSIDE', 'treat']], 'CARRIER TRAINING'))
t(4, "And there's a twist. If a cat learns that hissing doesn't work, because people keep reaching in anyway, it may stop warning and go straight to biting. So respecting the hiss actually makes your cat safer to be around.",
  CF('stare'),
  BF('surprised'))

# ---- 5: REDIRECTED ----
t(5, "Bite number five is the strangest one. Redirected aggression.",
  CH(5, 'THE WRONG TARGET', 'living'))
t(5, "Picture this. Your cat is sitting at the window. Outside, a strange cat walks across the yard. Your cat's tail puffs up. Its whole body goes stiff.",
  R(cat=C('sill', 'sit', 'stare'), cam='push'),
  CF('wide'))
t(5, "It can't reach the intruder. But all that adrenaline has to go somewhere. You walk past, touch its back, and it turns around and attacks you.",
  R(human=H('stand', 'shocked'), cat=C('sill', 'swat', 'wide'), fx='bite', cam='pushClose'),
  BF('confused'))
t(5, "Your cat isn't angry at you. You were just the nearest target. That's why it's called redirected aggression.",
  VS('ANGRY AT YOU', 'WRONG TARGET', 'target'),
  CF('stare'))
t(5, "Triggers can be other cats outside, a loud noise, a strange smell on your clothes, or even a fight with another cat in the house.",
  CARDS([['CATS OUTSIDE', 'outside'], ['LOUD NOISES', 'noise'], ['STRANGE SMELLS', 'smell'], ['CAT FIGHTS', 'fight']], 'TRIGGERS'),
  R(cat=C('sill', 'sit', 'wide'), cam='push'))
t(5, "And here's what surprises people. A cat can stay worked up for a long time after the trigger is gone. Sometimes for hours.",
  BARS([['CALM AGAIN IN MINUTES', 0.3, 'SOMETIMES'], ['STILL TENSE FOR HOURS', 0.85, 'ALSO POSSIBLE']], 'hours'),
  CF('wide'))
t(5, "So if your cat looks puffed up and stiff, don't touch it, don't pick it up, and don't try to comfort it. Give it a quiet room and time. If the trigger is a cat outside, cover the bottom of the window for a while.",
  CARDS([["DON'T TOUCH", 'touch'], ['QUIET ROOM', 'quiet'], ['COVER THE WINDOW', 'window']], 'WHAT TO DO'),
  R(cat=C('box', 'loaf', 'sleepy'), set='bedroom', cam='push'))

# ---- 6: PAIN ----
t(6, "Bite number six is the one you should never ignore. The pain bite.",
  CH(6, 'THE PAIN BITE', 'lab'))
t(6, "If a cat that has always loved being touched suddenly starts biting, especially when you touch one particular spot, pain is suspect number one.",
  LAP('happy', cam='push'),
  BITE(cam='pushClose'),
  BF('confused'))
t(6, "Cats are masters at hiding pain. In the wild, looking weak makes you a target. So instead of limping or crying, a cat in pain often just becomes grumpy. It hides, it avoids being picked up, and it bites.",
  CF('stare'),
  {'tpl': 'wild', 'cat': {'pose': 'crouch'}, 'cam': 'push'},
  R(cat=C('box', 'loaf', 'wide'), cam='pushClose'))
t(6, "One of the biggest hidden causes is arthritis. In one study, about ninety percent of cats over twelve years old had signs of joint disease on their x rays. Most of their owners had no idea.",
  BARS([['CATS OVER 12 WITH JOINT DISEASE ON X-RAY', 0.9, 'ABOUT 90%']], 'ninety'),
  LAB(cam='push'))
t(6, "Picture a cat with sore hips. You stroke its lower back, right over the painful joints, and it bites. It isn't being mean. It's saying, that hurts.",
  BP('touchMap'),
  VS('MEAN', 'THAT HURTS', 'hurts'))
t(6, "Dental disease, ear infections, skin problems, and stomach pain can all do the same thing. That's why any sudden change in biting deserves a vet visit before anything else.",
  CARDS([['TEETH', 'Dental'], ['EARS', 'ear'], ['SKIN', 'skin'], ['STOMACH', 'stomach']], 'HIDDEN PAIN'),
  BF('smile', who='doc', s='lab'))
t(6, "Here's a clue that it's pain. The bite comes quickly, from the same spot every time, with no build up and no playful energy. Behavior that changes overnight is usually a medical problem, not a personality problem.",
  CARDS([['SAME SPOT', 'spot'], ['NO BUILD UP', 'build'], ['CHANGED OVERNIGHT', 'overnight']], 'PAIN CLUES'),
  CF('stare'))

# ---- 7: ATTENTION / LEARNED ----
t(7, "Bite number seven is the clever one. The bite that works.",
  CH(7, 'THE BITE THAT WORKS', 'bedroom'))
t(7, "It's five in the morning. You're asleep. Your cat wants breakfast. It meows. Nothing. It walks on your face. Nothing. Then it nibbles your toes, and you jump out of bed.",
  R(set='bedroom', human=H('sitBack', 'sleepy'), cat=C('floor', 'sit', 'open'), fx='meow', cam='push'),
  R(set='bedroom', human=H('sitBack', 'shocked'), cat=C('floor', 'swat', 'happy'), fx='bite', cam='pushClose'))
t(7, "Congratulations. You just taught your cat that biting gets breakfast. Cats are excellent learners. If something works, they'll do it again, and again, and again.",
  CARDS([['YOU IGNORE THE MEOW', 'meows'], ['CAT BITES', 'biting'], ['YOU GET UP', 'gets'], ['BREAKFAST', 'breakfast']], 'THE LOOP'),
  CF('smug', s='bedroom'))
t(7, "This is called learned behavior, and the solution is to make sure the bite stops working. That's the hard part, because it means not reacting at all. No getting up, no talking, no feeding right after a bite.",
  CARDS([["DON'T GET UP", 'getting'], ["DON'T TALK", 'talking'], ["DON'T FEED AFTER", 'feeding']], 'BREAK THE LOOP'),
  BF('confused', s='bedroom'))
t(7, "At the same time, give your cat what it actually needs in a better way. An automatic feeder for early breakfasts. Play and a meal before bedtime. And lots of attention when your cat is calm, not when it bites.",
  CARDS([['AUTOMATIC FEEDER', 'automatic'], ['PLAY BEFORE BED', 'bedtime'], ['REWARD CALM', 'calm']], 'GIVE IT A BETTER WAY'),
  R(set='bedroom', cat=C('floor', 'curl', 'sleepy'), fx='zzz', cam='push'))
t(7, "Expect it to get a little worse before it gets better. When an old trick stops working, cats often try harder for a few days. Stay consistent, and the bite disappears.",
  BARS([['FIRST FEW DAYS', 0.85, 'TRIES HARDER'], ['AFTER A COUPLE OF WEEKS', 0.2, 'GIVES UP THE BITE']], 'consistent'),
  CF('blink', s='bedroom'))

# ---- 8: WHAT NOT TO DO ----
t(8, "Now, let's talk about what not to do. Because some of the most common reactions make biting worse.",
  CH(8, 'WHAT NOT TO DO', 'living', kicker='WARNING'))
t(8, "Never hit, flick, or yell at your cat. Never spray it with water. It feels logical, but your cat doesn't connect the punishment with the bite. It connects the punishment with you.",
  BP('punish'),
  CF('wide'))
t(8, "And a cat that's afraid of you is a cat that's more likely to bite you, not less. You'd be turning a communication problem into a fear problem.",
  VS('PUNISHMENT', 'MORE FEAR, MORE BITES', 'fear'),
  R(cat=C('floor', 'crouch', 'wide'), cam='pushClose'))
t(8, "Don't yank your hand away when you're bitten, either. To a predator, something that suddenly pulls away is something to chase and hold on to. If you can, go still. The cat will usually let go on its own.",
  CARDS([["DON'T YANK", 'yank'], ['GO STILL', 'still'], ['IT LETS GO', 'go']], 'IF YOU GET BITTEN'),
  R(human=H('sitBack', 'surprised'), cat=C('lap', 'sit', 'stare'), cam='pushClose'))
t(8, "Don't force cuddles. Don't wake a sleeping cat by touching it. And don't let children pick up or chase a cat that hasn't agreed to it. Most bites to kids happen when the cat wanted to leave and couldn't.",
  CARDS([['NO FORCED CUDDLES', 'cuddles'], ["DON'T WAKE IT", 'wake'], ['TEACH KIDS GENTLY', 'children']], 'ALSO AVOID'),
  R(cat=C('sun', 'curl', 'sleepy'), fx='zzz', cam='push'))
t(8, "And don't assume your cat is just mean. Labels like mean, spiteful, or evil make us stop asking the real question. What is my cat trying to tell me?",
  BF('confused'),
  CF('stare'))

# ---- 9: HOW TO BUILD TRUST ----
t(9, "So how do you raise a cat that almost never bites? It comes down to one idea that cat behaviorists keep coming back to. Choice.",
  CH(9, 'HOW TO BUILD TRUST', 'living', kicker='THE SOLUTION'))
t(9, "In 2021, researchers at Nottingham Trent University tested a simple set of guidelines for interacting with cats. They called it the CAT approach.",
  LAB(cam='push'),
  BP('catRule'))
t(9, "C is for choice and control. Let the cat decide if it wants to interact. Offer your hand and let the cat come to you. If it walks away, that's an answer.",
  BP('catRule'),
  R(human=H('sitBack', 'smile'), cat=C('floor', 'rub', 'happy'), cam='push'))
t(9, "A is for attention. Watch the body language we've talked about. The tail, the ears, the skin, the purr. If anything changes, stop.",
  BP('catRule'),
  BP('biteSigns'))
t(9, "T is for touch. Stick to the places most cats like, the cheeks, the chin, and the base of the ears. Be careful with the belly, the tail, and the lower back.",
  BP('catRule'),
  BP('touchMap'))
t(9, "When people followed these guidelines, cats showed more friendly behavior and fewer signs of discomfort and aggression. Even people who thought they already knew cats got better results.",
  BARS([['NORMAL PETTING', 0.7, 'MORE DISCOMFORT'], ['CAT GUIDELINES', 0.35, 'FRIENDLIER CATS']], 'guidelines'),
  LAP('blink', fx='hearts', cam='push'))
t(9, "There's one more tool that works surprisingly well. The slow blink. Look at your cat, close your eyes slowly, and open them again. Cats often blink back. It's a way of saying, I'm not a threat.",
  BP('blinkEyes'),
  CF('blink'))
t(9, "And give your cat a life that meets its needs. Daily hunting play. High places to watch from. Hiding spots. Predictable routines. A cat that feels safe and satisfied has very little reason to bite.",
  CARDS([['DAILY PLAY', 'play'], ['HIGH PLACES', 'High'], ['HIDING SPOTS', 'Hiding'], ['ROUTINE', 'routines']], 'A SAFE CAT'),
  R(cat=C('shelf', 'loaf', 'happy'), cam='up'))
t(9, "If you're working with a cat that bites a lot, start small. Sit near it without touching. Offer one finger at nose height and let it sniff. If it rubs its cheek on you, give one or two strokes on the cheek, then stop. Slowly, you build a history of touch that always ends before it's too much.",
  R(human=H('sitBack', 'smile'), cat=C('floor', 'sit', 'open'), cam='push'),
  CARDS([['SIT NEARBY', 'Sit'], ['ONE FINGER TO SNIFF', 'finger'], ['ONE OR TWO STROKES', 'strokes'], ['STOP BEFORE TOO MUCH', 'much']], 'START SMALL'),
  R(cat=C('floor', 'rub', 'happy'), cam='pushClose'))
t(9, "If the biting is frequent, severe, or getting worse, talk to your vet first, and then to a qualified cat behaviorist. There's no shame in it. Some bites have causes you just can't see from the outside.",
  BF('smile', who='doc', s='lab'),
  CF('open'))

# ---- 10: RECAP + END ----
t(10, "So, let's put it all together. Seven bites, seven messages.",
  CF('open'))
t(10, "The love bite says, you're family. The petting bite says, that's enough. The ankle ambush says, I need to hunt. The fear bite says, let me go. The redirected bite says, you were in the way. The pain bite says, that hurts. And the bite that works says, you taught me this.",
  CARDS([['LOVE: YOU ARE FAMILY', 'family'], ["PETTING: THAT'S ENOUGH", 'enough'], ['AMBUSH: I NEED TO HUNT', 'hunt'], ['FEAR: LET ME GO', 'go'], ['REDIRECTED: WRONG TARGET', 'way'], ['PAIN: THAT HURTS', 'hurts'], ['LEARNED: YOU TAUGHT ME', 'taught']], 'THE 7 BITES'))
t(10, "And if you do get bitten, wash the wound right away with soap and warm water, and keep an eye on it. Redness, swelling, heat, or pain that gets worse over the next day means it's time to see a doctor.",
  CARDS([['SOAP AND WATER', 'soap'], ['WATCH IT', 'eye'], ['WORSE? SEE A DOCTOR', 'doctor']], 'AFTER A BITE'),
  BF('smile', who='doc', s='lab'))
t(10, "Your cat isn't trying to hurt you. In almost every case, it tried to tell you something more gently first. The bite is what happens when the quieter message gets missed.",
  CF('blink'),
  LAP('happy', cam='push'))
t(10, "So next time your cat's tail starts to twitch, or its ears turn sideways, you'll know what to do. Stop, listen, and give it a choice. Your hands will thank you.",
  BP('biteSigns'),
  R(human=H('sitBack', 'happy'), cat=C('lap', 'loaf', 'blink'), fx='hearts', cam='pushClose'))
t(10, "What kind of bite does your cat give you? Tell me in the comments. And if you want to understand your cat even better, check out the next video.",
  {'tpl': 'end', 'question': 'Which bite does YOUR cat give?'})
