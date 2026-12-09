# Roteiro "Your Cat Has 9 Superpowers (Cat Senses Explained by Science)" (~15 min)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
BARS = lambda rows, w=None: {'tpl': 'data', 'kind': 'bars', 'rows': rows, 'w': w}
CH = lambda n, s, st, **k: dict({'tpl': 'chapter', 'n': n, 'str': s, 'set': st, 'kicker': f'SUPERPOWER #{n}'}, **k)
W = lambda pose='walk', **k: dict({'tpl': 'wild', 'cat': {'pose': pose}}, **k)
LAB = lambda **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True}, **k)

# ---- 0: COLD OPEN ----
t(0, "It's the middle of the night. The lights are off. You can't see your own hand. But your cat walks across the room, jumps onto a shelf, and lands perfectly.",
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'floor', 'pose': 'walk', 'expr': 'stare'}, cam='push'),
  CF('stare', 'bedroom'),
  R(cat={'mode': 'shelf', 'pose': 'sit', 'expr': 'smug'}, cam='up'))
t(0, "Then it suddenly freezes, and stares at a blank wall, as if it hears something you can't.",
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, fx='wallMouse', cam='left'),
  CF('stare', fx='freeze'))
t(0, "It's not magic. Your cat is living in a completely different world than you. A world of sounds, smells and signals that are invisible to us.",
  BF('awe'),
  R(set='lab', doc=True, cam='push'))
t(0, "Today, we're exploring nine real superpowers hiding inside your cat, plus one surprising weakness, and what each one means for how you live together.",
  {'tpl': 'title', 'lines': ['YOUR CAT HAS', '9 SUPERPOWERS'], 'sub': 'CAT SENSES EXPLAINED BY SCIENCE'})
t(0, "By the end, you'll never look at your cat the same way again.",
  BP('senses9'))

# ---- 1: NIGHT VISION ----
t(1, "Superpower number one: night vision.",
  CH(1, 'NIGHT VISION', 'bedroom'))
t(1, "Cats are crepuscular. That means they're most active at dawn and dusk, when the light is low and their prey is moving.",
  W('walk', sun=True),
  W('crouch', mouse=True))
t(1, "To hunt in that half light, evolution gave them some incredible eyes. First, the pupil. A cat's pupil can shrink to a thin slit in bright sun, and open into a huge black circle in the dark.",
  BP('eyeshine', w='open'),
  CF('wide', 'bedroom'))
t(1, "A wide open pupil lets in as much light as possible. But the real secret is behind the eye.",
  CF('wide', 'bedroom'))
t(1, "Cats have a mirror-like layer called the tapetum lucidum. Light that passes through the eye bounces off this mirror, and gets a second chance to be detected.",
  BP('eyeshine', w='tapetum'))
t(1, "That's why your cat's eyes glow green or gold in photos, or when a car's headlights hit them at night. You're literally seeing the reflection of that mirror.",
  CF('stare', 'bedroom'),
  R(set='bedroom', cat={'mode': 'bedFoot', 'pose': 'sit', 'expr': 'stare'}, human={'pose': 'lie', 'expr': 'surprised'}, cam='pushClose'))
t(1, "Cat eyes are also packed with rod cells, the cells that work in dim light. Put all of this together, and scientists estimate that cats need only about one sixth of the light that we need to see.",
  BP('eyeshine', w='rod'),
  CF('stare', 'bedroom'))
t(1, "But here's a myth to bust. Cats can't see in total darkness. No animal can. If there's no light at all, your cat relies on its other senses instead, and we'll get to those.",
  BF('confused', 'bedroom'),
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'nightstand', 'pose': 'sit', 'expr': 'open'}, cam='left'))
t(1, "So that midnight sprint across your bedroom? To your cat, the room isn't dark at all. It's just a little dim.",
  R(set='bedroom', human={'pose': 'lie', 'expr': 'sleepy'}, cat={'mode': 'zoom'}, fx='zoom'))

# ---- 2: MOTION VISION ----
t(2, "Superpower number two: motion vision.",
  CH(2, 'MOTION VISION', 'living'))
t(2, "Now, you might think your cat sees everything better than you. Not quite. In daylight, a cat's vision is actually blurrier than ours.",
  BP('visionCompare', w='colors'))
t(2, "Something you can see clearly from thirty meters away, a cat might need to be much closer to see in the same detail.",
  CF('open'))
