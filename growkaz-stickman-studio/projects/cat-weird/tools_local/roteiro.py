# Roteiro "12 Weird Cat Behaviors Finally Explained (Science)" (~15 min)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
CH = lambda n, s, st, **k: dict({'tpl': 'chapter', 'n': n, 'str': s, 'set': st, 'kicker': f'WEIRD THING #{n}'}, **k)
W = lambda pose='walk', **k: dict({'tpl': 'wild', 'cat': {'pose': pose}}, **k)

# ---- COLD OPEN ----
t(0, "Your cat pushes your phone off the table. It sits in an empty box instead of the expensive bed you bought. It stares at a blank wall for ten minutes.",
  {'tpl': 'table', 'obj': 'glass', 'cat': 'swat', 'push': 'phone', 'fall': True, 'cam': 'push'},
  R(cat={'mode': 'box', 'expr': 'smug'}, cam='pushClose'),
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, fx='corner', cam='left'))
t(0, "And at three in the morning, it suddenly races through the house like something is chasing it.",
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'zoom'}, fx='zoom'))
t(0, "Cats are some of the strangest animals we share our homes with. But almost every weird thing they do has a real, scientific reason.",
  BF('confused'),
  R(set='lab', doc=True, cam='push'))
t(0, "Today, we're finally explaining twelve of the weirdest cat behaviors. Some of the answers are sweet. Some are a little creepy. And one of them, scientists are still arguing about.",
  {'tpl': 'title', 'lines': ['12 WEIRD CAT BEHAVIORS', 'FINALLY EXPLAINED'], 'sub': 'BY SCIENCE'})

t(0, "Before we start, keep count. Every time you hear a behavior your cat does, add one point. At the end, tell me your cat's score in the comments.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'smug'}, cam='push'))
# ---- 1: KNEADING ----
t(1, "Weird thing number one: making biscuits.",
  CH(1, 'MAKING BISCUITS', 'living'))
t(1, "Your cat climbs onto your lap, and starts pushing its paws into you, left, right, left, right, like it's kneading bread dough.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'knead', 'expr': 'sleepy'}, cam='pushClose'),
  {'tpl': 'insert', 'kind': 'paws'})
t(1, "This starts on the very first day of a cat's life. Newborn kittens knead their mother's belly to help the milk flow while they nurse.",
  {'tpl': 'kittens', 'mode': 'knead', 'cam': 'pushClose'})
t(1, "Most cats never really grow out of it. When an adult cat feels safe, warm, and happy, that old kitten feeling comes back, and so do the paws.",
  BP('neoteny'),
  CF('sleepy'))
t(1, "Some cats even drool, or suck on a blanket while they knead. It's the same nursing memory.",
  R(human={'pose': 'sitBack', 'expr': 'smile'}, cat={'mode': 'chest', 'pose': 'knead', 'expr': 'sleepy'}, blanket=True, cam='push', fx='hearts'))
t(1, "Cats that were taken away from their mothers very early often knead more as adults, and for longer. Kneading seems to be a way for cats to calm themselves down, a bit like a child sucking their thumb.",
  R(human={'pose': 'sitBack', 'expr': 'smile'}, cat={'mode': 'lap', 'pose': 'knead', 'expr': 'sleepy'}, cam='right'),
  CF('sleepy'))
t(1, "There's a second reason too. Cats have scent glands between their toes. Every push leaves a little bit of their smell on you.",
  {'tpl': 'insert', 'kind': 'paws', 'fx': 'scent'},
  CF('smug'))
t(1, "So kneading means two things at once. I feel like a happy kitten, and you belong to me.",
  CF('blink'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'knead', 'expr': 'happy'}, cam='pull', fx='hearts'))
