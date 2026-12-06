# Roteiro "8 Daily Habits That Make Your Cat Love You" (~15 min)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
CH = lambda n, s, st, **k: dict({'tpl': 'chapter', 'n': n, 'str': s, 'set': st, 'kicker': f'HABIT {n}'}, **k)

# ---- COLD OPEN ----
t(0, "Some cats run to the door when their human comes home. They sleep on their lap, follow them from room to room, and purr the moment they're touched.",
  R(human={'pose': 'stand', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'walk', 'tail': 'up'}, door=True, cam='push'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, cam='pushClose', fx='hearts'))
t(0, "Other cats barely look up. Same species, same food, same kind of home. So what's the difference?",
  R(human={'pose': 'stand', 'expr': 'sad'}, cat={'mode': 'shelf', 'pose': 'loaf', 'expr': 'sleepy'}, cam='left'),
  BF('confused'))
t(0, "Scientists who study cats have found that it's often not about the cat at all. It's about tiny things the human does every single day.",
  R(set='lab', doc=True, cam='push'),
  CF('smug'))
t(0, "Most owners have no idea they're doing them, or not doing them. Today, you'll learn eight daily habits that can make your cat trust you more, and love you more.",
  {'tpl': 'title', 'lines': ['8 DAILY HABITS THAT MAKE', 'YOUR CAT LOVE YOU'], 'sub': '99% OF OWNERS HAVE NO IDEA'})
t(0, "And stick around until the end, because there are also three common habits that quietly destroy your cat's trust.",
  BF('worried'),
  CF('wide'))

# ---- HABIT 1: SLOW BLINK ----
t(1, "Habit number one: the slow blink.",
  CH(1, 'THE SLOW BLINK', 'living'))
t(1, "In the animal world, a long, direct stare is a threat. Predators stare at prey. Rival cats stare each other down before a fight.",
  {'tpl': 'wild', 'cat': {'pose': 'crouch'}, 'danger': True, 'cam': 'push'},
  CF('stare'))
t(1, "So when a cat looks at you and slowly closes its eyes, it's doing the opposite. It's saying: I trust you. I'm not a threat, and I know you're not either.",
  CF('blink'),
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'blink'}, cam='pushClose', fx='hearts'))
t(1, "In 2020, psychologists at the University of Sussex tested this. They asked owners to slow blink at their cats, and filmed what happened.",
  R(set='lab', doc=True, cam='right', ov={'readout': ['UNIV. OF SUSSEX', '2020'], 'w': '2020'}))
t(1, "The cats slow blinked back much more often. And when a stranger slow blinked, cats were more likely to walk over to that stranger.",
  BP('blinkEyes'),
  {'tpl': 'data', 'kind': 'bars', 'rows': [['NEUTRAL FACE', 0.35, 'less'], ['SLOW BLINK', 0.85, 'MORE']], 'w': 'stranger'})
t(1, "Researchers think the slow blink may have started as a way for cats to avoid conflict. Over thousands of years living with us, it became a way to say hello.",
  CF('blink'))
t(1, "Here's how to do it. Look at your cat with a soft face. Narrow your eyes, like a relaxed smile. Then close them slowly for a second or two, and open them again.",
  BF('smile'),
  BF('sleepy'),
  BF('happy'))
t(1, "Cats also slow blink at each other. You'll often see it between cats who are friends, lying in the sun, completely relaxed.",
  R(cats='groom', cam='push', fx='hearts'))
t(1, "Don't worry if your cat doesn't blink back right away. Some shy cats need days of practice before they answer. Keep it gentle, and never force eye contact.",
  CF('open'))
t(1, "Don't stare while you wait. Look slightly away, and give your cat a moment.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'open'}, cam='left'))
t(1, "You can even use the slow blink to calm a nervous cat, at the vet, or when meeting a new cat for the first time.",
  R(set='lab', doc=True, cat={'mode': 'table', 'pose': 'sit', 'expr': 'blink'}, cam='push'))
t(1, "If your cat blinks back, congratulations. You just had a real conversation in cat language. Do it a few times every day, especially when your cat is relaxed.",
  CF('blink'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'blink'}, cam='pushClose', fx='hearts'))