t(2, "Cats also see fewer colors. They see blues and yellows quite well, but reds and pinks probably look dull and grayish to them.",
  BP('visionCompare', w='reds'))
t(2, "Scientists believe cats have two main types of color cones in their eyes, while we have three. So their color vision is a bit like a person with red-green color blindness.",
  CF('blink'),
  BF('surprised'))
t(2, "So that bright red toy you bought? Your cat doesn't care about the color. It cares about something else: movement.",
  R(human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'smug'}, cam='push'))
t(2, "A cat's eyes are tuned to detect motion, especially small, fast, jerky movements, exactly like a mouse running through grass. If it moves, your cat sees it instantly. If it stays still, it can almost disappear.",
  BP('motion'),
  W('crouch', mouse=True))
t(2, "Cats also have a wider field of view than we do. We see about one hundred eighty degrees around us. Cats see about two hundred.",
  BP('fieldOfView'))
t(2, "But there's one strange blind spot. Cats can't focus well on things that are very close to their face. If you drop a treat right under your cat's nose, it may honestly not see it.",
  BP('blindSpot', w='close'))
t(2, "That's when you see your cat sniffing around, searching for the treat that's right in front of it. Up close, it switches to touch and smell, using its whiskers.",
  R(cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'open'}, human={'pose': 'stand', 'expr': 'smile'}, cam='pushClose'),
  CF('confused'))
t(2, "This is why wand toys work so well. Don't just wave a toy in the air. Make it move like prey. Hide it, stop, then dart away. That's what your cat's eyes were built for.",
  R(human={'pose': 'stand', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'swat', 'expr': 'wide'}, cam='push'),
  CF('wide'),
  R(cat={'mode': 'floor', 'pose': 'jump', 'expr': 'wide'}, human={'pose': 'stand', 'expr': 'happy'}, cam='right'))

# ---- 3: UV VISION ----
t(3, "Superpower number three: seeing the invisible.",
  CH(3, 'UV VISION', 'living'))
t(3, "For a long time, scientists assumed cats couldn't see ultraviolet light, just like us. Then, in 2014, a study looked at the eyes of many mammals, and found something surprising.",
  LAB(cam='push'),
  BF('smile', 'lab', who='doc'),
  CF('open'))
t(3, "In humans, the lens of the eye blocks ultraviolet light. But in cats, the lens lets a lot of it through. That suggests cats can see at least some ultraviolet light.",
  BP('uvSpectrum'))
t(3, "What would that look like? Things that look plain to us, like certain urine marks, some white fabrics, or patterns on flowers and feathers, may stand out to your cat.",
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, fx='uv', cam='push'),
  CF('stare'))
t(3, "So when your cat stares at a spot on the floor or the wall that looks totally empty to you, it might be seeing a mark you simply can't see.",
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, fx='corner', cam='left'),
  BF('surprised'))
t(3, "Scientists still don't know exactly how much ultraviolet light cats really see, or how they use it. But it's another reminder that your cat's world has layers that ours doesn't.",
  BF('confused', 'lab', who='doc'),
  CF('blink'))

# ---- 4: SUPER HEARING ----
t(4, "Superpower number four: super hearing.",
  CH(4, 'SUPER HEARING', 'living'))
t(4, "If cat vision is impressive, cat hearing is on another level. It's one of the widest hearing ranges of any mammal.",
  CF('wide'))
t(4, "Humans hear sounds up to about twenty kilohertz. Dogs reach about forty five. Cats? Up to around sixty four kilohertz.",
  BARS([['HUMAN', 0.31, '20 kHz'], ['DOG', 0.7, '45 kHz'], ['CAT', 1.0, '64 kHz']], w='Humans'))
t(4, "The shape of the outer ear helps too. That tall cone works like a funnel, catching sound waves and directing them deep into the ear, making faint sounds easier to hear.",
  BP('earRadar', w='funnel'),
  CF('open'))
t(4, "Why so high? Because mice and other rodents squeak to each other in ultrasonic sounds, far too high for us to hear. Your cat's ears evolved to catch those secret conversations.",
  W('crouch', mouse=True),
  CF('wide'))
t(4, "That's why your cat sometimes stares at a wall, or a closet, completely focused. It might be hearing a tiny animal, a bug, or even electricity humming inside the wall.",
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, fx='wallMouse', cam='left'),
  CF('stare'))
t(4, "Cats also hear very quiet sounds. Your cat knows you're home long before you open the door. It recognizes the sound of your car, your footsteps, and even your keys.",
  R(door=True, human={'pose': 'walk', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'walk', 'expr': 'happy'}, cam='push'),
  CF('happy'))