t(1, "If the claws hurt, don't push your cat away. Just put a thick blanket on your lap.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'lap', 'pose': 'knead', 'expr': 'sleepy'}, blanket=True, cam='left'))

# ---- 2: HEADBUTTS ----
t(2, "Weird thing number two: the headbutt.",
  CH(2, 'THE HEADBUTT', 'living'))
t(2, "Your cat walks up and bonks its head right into your face, your hand, or your legs. Sometimes hard enough to hurt.",
  R(human={'pose': 'kneel', 'expr': 'surprised'}, cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, cam='pushClose'),
  CF('happy'))
t(2, "Scientists call this bunting. Cats have scent glands on their cheeks, their chin, and their forehead.",
  BP('glands'))
t(2, "When your cat bunts you, it's mixing its scent with yours, making a shared family smell. Cats in a friendly colony do exactly the same thing with each other.",
  R(cats='groom', cam='push', fx='scent'),
  R(cats='colony', cam='pull'))
t(2, "You'll notice your cat rubbing doorways, table legs, and furniture too. That's building a scent map of the house, a map that tells your cat: this is home, and everything here is safe.",
  BP('territory'),
  R(cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, cam='push', fx='scent'))
t(2, "It's one of the highest compliments a cat can give. A cat would never bunt someone it didn't trust, because to bunt you, it has to get its face very close to yours.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'shoulder', 'pose': 'rub', 'expr': 'happy'}, cam='pushClose', fx='hearts'))
t(2, "So the next time you get headbutted, gently lean in and let your cat rub its cheek on you. You're being welcomed into the family.",
  CF('blink'))

# ---- 3: SLOW BLINK ----
t(3, "Weird thing number three: the slow blink.",
  CH(3, 'THE SLOW BLINK', 'living'))
t(3, "Your cat looks at you from across the room, and then slowly, almost sleepily, closes its eyes. Then opens them again.",
  CF('stare'),
  CF('blink'))
t(3, "For a cat, a direct stare is a threat. Closing your eyes in front of someone means you trust them completely.",
  W('crouch', danger=True, cam='push'),
  BP('blinkEyes'))
t(3, "In 2020, researchers at the University of Sussex found that when owners slow blinked at their cats, the cats slow blinked back.",
  R(set='lab', doc=True, cam='right', ov={'readout': ['UNIV. OF SUSSEX', '2020'], 'w': '2020'}))
t(3, "Cats were also more likely to approach a stranger who slow blinked at them. Many people call it the cat kiss.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['NEUTRAL FACE', 0.35, 'less'], ['SLOW BLINK', 0.85, 'MORE']], 'w': 'approach'},
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'blink'}, cam='pushClose', fx='hearts'))
t(3, "Researchers think the slow blink may have started as a way for cats to avoid fights. Over thousands of years of living with humans, it turned into a friendly greeting.",
  R(cats='groom', cam='pull'),
  CF('blink'))
t(3, "Try it right now if your cat is nearby. Relax your face, narrow your eyes, and close them slowly. You might just get a kiss back.",
  BF('sleepy'),
  BF('happy'))

t(3, "You can even use the slow blink to calm a nervous cat, at the vet, or when you meet a shy cat for the first time. It's the simplest way to say: I come in peace.",
  R(set='lab', doc=True, cat={'mode': 'table', 'pose': 'sit', 'expr': 'blink'}, cam='push'),
  CF('blink'))

# ---- 4: GIFTS ----
t(4, "Weird thing number four: the gifts.",
  CH(4, 'THE GIFTS', 'living'))
t(4, "You open the door in the morning, and there it is. A mouse, a bird, a lizard, or a sock, placed right where you'll find it.",
  R(human={'pose': 'stand', 'expr': 'surprised'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'smug'}, door=True, fx='gift', cam='push'),
  BF('shocked'))
t(4, "Even a perfectly fed cat is still a hunter. The urge to hunt isn't controlled by hunger. It's wired into the brain.",
  W('crouch', mouse=True, cam='right'),
  BP('brain'))
t(4, "In the wild, a mother cat brings prey back to the nest to teach her kittens. First dead prey, then injured prey, so they can practice.",
  BP('preyCycle'))
t(4, "One popular theory says your cat is doing the same thing for you. You're a big, clumsy, terrible hunter, and your cat is trying to teach you.",
  CF('smug'),
  BF('confused'))
t(4, "Another explanation is simpler. Home is the safest place to eat, so cats carry their catch back to their territory, and then get distracted.",
  BP('territory'))