# ---- HABIT 2: LET THEM CHOOSE ----
t(2, "Habit number two: let your cat make the first move.",
  CH(2, 'LET THEM CHOOSE', 'living'))
t(2, "Most of us greet a cat the way we'd greet a dog. We walk straight over, bend down, and reach for its head.",
  R(human={'pose': 'reach', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, cam='push'))
t(2, "To a cat, a giant creature looming over it and grabbing at its face is not friendly. It's a little scary.",
  CF('wide'),
  BF('surprised'))
t(2, "Cats are both hunters and prey animals, and having a choice is one of the most important things for their sense of safety.",
  BP('catLogic'))
t(2, "In 2021, researchers in England tested simple handling rules in a cat shelter. They called it the CAT approach.",
  R(set='lab', doc=True, cam='push', ov={'readout': ['THE CAT RULE', '2021'], 'w': 'CAT'}))
t(2, "C is for choice and control: let the cat decide whether it wants to be touched. A is for attention: watch its body language. T is for touch: stick to the places cats like best.",
  BP('catRule'))
t(2, "When people followed these rules, cats became friendlier, more affectionate, and showed fewer signs of stress and aggression.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['AFFECTION', 0.85, 'UP'], ['AGGRESSION', 0.3, 'DOWN']], 'w': 'friendlier'})
t(2, "Watch your cat's tail as you approach. A tail held high, sometimes with a little hook at the tip, means your cat is happy to see you.",
  R(human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'walk', 'tail': 'up'}, cam='push'))
t(2, "So try this instead. Sit or crouch down, turn slightly sideways, and offer one finger at your cat's nose height, like a cat touching noses.",
  R(human={'pose': 'kneel', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'walk'}, cam='pushClose'))
t(2, "If your cat sniffs and rubs its cheek on your hand, that's a yes. If it sniffs and walks away, that's a no, and that's okay too.",
  R(human={'pose': 'kneel', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, cam='push', fx='scent'),
  CF('happy'))
t(2, "When you pet your cat, let it lead. Many cats like to push their head into your hand, guiding you to the exact spot they want.",
  R(human={'pose': 'sit', 'expr': 'smile', 'pet': True}, cat={'mode': 'lap', 'pose': 'rub', 'expr': 'happy'}, cam='pushClose'))
t(2, "And don't follow a cat that's walking away. Give it space, and you'll often find it comes back on its own a few minutes later.",
  R(human={'pose': 'sit', 'expr': 'neutral'}, cat={'mode': 'floor', 'pose': 'walk'}, cam='right'),
  CF('blink'))
t(2, "Cats that feel in control usually come back for more. The less you chase your cat, the more your cat will choose you.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lapArrive'}, cam='left', fx='hearts'))

# ---- HABIT 3: VOICE ----
t(3, "Habit number three: talk to your cat, the right way.",
  CH(3, 'USE YOUR CAT VOICE', 'living'))
t(3, "Many people feel silly talking to their cat. But your voice matters more than you think.",
  BF('smile'))
t(3, "In 2019, a study in Japan found that cats can recognize their own names. Even when other words sounded similar, cats reacted when they heard their name.",
  R(set='lab', doc=True, cam='right', ov={'readout': ['CATS KNOW', 'THEIR NAMES'], 'w': 'names'}),
  CF('open'))
t(3, "And in 2022, researchers in Paris discovered something even sweeter. Cats reacted strongly when their owner spoke to them in a high, soft, sing song voice, the way we talk to babies.",
  BP('voicePitch'))
t(3, "But here's the twist. When a stranger used that same voice, most cats barely cared. The magic only worked with their own human.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['STRANGER', 0.25, 'meh'], ['YOU', 0.9, 'EARS UP!']], 'w': 'stranger'})
t(3, "Talking to your cat also tells it where you are and what you're doing. For an animal that relies on hearing, that's very reassuring.",
  R(human={'pose': 'stand', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'open', 'tail': 'up'}, cam='left'))
t(3, "That means your cat has learned the special sound of your voice. It's part of your private language.",
  CF('blink'))
t(3, "Some cats even answer back. A short chirp or a little trill when you say their name is one of the friendliest sounds a cat can make.",
  R(human={'pose': 'stand', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'happy', 'meow': True, 'tail': 'up'}, cam='pushClose'))
t(3, "So say good morning. Use your cat's name in a happy tone, especially before good things, like food, treats, or play.",
  R(set='bedroom', human={'pose': 'sit', 'expr': 'happy'}, cat={'mode': 'bedFoot', 'pose': 'sit', 'expr': 'happy'}, cam='push'),
  {'tpl': 'insert', 'kind': 'bowl'})
t(3, "Cats also learn the meaning of many other sounds, like the treat bag, the can opener, or the sound of your keys at the door.",
  {'tpl': 'insert', 'kind': 'keyboard'},
  CF('wide'))
t(3, "Some studies suggest cats can even tell the difference between their owner's voice and a stranger's, just from a recording.",
  BP('soundWave'))
t(3, "And avoid using its name when you're angry or about to do something it hates, like giving medicine. You want your cat's name to always mean something good.",
  BF('neutral'),
  R(human={'pose': 'sitBack', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'happy', 'tail': 'up'}, cam='left'))

# ---- HABIT 4: ROUTINE ----
t(4, "Habit number four: be predictable.",
  CH(4, 'BE PREDICTABLE', 'bedroom'))
t(4, "Cats are creatures of habit. In the wild, knowing when and where things happen can mean the difference between eating and going hungry.",
  {'tpl': 'wild', 'cat': {'pose': 'walk'}, 'cam': 'right'})
t(4, "Cats are crepuscular. They're naturally most active at dawn and dusk, the times when their prey is most active too.",
  {'tpl': 'wild', 'cat': {'pose': 'crouch'}, 'mouse': True, 'cam': 'right'})
t(4, "Your cat's internal clock is incredibly precise. Many cats know exactly when you wake up, when you leave, and when you come home.",
  BP('clock'),
  R(human={'pose': 'stand', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'sit', 'tail': 'up'}, door=True, cam='push'))
t(4, "When daily life is unpredictable, cats can become stressed. Stressed cats hide more, groom too much, and are less affectionate.",
  BP('warning2'))
t(4, "Studies of shelter cats show that a stable, predictable routine helps them relax faster, and trust people sooner.",
  {'tpl': 'data', 'kind': 'card', 'title': 'PREDICTABLE ROUTINE', 'subtitle': 'STRESS LEVEL', 'from': 100, 'to': 45, 'unit': '%', 'w': 'routine'})
t(4, "So try to feed, play and cuddle at roughly the same times every day. It doesn't have to be perfect, just consistent.",
  R(set='bedroom', human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'happy'}, cam='push', ov={'badge': '7:00 AM', 'w': 'feed'}),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'curl'}, cam='pushClose', ov={'badge': '8:00 PM', 'w': 'cuddle'}))
t(4, "If you have to change your schedule, for a new job or a move, try to make the change slowly, over several days.",
  R(set='office', human={'pose': 'sit', 'expr': 'thinking'}, cat={'mode': 'keyboard', 'pose': 'sit'}, cam='push'))
t(4, "Little rituals help too. A treat when you come home. A short play session before bed. A favorite spot where you always sit together.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lapArrive'}, cam='left', fx='hearts'))
t(4, "When your cat can predict what you'll do, it learns that you are safe, reliable, and worth staying close to.",
  CF('blink'))

# ---- HABIT 5: THE HUNT ----
t(5, "Habit number five: the daily hunt.",
  CH(5, 'THE DAILY HUNT', 'wild'))
t(5, "Your cat may sleep on a cushion, but inside, it's still a hunter. In the wild, a cat makes many short hunts every day.",
  {'tpl': 'wild', 'cat': {'pose': 'crouch'}, 'mouse': True, 'cam': 'push'},
  R(cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, cam='pushClose'))
t(5, "Indoor cats often have nothing to hunt, and all that energy turns into boredom, stress, or knocking things off your table.",
  {'tpl': 'table', 'obj': 'glass', 'cat': 'swat', 'push': 'table', 'fall': True, 'cam': 'push'})
t(5, "The fix is simple. Play with your cat at least once or twice a day, with a wand toy that moves like real prey.",
  R(human={'pose': 'stand', 'expr': 'happy', 'wand': True}, cat={'mode': 'floor', 'pose': 'jump'}, cam='left'))
t(5, "Make the toy hide behind furniture, dart across the floor, and flutter like a bird. Let your cat stalk, chase and pounce.",
  R(human={'pose': 'stand', 'expr': 'smile', 'wand': True}, cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, cam='pushClose'),
  CF('wide'))
t(5, "And always let your cat catch the toy at the end. A hunt that never succeeds is frustrating, not fun.",
  R(human={'pose': 'stand', 'expr': 'happy', 'wand': True}, cat={'mode': 'floor', 'pose': 'swat', 'expr': 'happy'}, cam='push'))
t(5, "Ten to fifteen minutes is usually enough. Watch for a tired cat, lying down and panting slightly. That means the hunt is over.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['SESSIONS / DAY', 0.5, '1-2+'], ['MINUTES EACH', 0.8, '10-15']], 'w': 'Ten'})
t(5, "Older cats need play too. They may move slower, so try gentle games close to the ground, like a feather slowly crawling past their paws.",
  R(human={'pose': 'kneel', 'expr': 'smile', 'wand': True}, cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'open'}, cam='push'))
t(5, "Then offer a small meal or a treat. Hunt, catch, eat, groom, sleep. That's the natural rhythm of a cat's day.",
  BP('loop'),
  R(cat={'mode': 'sun', 'pose': 'curl', 'expr': 'sleepy'}, cam='left', fx='zzz'))
t(5, "Rotate the toys, too. Put some away for a week, then bring them back. To your cat, an old toy suddenly feels brand new.",
  R(cat={'mode': 'floor', 'pose': 'swat', 'expr': 'happy'}, puzzle=True, cam='push'))
t(5, "And if your cat loves food, try a puzzle feeder. It turns every meal into a small hunt, and keeps its brain busy.",
  R(cat={'mode': 'floor', 'pose': 'swat', 'expr': 'happy'}, puzzle=True, cam='pushClose'))
t(5, "But here's the part most people miss. When you play with your cat, you become the most exciting thing in its world.",
  BF('awe'))
t(5, "Play builds a bond, because you're not just the person with the food. You're the hunting partner.",
  R(human={'pose': 'kneel', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'happy', 'tail': 'up'}, cam='pushClose', fx='hearts'))

# ---- HABIT 6: SCENT ----
t(6, "Habit number six: respect the smell of home.",
  CH(6, 'THE SMELL OF HOME', 'living'))
t(6, "A cat's world is built on smell. Its nose has up to two hundred million scent receptors. Ours has around five million.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['YOU', 0.06, '5 million'], ['YOUR CAT', 1.0, '200 million']], 'w': 'million'})
t(6, "Cats have scent glands on their cheeks, chin, forehead and paws. When they rub on furniture, or on you, they leave their scent behind.",
  BP('glands'))
t(6, "That shared smell is like a family badge. It tells your cat: this place is mine, these people are mine, and everything here is safe.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'shoulder', 'pose': 'rub', 'expr': 'happy'}, cam='pushClose', fx='scent'))
t(6, "Here's what many owners do by accident. They wash every blanket, every cushion, and every cat bed at once, with strong perfumed detergents.",
  BF('happy'),
  CF('wide'))
t(6, "To us, it smells clean. To a cat, it's like someone erased all the name tags in the house.",
  BP('territory'))
t(6, "That's why a newly cleaned home, new furniture, or a move can make a cat suddenly nervous, or start scratching and marking more.",
  R(cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, boxes=True, cam='push'))
t(6, "So when you clean, wash things in turns, and leave at least one familiar blanket unwashed. Choose unscented products when you can.",
  R(cat={'mode': 'floor', 'pose': 'curl', 'expr': 'sleepy'}, cam='push', fx='zzz'))
t(6, "And here's a bonus trick. Leave a worn t shirt in your cat's bed. Your smell is comforting, especially when you're away.",
  R(set='bedroom', cat={'mode': 'bedFoot', 'pose': 'curl', 'expr': 'sleepy'}, cam='pushClose', fx='hearts'))
t(6, "Try not to wear strong perfume around your cat, either. Many scents we like, such as citrus and some essential oils, are unpleasant or even harmful to cats.",
  BF('neutral'))
t(6, "When your cat rubs against you, don't pull away. Let it mark you. It's your cat's way of saying you belong together.",
  R(human={'pose': 'stand', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy', 'tail': 'up'}, cam='left', fx='scent'))

# ---- HABIT 7: SAFE SPACES ----
t(7, "Habit number seven: give your cat high places, and a place to hide.",
  CH(7, 'HIGH PLACES & HIDEOUTS', 'living'))
t(7, "Cats don't just live on the floor. They live in three dimensions.",
  R(cat={'mode': 'shelf', 'pose': 'sit'}, cam='up'))
t(7, "In nature, a high spot is a safe spot. From up there, a cat can see everything, and nothing can sneak up on it.",
  {'tpl': 'wild', 'cat': {'pose': 'tree'}, 'cam': 'pull'})
t(7, "In homes with more than one cat, height is even more important. The cat on top and the cat below can share a room without a fight.",
  R(cats='trio', human={'pose': 'sitBack', 'expr': 'smile'}, cam='push'))
t(7, "Cat trees, wall shelves, and window perches give your cat more territory, without needing a bigger home.",
  R(cat={'mode': 'sill', 'pose': 'loaf'}, cam='push'),
  R(cat={'mode': 'shelf', 'pose': 'loaf'}, cam='pull'))
t(7, "Cats also need a hiding place. A simple cardboard box can lower stress dramatically, especially in a new home, or when guests come over.",
  R(cat={'mode': 'box'}, cam='pushClose'),
  {'tpl': 'data', 'kind': 'bars', 'rows': [['NO BOX', 0.85, 'STRESSED'], ['WITH A BOX', 0.35, 'CALM']], 'w': 'stress'})
t(7, "Place hideouts in quiet corners, away from busy doors and noisy machines. A covered bed or a box on a shelf is perfect.",
  R(cat={'mode': 'box'}, cam='left'))
t(7, "And here's the important part. Never pull your cat out of its hiding spot. Let it come out on its own.",
  BF('neutral'),
  CF('open'))
t(7, "When a cat knows it can always escape, it feels braver. And a brave cat is much more likely to come and sit next to you.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lapArrive'}, cam='push', fx='hearts'))

# ---- HABIT 8: QUIET TIME ----
t(7, "Window perches are a great bonus. Watching birds, leaves and people outside is like television for cats, and it keeps their minds busy while you're away.",
  R(cat={'mode': 'sill', 'pose': 'sit', 'expr': 'wide'}, cam='pushClose'))
t(8, "Habit number eight: just be together.",
  CH(8, 'QUIET TIME TOGETHER', 'living'))
t(8, "Not every moment with your cat needs to involve petting or play. Cats often show love simply by being near you.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'bedNext', 'pose': 'loaf', 'expr': 'blink'}, cam='push'))
t(8, "In 2019, researchers at Oregon State University found that about sixty four percent of cats are securely attached to their owners.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['SECURE', 0.64, '64%'], ['INSECURE', 0.36, '36%']], 'w': 'sixty'})
t(8, "That's almost exactly the same percentage found in human babies, and very close to dogs. Cats bond with us much more deeply than their reputation suggests.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['CATS', 0.64, '~64%'], ['BABIES', 0.65, '~65%'], ['DOGS', 0.6, '~60%']], 'w': 'babies'})
t(8, "Securely attached cats use their human as a safe base. They check in, relax, and then go back to exploring.",
  R(human={'pose': 'sit', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'walk', 'tail': 'up'}, cam='right'))
t(8, "Spending calm time in the same room, reading, working, or watching TV, helps build exactly that kind of bond.",
  R(set='office', human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'bedNext', 'pose': 'curl', 'expr': 'sleepy'}, cam='push', fx='zzz'))
t(8, "Gentle brushing can be a big part of quiet time too. Friendly cats groom each other, and to many cats, brushing feels a lot like that.",
  R(human={'pose': 'sitBack', 'expr': 'happy', 'pet': True}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, cam='pushClose', fx='hearts'))
t(8, "Some cats even like to sleep with their back touching you, or with one paw resting on your arm. That small contact is a big sign of trust.",
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'chest', 'pose': 'curl', 'expr': 'sleepy'}, cam='push', fx='zzz'))
t(8, "When you do pet your cat, focus on its cheeks, chin, and the base of its ears. Most cats love these spots.",
  BP('touchMap'))
t(8, "And try the pause test. Stop petting for a moment. If your cat pushes its head into your hand, it wants more. If it walks away, that's fine too.",
  R(human={'pose': 'sit', 'expr': 'smile', 'pet': True}, cat={'mode': 'lap', 'pose': 'rub', 'expr': 'happy'}, cam='push'),
  CF('happy'))

# ---- BONUS: TRUST KILLERS ----
t(8, "Even a few minutes of calm time every evening can make a big difference. Many owners notice their cat becoming more cuddly within just a few weeks.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'curl', 'expr': 'sleepy'}, cam='pull', fx='hearts'))
t(9, "Now, the three habits that quietly destroy your cat's trust. Many loving owners do these without realizing it.",
  CH(9, 'TRUST KILLERS', 'living', kicker='WARNING', bars='scope'),
  CF('wide', fx='freeze'))
t(9, "These mistakes usually come from love. We want to hold our cats, protect them, and teach them. But cats see the world very differently from us.",
  BF('worried'))
t(9, "Trust killer number one: punishment. Yelling, spraying water, or tapping your cat's nose doesn't teach it to behave. It teaches it to fear you.",
  BF('angry'),
  BP('punish'))
t(9, "Trust killer number two: forced cuddles. Picking up a cat that's struggling, or holding it when it wants to leave, makes every touch feel like a trap.",
  R(human={'pose': 'stand', 'expr': 'happy', 'hold': True}, cat={'mode': 'hands', 'pose': 'sit', 'expr': 'wide'}, cam='pushClose'),
  CF('wide'))
t(9, "Trust killer number three: ignoring the warning signs. A twitching tail, flattened ears, or skin that ripples on its back means your cat has had enough.",
  BP('warning2'),
  CF('smug'))
t(9, "Bonus trust killer: staring. Remember habit one. A long, direct stare feels like a threat, even when you mean it lovingly.",
  BF('neutral'),
  CF('wide'))
t(9, "Respect those signals, and stop before your cat has to swat or bite. Cats remember people who listen.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'blink'}, cam='push'))

# ---- END ----
t(10, "So, here they are again. The slow blink. Letting your cat choose. Your special cat voice. A predictable routine.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'blink'}, cam='left'),
  R(human={'pose': 'kneel', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'rub'}, cam='push', fx='scent'))
t(10, "The daily hunt. The smell of home. High places and hideouts. And quiet time together.",
  R(human={'pose': 'stand', 'expr': 'happy', 'wand': True}, cat={'mode': 'floor', 'pose': 'jump'}, cam='right'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'chest', 'pose': 'curl'}, cam='pull', fx='hearts'))
t(10, "Every cat is different. Some will love all eight habits right away. Others need weeks before they trust you completely. Be patient. It's worth it.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'walk', 'tail': 'up'}, cam='push'))
t(10, "None of them cost money. None of them take more than a few minutes a day. But together, they tell your cat one thing, over and over.",
  CF('blink'))
t(10, "You are safe. You are home. You are mine.",
  {'tpl': 'title', 'lines': ['YOU ARE SAFE.', 'YOU ARE MINE.'], 'sub': None})
t(10, "Start with just one habit this week. Then add another. Little by little, you'll see the difference in how your cat looks at you.",
  CF('blink'),
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'chest', 'pose': 'curl'}, cam='pushClose', fx='hearts'))
t(10, "Which habit are you going to try first? Tell me in the comments, and subscribe for more cat science.",
  {'tpl': 'end', 'question': 'Which habit will YOU try first?'})