t(4, "And in a 2013 study, researchers in Japan found that cats can tell their owner's voice apart from the voices of strangers, even when they don't come running.",
  LAB(cam='push'),
  R(human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'loaf', 'expr': 'smug'}, cam='left'))
t(4, "So yes, your cat heard you call. It just decided not to answer.",
  CF('smug'),
  BF('confused'))
t(4, "There's a downside, though. Sounds that seem normal to you, like a vacuum cleaner, a loud TV, or a smoke alarm beeping, can be painfully intense for your cat.",
  R(human={'pose': 'stand', 'expr': 'neutral'}, cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, cam='push'),
  CF('wide'))
t(4, "A calm home with a quiet hiding place makes a big difference to a creature with ears this powerful.",
  R(cat={'mode': 'box', 'expr': 'sleepy'}, cam='pushClose', fx='hearts'))

# ---- 5: RADAR EARS ----
t(5, "Superpower number five: radar ears.",
  CH(5, 'RADAR EARS', 'living'))
t(5, "Hearing a sound is one thing. Knowing exactly where it came from is another. And cats are experts at that.",
  CF('open'))
t(5, "Each cat ear is controlled by about thirty two muscles. Humans have six, and most of us can barely wiggle our ears at all.",
  BP('earRadar', w='rotate'))
t(5, "Those muscles let your cat rotate each ear independently, up to about one hundred eighty degrees. One ear can point forward while the other points behind.",
  BP('earRadar', w='independently'))
t(5, "Watch your cat while it's sleeping. When a noise happens, one ear swivels toward it, while the cat doesn't even open its eyes. It's like a satellite dish scanning the room.",
  R(cat={'mode': 'floor', 'pose': 'curl', 'expr': 'sleepy'}, fx='zzz', cam='pushClose'),
  CF('sleepy'))
t(5, "With both ears working together, a cat can pinpoint a sound with incredible accuracy, often to within a few centimeters, from a meter away. That's how a cat can pounce on a mouse hidden under leaves, without ever seeing it.",
  BP('earRadar', w='pinpoint'),
  W('jump', mouse=True))
t(5, "Your cat's ears are also a mood display. Forward means curious. Sideways or flat means annoyed or scared. Learning to read the ears is one of the easiest ways to understand your cat.",
  CF('happy'),
  CF('smug'),
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'open'}, human={'pose': 'sit', 'expr': 'smile'}, cam='push'))

# ---- 6: SUPER NOSE ----
t(6, "Superpower number six: the super nose.",
  CH(6, 'SUPER NOSE', 'living'))
t(6, "For cats, smell might be the most important sense of all. It's how they recognize friends, find food, mark territory and judge danger.",
  R(cat={'mode': 'floor', 'pose': 'walk', 'expr': 'open'}, fx='scent', cam='push'),
  CF('open'))
t(6, "Humans have around five million scent receptors in our noses. Estimates for cats range from about forty five to eighty million.",
  BARS([['YOU', 0.07, '~5 MILLION'], ['YOUR CAT', 0.75, '45-80 MILLION']], w='Humans'))
t(6, "That's why your cat sniffs your shoes, your bag, and your hands when you come home. It's reading a complete report of where you've been, and who you've met.",
  R(door=True, human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'rub', 'expr': 'open'}, fx='scent', cam='pushClose'),
  BF('smile'))
t(6, "Smell is also the first sense that kittens use. Newborn kittens can't see or hear yet, but they find their mother and their favorite feeding spot by smell alone.",
  {'tpl': 'kittens', 'mode': 'knead'},
  CF('sleepy'))
t(6, "And smell controls appetite. If a cat has a blocked nose from a cold, it often stops eating, because if it can't smell the food, it doesn't really want it. Warming wet food slightly can help, but a cat that stops eating should always see a vet.",
  {'tpl': 'insert', 'kind': 'bowl'},
  CF('sleepy'),
  LAB(cam='push'))
t(6, "This super nose also explains why cats hate strong perfumes, air fresheners, citrus and harsh cleaning products. To them, it's not a nice smell. It's an overwhelming wall of chemicals.",
  CF('wide'),
  R(human={'pose': 'stand', 'expr': 'neutral'}, cat={'mode': 'floor', 'pose': 'walk', 'expr': 'smug'}, cam='left'))