t(4, "If you want to protect local wildlife, a bright collar or a bell can help, and so can keeping your cat inside at dawn and dusk, when birds and small animals are most active.",
  R(cat={'mode': 'sill', 'pose': 'loaf', 'expr': 'open'}, cam='left'),
  W('crouch', mouse=True, cam='push'),
  CF('open'))
t(4, "Either way, please don't yell. To your cat, this was a proud moment. Calmly remove the gift, and give your cat a toy to hunt instead.",
  BF('worried'),
  R(human={'pose': 'stand', 'expr': 'smile', 'wand': True}, cat={'mode': 'floor', 'pose': 'jump'}, cam='right'))

# ---- 5: KNOCKING THINGS OVER ----
t(5, "Weird thing number five: knocking things off tables.",
  CH(5, 'GRAVITY TESTS', 'living'))
t(5, "Your cat sits next to a glass of water. It looks right at you. Then, slowly, it pushes the glass toward the edge.",
  {'tpl': 'table', 'obj': 'glass', 'cat': 'sit', 'human': 'stand', 'cam': 'push'},
  {'tpl': 'paw', 'obj': 'glass', 'mode': 'tap', 'taps': ['Tap', 'Tap', 'Push']})
t(5, "Cat paws are packed with sensitive nerve endings. Tapping an unknown object is how a hunter checks if it's alive, if it's dangerous, or if it's food.",
  BP('pawSensors'))
t(5, "Some cats also act like tiny scientists. Does it fall? Does it bounce? Does it make a noise? Every push is a little experiment, and the results are always exciting.",
  BP('tapQuestions'),
  {'tpl': 'table', 'obj': 'keys', 'cat': 'swat', 'push': 'push', 'fall': True, 'cam': 'left'})
t(5, "But there's another reason. Every time something crashes, you come running. You look at your cat. You talk to your cat.",
  {'tpl': 'table', 'obj': 'glass', 'cat': 'swat', 'push': 'crashes', 'fall': True, 'freeze': True},
  R(human={'pose': 'reach', 'expr': 'shocked'}, cat={'mode': 'table', 'pose': 'sit', 'expr': 'smug'}, cam='pushClose'))
t(5, "Your cat has learned that pushing things is the fastest way to get your attention. Bored indoor cats do it the most.",
  BP('loop'))
t(5, "The fix is not punishment. It's more play, and fewer breakable things on the edge of the table.",
  R(human={'pose': 'stand', 'expr': 'happy', 'wand': True}, cat={'mode': 'floor', 'pose': 'jump'}, cam='left'))

# ---- 6: BOXES & SQUARES ----
t(6, "Weird thing number six: boxes, and even squares.",
  CH(6, 'IF I FITS, I SITS', 'living'))
t(6, "You buy your cat a fancy new bed. Your cat ignores the bed, and climbs into the cardboard box it came in.",
  R(cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, boxes=True, cam='push'),
  R(cat={'mode': 'box', 'expr': 'smug'}, cam='pushClose'))
t(6, "A box is a hiding place. Cats are ambush hunters, but also prey for bigger animals. A small, enclosed space lets them watch the world while feeling safe.",
  W('crouch', danger=True, cam='push'),
  R(cat={'mode': 'box', 'expr': 'open'}, cam='left'))
t(6, "In one study at a Dutch animal shelter, newly arrived cats that were given a box calmed down much faster than cats without one.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['NO BOX', 0.85, 'STRESSED'], ['WITH A BOX', 0.35, 'CALM']], 'w': 'box'})
t(6, "Boxes are also warm. Cardboard holds heat, and cats prefer temperatures much warmer than we do.",
  BP('humanTemp'))
t(6, "But here's the really weird part. Cats will also sit inside a square that's just taped on the floor. No walls. No roof. Just tape.",
  R(cat={'mode': 'tapeWalk'}, tape=True, cam='push'),
  CF('smug'))
t(6, "In 2021, researchers asked owners to test this with an optical illusion called the Kanizsa square, a square that only exists because your brain fills in the missing lines.",
  BP('kanizsa'))
t(6, "Many cats sat inside the illusion, just like they sat in a real square. Your cat's brain may see the same imaginary edges that yours does.",
  R(cat={'mode': 'tape', 'expr': 'smug'}, tape=True, cam='pushClose', fx='hearts'))

t(6, "The study was small, and it was run by owners at home, so scientists want more research. But it suggests that, for a cat, safety isn't about walls. It's about the feeling of a boundary.",
  CF('open'),
  R(cat={'mode': 'tape', 'pose': 'loaf', 'expr': 'sleepy'}, tape=True, cam='left'))

# ---- 7: CHATTERING ----
t(7, "Weird thing number seven: chattering at birds.",
  CH(7, 'THE CHATTER', 'living'))
t(7, "Your cat sits at the window, watching a bird outside. Its jaw starts trembling, and it makes a strange clicking sound. Ek, ek, ek.",
  R(cat={'mode': 'sill', 'pose': 'sit', 'expr': 'wide'}, fx='chatter', cam='pushClose'),
  CF('wide'))
t(7, "Nobody knows for sure why cats do this, and scientists are still debating it.",
  R(set='lab', doc=True, cam='push'),
  BF('confused'))
t(7, "One idea is frustration. The cat sees prey, its hunting instincts switch on, but there's a window in the way. All that energy has to go somewhere.",
  R(cat={'mode': 'sill', 'pose': 'crouch', 'expr': 'stare'}, fx='chatter', cam='left'))
t(7, "Another idea is that the chattering is the cat rehearsing the killing bite, the fast jaw movement it would use on real prey.",
  W('crouch', mouse=True, cam='push'))
t(7, "And there's a stranger theory. Researchers in the Amazon reported a wild cat, a margay, imitating the calls of small monkeys, maybe to lure them closer.",
  W('walk', cam='right'),
  BF('surprised'))
t(7, "So when your cat chatters, it might be practicing, it might be frustrated, or it might be trying to talk to the bird.",
  R(cat={'mode': 'sill', 'pose': 'sit', 'expr': 'smug'}, fx='chatter', cam='push'))

t(7, "If your cat chatters a lot, it may need more chances to hunt. A few minutes with a feather wand right after window time can release all that bottled up energy.",
  R(human={'pose': 'stand', 'expr': 'happy', 'wand': True}, cat={'mode': 'floor', 'pose': 'jump'}, cam='push'),
  CF('happy'))

# ---- 8: ZOOMIES ----
t(8, "Weird thing number eight: the midnight zoomies.",
  CH(8, 'THE ZOOMIES', 'bedroom'))
t(8, "Everything is quiet. Then suddenly your cat explodes across the room, races down the hall, jumps on the sofa, and runs back again, for no reason at all.",
  R(cat={'mode': 'zoom'}, fx='zoom', cam='pull'),
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'zoom'}, cam='push'))
t(8, "Scientists call these frenetic random activity periods. And there's a simple explanation.",
  CF('wide'))
t(8, "In the wild, a cat would spend hours every day stalking, chasing, and pouncing. An indoor cat might sleep twelve to sixteen hours, and hunt nothing.",
  W('walk', cam='right'),
  BP('energy'))
t(8, "All that energy builds up, and it has to come out somehow. Usually all at once.",
  R(cat={'mode': 'zoom'}, fx='zoom', cam='left'))
t(8, "Cats are also naturally most active at dawn and dusk, which is why the zoomies often hit early in the morning or late at night.",
  BP('clock'))
t(8, "Zoomies right after using the litter box are also common. Some experts think it's simply relief. Others think it's an instinct to get away from the smell, so predators can't find them.",
  CF('smug'),
  R(cat={'mode': 'zoom'}, cam='push'))
t(8, "Want fewer night zoomies? Play hard with your cat in the evening, then feed a meal right after. Hunt, eat, sleep. Just like in the wild.",
  R(human={'pose': 'stand', 'expr': 'happy', 'wand': True}, cat={'mode': 'floor', 'pose': 'jump'}, cam='right'),
  {'tpl': 'insert', 'kind': 'bowl'},
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'bedFoot', 'pose': 'curl', 'expr': 'sleepy'}, fx='zzz'))

t(8, "And don't worry. Zoomies are a sign of a healthy, energetic cat. Young cats and kittens get them the most. If your cat zooms, it simply means its inner hunter is wide awake.",
  R(cats='kittensPlay', cam='push'),
  CF('happy'))