t(6, "And your own scent matters too. Your cat finds comfort in things that smell like you. That's why it sleeps on your clothes, your pillow, and your laptop.",
  R(set='bedroom', cat={'mode': 'bedNext', 'pose': 'curl', 'expr': 'sleepy'}, fx='hearts', cam='pushClose'))
t(6, "Cats also use scent to sort their world into safe and unsafe. A familiar smell says: this is home. A new smell says: be careful. That's why a new piece of furniture, or a visitor, can make your cat nervous for a while.",
  R(cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, boxes=True, cam='left'),
  CF('smug'))

# ---- 7: SECRET NOSE ----
t(7, "Superpower number seven: a secret second nose.",
  CH(7, 'THE SECRET NOSE', 'living'))
t(7, "Have you ever seen your cat sniff something, then freeze with its mouth slightly open, and its lip curled up, like it just smelled something disgusting?",
  CF('wide'),
  BF('confused'))
t(7, "That funny face has a name: the flehmen response. And your cat isn't disgusted at all. It's using a hidden sense organ.",
  CF('smug'))
t(7, "In the roof of a cat's mouth, behind the front teeth, there are two tiny openings. They lead to the vomeronasal organ, also called Jacobson's organ.",
  BP('jacobson', w='vomeronasal'))
t(7, "By opening its mouth, the cat pulls scent molecules up into this organ. It's something between smelling and tasting.",
  BP('jacobson', w='opening'))
t(7, "This organ is specialized for pheromones, the chemical messages that animals leave for each other. It tells your cat who was here, whether it was male or female, and sometimes even its mood.",
  BP('pheromone'),
  W('walk'))
t(7, "Genetic research on the cat genome found that cats have more genes for these pheromone receptors than dogs do. So in this one way, your cat's chemical world may be even richer than a dog's.",
  LAB(cam='push'),
  CF('smug'))
t(7, "So next time your cat makes that weird open mouth face after sniffing your shoe, don't laugh too hard. It's running a full chemical analysis.",
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'wide'}, human={'pose': 'stand', 'expr': 'happy'}, cam='pushClose'))

# ---- 8: WHISKERS ----
t(8, "Superpower number eight: whisker radar.",
  CH(8, 'WHISKER RADAR', 'living'))
t(8, "Whiskers aren't just cute decorations. They're thick, deeply rooted hairs, surrounded by nerves and blood vessels. Each one is a super sensitive touch sensor.",
  BP('whiskers', w='sensor'),
  CF('open'))
t(8, "Whiskers can detect tiny changes in air currents. When something moves nearby, even in the dark, the air shifts, and your cat feels it through its whiskers.",
  BP('whiskers', w='currents'))
t(8, "Some researchers compare whiskers to fingertips on the face. They let a cat feel its surroundings without touching anything at all.",
  CF('blink'),
  R(cat={'mode': 'floor', 'pose': 'walk', 'expr': 'open'}, cam='push'))
t(8, "They also help your cat judge spaces. The whiskers on a cat's face are often roughly as wide as its body, so before squeezing through a gap, it can feel whether it fits.",
  BP('whiskers', w='wide'),
  R(cat={'mode': 'floor', 'pose': 'walk', 'expr': 'open'}, cam='left'))
t(8, "Remember that blind spot right under the nose? When a cat pounces, its whiskers swing forward around the prey, like a net, feeling exactly where it is.",
  W('jump', mouse=True),
  BP('whiskers', w='forward'))
t(8, "Cats even have small whiskers on the back of their front legs. They help sense prey that's being held in the paws.",
  {'tpl': 'insert', 'kind': 'paws'})
t(8, "Never trim your cat's whiskers. Without them, a cat can become confused and less confident moving around.",
  CF('wide'),
  BF('surprised'))
t(8, "Some cats also seem to dislike eating from deep, narrow bowls where their whiskers keep brushing the sides. Vets sometimes call this whisker stress. The science is still debated, but a wide, shallow dish is an easy thing to try.",
  {'tpl': 'insert', 'kind': 'bowl'},
  R(cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'happy'}, bowlPush=True, cam='pushClose'))

# ---- 9: PERFECT LANDING ----
t(9, "Superpower number nine: the perfect landing.",
  CH(9, 'PERFECT LANDING', 'living'))
t(9, "Cats are famous for landing on their feet. And there's real science behind it. It's called the righting reflex.",
  R(cat={'mode': 'shelf', 'pose': 'sit', 'expr': 'smug'}, cam='up'),
  CF('smug'))