# ---- 9: STARING AT NOTHING ----
t(9, "Weird thing number nine: staring at nothing.",
  CH(9, 'STARING AT NOTHING', 'living', bars='scope'))
t(9, "Your cat suddenly freezes and stares at an empty corner, or a blank wall, or the ceiling. Its ears twitch. And you look, and see absolutely nothing.",
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, fx='corner', cam='push'),
  CF('stare', fx='freeze'))
t(9, "It's a little creepy. But there's no ghost. Your cat simply senses a world that you can't.",
  BF('worried'))
t(9, "First, hearing. Humans can hear up to about twenty kilohertz. Cats can hear up to around sixty four kilohertz, one of the widest ranges of any mammal.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['HUMAN', 0.3, '20 kHz'], ['CAT', 0.95, '64 kHz']], 'w': 'Cats'})
t(9, "A mouse moving inside the wall, or a tiny insect buzzing near the ceiling, is loud and clear to your cat.",
  R(cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'stare'}, fx='wallMouse', cam='right'),
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, fx='ceilingBug', cam='up'))
t(9, "Second, vision. A 2014 study found that cats, and many other mammals, can see some ultraviolet light. Patterns that are invisible to us may glow for them.",
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'wide'}, fx='uv', cam='push'))
t(9, "And third, motion. A cat's eyes are built to catch the tiniest movement. Even a speck of dust floating in the light can look like a target.",
  CF('stare', fx='dustTarget'))
t(9, "So your cat isn't seeing ghosts. It's watching a show that you don't have a ticket for.",
  CF('smug'))

t(9, "One important note. If an older cat stares at walls while also seeming lost, walking in circles, or crying loudly at night, talk to your vet. Those can be signs of a health problem.",
  R(set='lab', doc=True, cat={'mode': 'table', 'pose': 'sit', 'expr': 'open'}, cam='push'))

# ---- 10: SITTING ON YOUR LAPTOP ----
t(10, "Weird thing number ten: sitting on your laptop.",
  CH(10, 'THE KEYBOARD', 'office'))
t(10, "The moment you start working, your cat walks across your keyboard, and lies down right on top of it.",
  R(set='office', human={'pose': 'sit', 'expr': 'neutral'}, cat={'mode': 'keyboard', 'pose': 'walk'}, cam='push'),
  {'tpl': 'insert', 'kind': 'keyboard'})
t(10, "First, a laptop is warm. It's a heated bed, right in front of you.",
  R(set='office', human={'pose': 'sit', 'expr': 'sad'}, cat={'mode': 'keyboard', 'pose': 'loaf', 'expr': 'sleepy'}, fx='heat', cam='pushClose'))
t(10, "Second, think about it from your cat's point of view. You're staring at this glowing thing for hours, instead of at them.",
  CF('smug'),
  BP('catLogic'))
t(10, "Sitting on it is the fastest way to become the center of your attention again. And it works, every single time.",
  R(set='office', human={'pose': 'sit', 'expr': 'happy'}, cat={'mode': 'keyboard', 'pose': 'sit', 'expr': 'happy'}, cam='left', fx='hearts'))
t(10, "Third, it smells like you. Your hands touch the keyboard all day long, so it's covered in your scent.",
  R(set='office', human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'keyboard', 'pose': 'curl', 'expr': 'sleepy'}, fx='scent', cam='push'))
t(10, "And for some cats, it's simply the best seat in the house. Right between you and whatever has your attention, where nothing can happen without them knowing about it.",
  R(set='office', human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'keyboard', 'pose': 'sit', 'expr': 'smug'}, cam='pushClose'),
  CF('smug'))
t(10, "Try putting a warm blanket or a cat bed right next to your laptop. Many cats will happily take the seat beside you instead.",
  R(set='office', human={'pose': 'sit', 'expr': 'happy'}, cat={'mode': 'bedNext', 'pose': 'curl', 'expr': 'sleepy'}, cam='right'))

# ---- 11: PET, PET, BITE ----
t(11, "Weird thing number eleven: the love bite.",
  CH(11, 'PET, PET, BITE', 'living'))
t(11, "Your cat is purring on your lap. You're petting it. Everything is perfect. And then, out of nowhere, it bites you.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, cam='push', fx='hearts'),
  R(human={'pose': 'sitBack', 'expr': 'shocked'}, cat={'mode': 'lap', 'pose': 'sit', 'expr': 'wide'}, cam='pushClose', fx='bite'))
t(11, "This is called petting induced aggression, and it's very common. Your cat isn't being mean. It simply had too much.",
  BP('petMeter'))
t(11, "Cats are very sensitive to touch, and repeated stroking in the same spot can go from pleasant to irritating, and then to overwhelming.",
  BP('touchMap'))
t(11, "But your cat almost always warns you first. Watch for a twitching tail, ears turning sideways, skin rippling on the back, or a sudden stop in purring.",
  BP('warning2'),
  CF('smug'))
t(11, "When you see those signs, stop petting, and let your cat decide what happens next. Short sessions of petting on the cheeks and chin usually work best.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, cam='push'))

t(11, "Every cat has a different limit. Some love long petting sessions. Others only want a few strokes. Count how many your cat enjoys before the warning signs appear, and stop just before that number.",
  R(human={'pose': 'sitBack', 'expr': 'smile'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, cam='left'),
  CF('happy'))

# ---- 12: THE BUTT ----
t(12, "And weird thing number twelve: the butt in your face.",
  CH(12, 'THE BUTT', 'living'))
t(12, "You're relaxing on the sofa, and your cat walks over, turns around, lifts its tail, and puts its rear end right in your face.",
  R(human={'pose': 'sitBack', 'expr': 'shocked'}, cat={'mode': 'lap', 'pose': 'stand', 'tail': 'up', 'expr': 'happy'}, cam='pushClose'),
  BF('disgusted'))
t(12, "As rude as it feels, this is actually a compliment.",
  CF('blink'))
t(12, "When two friendly cats meet, they sniff each other's faces, and then each other's rear ends. Glands back there carry a chemical ID card, like a name tag.",
  R(cats='groom', cam='push', fx='scent'),
  BP('pheromone'))
t(12, "A raised tail is one of the clearest friendly signals a cat can give. Cats that are scared or unsure keep their tail low, and their rear end hidden.",
  R(human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'walk', 'tail': 'up'}, cam='push'))
t(12, "Some cats even do it with their tail curled at the tip, like a question mark. That little hook is an extra happy hello.",
  R(cat={'mode': 'floor', 'pose': 'walk', 'tail': 'up', 'expr': 'happy'}, cam='pushClose'))
t(12, "So when your cat shows you its butt, it's saying: I trust you, and you're welcome to check my ID. You don't have to accept the offer.",
  CF('smug'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, cam='pull', fx='hearts'))

t(12, "It also goes back to kittenhood. Kittens lift their tails so their mother can clean them, and some adult cats may still offer you the same trust.",
  {'tpl': 'kittens', 'cam': 'push'},
  CF('happy'))

# ---- END ----
t(13, "So here's what all twelve weird behaviors have in common.",
  R(cats='colony', cam='pull'))
t(13, "Your cat is a tiny wild hunter, living in a human world. Kneading, bunting, and bringing gifts come from family life. Pushing things, chattering, and zoomies come from the hunt.",
  W('crouch', mouse=True, cam='push'),
  R(cat={'mode': 'zoom'}, fx='zoom', cam='left'))
t(13, "And the slow blink, the love bite, and even the butt in your face, are all your cat's way of talking to you, in a language we're only starting to understand.",
  CF('blink'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'chest', 'pose': 'curl', 'expr': 'sleepy'}, cam='pushClose', fx='hearts'))
t(13, "Your cat isn't weird. It's just being a cat.",
  {'tpl': 'title', 'lines': ["YOUR CAT ISN'T WEIRD.", "IT'S JUST BEING A CAT."], 'sub': None})
t(13, "Which of these twelve does your cat do the most? Tell me in the comments, and subscribe for more cat science.",
  {'tpl': 'end', 'question': 'Which one does YOUR cat do?'})