t(9, "Deep inside the inner ear, there's a balance system that tells the cat which way is up. When a cat falls, it reacts in a fraction of a second.",
  BP('brain'),
  CF('wide'))
t(9, "First, the head turns toward the ground. Then the front of the body twists to follow. Then the back legs turn too. Finally, the feet point down, and the back arches to absorb the impact.",
  BP('righting'))
t(9, "Cats can do this because their spine is incredibly flexible, and their collarbone isn't firmly attached to the rest of the skeleton, so the front of the body can rotate freely.",
  CF('smug'),
  BP('righting', w='spine'))
t(9, "Kittens start developing this reflex at around three to four weeks old, and most have it fully working by about seven weeks.",
  {'tpl': 'kittens', 'mode': 'play'},
  CF('happy'))
t(9, "But here's the important part. Landing on their feet doesn't mean cats can't get hurt. Vets see many injured cats every year from falls out of windows and balconies.",
  BF('surprised'),
  LAB(cam='push'))
t(9, "If you live in an apartment, use secure screens on open windows. Your cat's superpower has limits.",
  R(cat={'mode': 'sill', 'pose': 'sit', 'expr': 'open'}, cam='pushClose'))

# ---- 10: THE WEAKNESS ----
t(10, "And now, the weakness. Every superhero has one.",
  CH(10, 'NO SWEET TOOTH', 'living', kicker='THE WEAKNESS'))
t(10, "Cats can't taste sweetness. At all.",
  CF('open', fx='freeze'))
t(10, "In 2005, scientists discovered that the gene cats would need to build a sweet taste receptor is broken. It simply doesn't work.",
  BP('noSweet', w='sweet'),
  LAB(cam='left'))
t(10, "This makes sense for an animal that eats almost only meat. Cats are obligate carnivores. Sugar was never part of their diet, so evolution never needed to keep that sense alive.",
  BP('noSweet', w='taste', w2='meat'),
  W('crouch', mouse=True))
t(10, "Cats also have far fewer taste buds than we do. Humans have about nine thousand. Cats have only around four hundred seventy.",
  BARS([['YOU', 1.0, '~9,000'], ['YOUR CAT', 0.06, '~470']], w='Humans'))
t(10, "So if your cat seems interested in ice cream or cake, it's not the sweet taste. It's probably the fat, or the smell. And many human desserts are not safe for cats, so it's better to say no.",
  R(human={'pose': 'sit', 'expr': 'neutral'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'smug'}, cam='push'),
  BF('confused'))
t(10, "Instead, cats are very sensitive to bitter tastes, and to the taste of meaty compounds. Their whole taste system is built for one thing: fresh meat.",
  {'tpl': 'insert', 'kind': 'bowl'},
  CF('happy'))

# ---- 11: ENDING ----
t(11, "So let's put it all together.",
  CH(11, 'YOUR CAT\'S WORLD', 'living', kicker='THE BIG PICTURE'))
t(11, "Your cat sees in the dark, spots the smallest movement, and may see ultraviolet marks you can't. It hears the squeak of a mouse inside a wall, and turns its ears like radar.",
  BP('senses9'))
t(11, "It smells your whole day on your shoes, tastes the air with a secret organ, feels the room with its whiskers, and lands on its feet when it falls.",
  R(human={'pose': 'stand', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, fx='scent', cam='push'),
  R(cat={'mode': 'shelf', 'pose': 'sit', 'expr': 'smug'}, cam='up'))
t(11, "Knowing this can change how you care for your cat. Keep the house calm and quiet. Skip strong perfumes and air fresheners. Use a wide, shallow food bowl. Play with toys that move like prey. And secure your windows.",
  R(cat={'mode': 'box', 'expr': 'sleepy'}, cam='pushClose'),
  {'tpl': 'insert', 'kind': 'bowl'},
  R(human={'pose': 'stand', 'expr': 'happy'}, cat={'mode': 'floor', 'pose': 'jump', 'expr': 'wide'}, cam='right'))
t(11, "Your cat isn't ignoring you, or being strange. It's simply experiencing a world far richer than ours, full of sounds, smells and signals we'll never notice.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, fx='hearts', cam='pushClose'),
  CF('blink'))
t(11, "Which superpower surprised you the most? Tell me in the comments, and subscribe for more cat science.",
  {'tpl': 'end', 'question': 'Which superpower surprised YOU?'})
