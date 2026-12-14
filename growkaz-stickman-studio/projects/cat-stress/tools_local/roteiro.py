# Roteiro "Signs Your Cat Is Secretly Stressed (And How to Help)" (~15 min)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
H = lambda pose='sitBack', expr='smile': {'pose': pose, 'expr': expr}
C = lambda mode='floor', pose='sit', expr='open': {'mode': mode, 'pose': pose, 'expr': expr}
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
BARS = lambda rows, w=None: {'tpl': 'data', 'kind': 'bars', 'rows': rows, 'w': w}
CH = lambda n, s, st, kicker=None, **k: dict({'tpl': 'chapter', 'n': n, 'str': s, 'set': st, 'kicker': kicker or f'SIGN #{n}'}, **k)
LAB = lambda **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
LAP = lambda **k: R(human=H('sitBack', 'happy'), cat=C('lap', 'loaf', 'happy'), fx='hearts', **k)
BOX = lambda e='wide', **k: R(cat=C('box', 'loaf', e), **k)

# ---- 0: COLD OPEN ----
t(0, "Your cat eats. Your cat sleeps. Your cat sits by the window. From the outside, everything looks completely normal.",
  R(cat=C('sill', 'sit', 'open'), cam='push'),
  R(cat=C('sun', 'curl', 'sleepy'), fx='zzz', cam='pushClose'),
  CF('open'))
t(0, "But cats are experts at hiding how they feel. In the wild, a cat is both a hunter and a meal. Showing weakness could get it noticed by something bigger.",
  CF('stare'),
  {'tpl': 'wild', 'cat': {'pose': 'crouch'}, 'cam': 'push'},
  CF('wide'))
t(0, "So when a cat is stressed, scared, or even in pain, it usually doesn't make a big scene. It sends small, quiet signals. And most of us miss them completely.",
  R(human=H('sitBack', 'smile'), cat=C('floor', 'crouch', 'wide'), cam='push'),
  BF('confused'))
t(0, "Today, we're looking at the secret signs that your cat is stressed, what actually causes it, and the simple things you can do to help. All backed by science.",
  {'tpl': 'title', 'lines': ['IS YOUR CAT', 'SECRETLY STRESSED?'], 'sub': 'THE SIGNS MOST PEOPLE MISS'})
t(0, "One important note before we start. Many of these signs can also mean your cat is sick. So if you notice a sudden change, the first stop is always your vet.",
  CARDS([['SUDDEN CHANGE?', 'sudden'], ['SEE YOUR VET FIRST', 'vet']], 'IMPORTANT'),
  CF('open'))

# ---- 1: HIDING ----
t(1, "Sign number one: your cat is hiding more than usual.",
  CH(1, 'HIDING MORE THAN USUAL', 'living'))
t(1, "Every cat likes a good hiding spot. Under the bed, inside a box, on top of the wardrobe. That part is normal.",
  BOX('happy', cam='push'),
  R(cat=C('shelf', 'loaf', 'sleepy'), cam='up'))
t(1, "What matters is the change. A cat that used to greet you at the door and now spends the whole day under the bed is telling you something.",
  R(human=H('stand', 'smile'), cat=C('floor', 'sit', 'happy'), cam='push'),
  BOX('wide', cam='pushClose'),
  BF('confused'))
t(1, "Hiding is a cat's main way of coping. And scientists have tested just how important it is.",
  CF('wide'),
  LAB(cam='left'))
t(1, "In 2014, researchers in the Netherlands studied cats that had just arrived at an animal shelter. A shelter is one of the most stressful places a cat can be. New smells, new sounds, strangers everywhere.",
  LAB(cam='push'),
  CARDS([['NEW SMELLS', 'smells'], ['NEW SOUNDS', 'sounds'], ['STRANGERS EVERYWHERE', 'strangers']], 'THE SHELTER'))
t(1, "To measure stress, the researchers used something called the Cat Stress Score. It goes from one, fully relaxed, to seven, terrified. A relaxed cat lies stretched out with soft eyes. A terrified cat crouches as low as it can, trembling, with huge pupils and flat ears.",
  BARS([['SCORE 1: FULLY RELAXED', 0.15, 'STRETCHED OUT'], ['SCORE 7: TERRIFIED', 0.95, 'FLAT AND FROZEN']], 'score'),
  R(cat=C('floor', 'crouch', 'wide'), cam='pushClose'))
t(1, "Half of the cats got a simple hiding box in their enclosure. The other half didn't. Then the scientists scored their stress every day, using a scale based on body posture and behavior.",
  BOX('wide', cam='push'),
  R(cat=C('floor', 'crouch', 'wide'), cam='pushClose'))
t(1, "The cats with a box calmed down much faster. In the first few days, their stress scores were clearly lower than the cats with nowhere to hide.",
  BARS([['NO HIDING BOX', 0.85, 'HIGH STRESS'], ['WITH A HIDING BOX', 0.4, 'CALMER, FASTER']], 'box'),
  BOX('sleepy', cam='push'))
t(1, "So hiding itself isn't the problem. Hiding is the cure your cat is reaching for. The question is what it's hiding from.",
  CF('sleepy'),
  CF('open'))
t(1, "So here's what to do. Never pull a hiding cat out by force. That teaches it that even its safe place isn't safe. Instead, make sure it has good hiding spots, and let it come out on its own terms.",
  CARDS([["DON'T PULL IT OUT", 'force'], ['GIVE IT SAFE SPOTS', 'spots'], ['LET IT COME OUT', 'own']], 'WHAT TO DO'),
  BOX('happy', cam='pushClose'))
t(1, "And if the hiding starts suddenly, lasts more than a day or two, or comes with not eating, call your vet. Cats often hide when they're in pain.",
  CF('sleepy'),
  BF('confused'))

# ---- 2: GROOMING ----
t(2, "Sign number two: changes in grooming.",
  CH(2, 'CHANGES IN GROOMING', 'living'))
t(2, "Cats spend a huge part of their day grooming. It keeps their fur clean, but it also calms them down. Licking releases feel good chemicals in the brain, a bit like a person biting their nails or twirling their hair.",
  R(cat=C('floor', 'sit', 'blink'), cam='pushClose'),
  CF('blink'))
t(2, "So when a cat is under stress, it may start grooming way too much. Licking the same spot again and again, until the fur gets thin, or even bald.",
  R(cat=C('floor', 'sit', 'sleepy'), cam='pushClose'),
  CF('sleepy'))
t(2, "Vets call this psychogenic alopecia, which is a fancy way of saying hair loss that starts in the mind. And it tends to show up after big changes, like a move, a new pet, or a new person in the house.",
  LAB(cam='push'),
  CF('sleepy'))
t(2, "You'll usually see it on the belly, the inside of the legs, or the sides. Many owners don't notice, because cats often do it in private.",
  CARDS([['BELLY', 'belly'], ['INSIDE OF THE LEGS', 'legs'], ['THE SIDES', 'sides']], 'WHERE TO LOOK'),
  BF('confused'))
t(2, "But here's a twist. A study of cats with suspected stress licking found that most of them actually had a medical cause, like allergies or skin problems. So bald patches always need a vet check first.",
  LAB(cam='left'),
  CARDS([['STRESS?', 'stress'], ['OFTEN: ALLERGIES OR SKIN', 'allergies']], 'THE TWIST'))
t(2, "And the opposite counts too. A cat that suddenly stops grooming, with greasy, messy, or matted fur, may be stressed, depressed, or in pain.",
  CF('sleepy'),
  BF('confused'))
t(2, "So the rule for grooming is simple. Too much or too little, both are worth paying attention to.",
  CARDS([['TOO MUCH', 'much'], ['TOO LITTLE', 'little']], 'GROOMING'),
  CF('open'))

# ---- 3: LITTER BOX ----
t(3, "Sign number three: problems with the litter box.",
  CH(3, 'LITTER BOX PROBLEMS', 'living'))
t(3, "This is the one that drives owners crazy. Your cat suddenly starts peeing on the bed, the rug, or a pile of laundry. And it feels like revenge.",
  BF('surprised'),
  R(human=H('stand', 'worried'), cat=C('floor', 'sit', 'wide'), cam='push'))
t(3, "But cats don't do revenge. A cat peeing outside the box is almost always a cat with a problem. Either something hurts, or something feels wrong.",
  CF('wide'),
  CARDS([['SOMETHING HURTS', 'hurts'], ['SOMETHING FEELS WRONG', 'wrong']], 'NOT REVENGE'))
t(3, "And the two are connected. Stress is closely linked to a painful bladder condition in cats, called feline idiopathic cystitis. When the cat is stressed, the bladder gets inflamed, peeing hurts, and the cat starts avoiding the box.",
  LAB(cam='push'),
  CARDS([['STRESS', 'stressed'], ['BLADDER INFLAMED', 'inflamed'], ['PEEING HURTS', 'hurts'], ['AVOIDS THE BOX', 'avoiding']], 'THE STRESS LOOP'),
  CF('sleepy'))
t(3, "In a 2011 study, researchers at Ohio State University followed healthy cats and cats with this bladder condition. When something unusual happened in their routine, like a change in caretaker or feeding time, both groups showed more sickness behaviors.",
  LAB(cam='left'),
  CARDS([['CHANGE IN CARETAKER', 'caretaker'], ['CHANGE IN FEEDING TIME', 'feeding']], 'UNUSUAL EVENTS'))
t(3, "Things like vomiting, eating less, and peeing or pooping outside the box. Even the healthy cats did it. Just from a change in routine.",
  CARDS([['VOMITING', 'vomiting'], ['EATING LESS', 'eating'], ['OUTSIDE THE BOX', 'outside']], 'SICKNESS BEHAVIORS'),
  BF('surprised'))
t(3, "And there's another clue. Spraying. If your cat backs up to a wall, lifts its tail, and squirts a little urine, that's marking. It often means your cat feels its territory is under threat. Sometimes from a new cat it saw through the window.",
  R(cat=C('sill', 'sit', 'stare'), cam='push'),
  BP('glands', w='chemical'))
t(3, "So what can you do? Keep the box clean, quiet, and easy to reach. A good rule is one litter box per cat, plus one extra, in different places.",
  CARDS([['CLEAN', 'clean'], ['QUIET', 'quiet'], ['ONE PER CAT, PLUS ONE', 'plus']], 'THE LITTER BOX'),
  CF('happy'))
t(3, "And one emergency to know. If your cat, especially a male cat, keeps going to the box and nothing comes out, go to the vet right away. A blocked bladder can be deadly within a day or two.",
  CARDS([['STRAINING, NOTHING OUT', 'nothing'], ['GO TO THE VET NOW', 'vet']], 'EMERGENCY'),
  BF('confused'))

# ---- 4: FACE AND BODY ----
t(4, "Sign number four: the face and body.",
  CH(4, 'THE FACE AND BODY', 'living'))
t(4, "Your cat's body is talking all the time. You just have to know what to look for.",
  CF('open'),
  R(human=H('sitBack', 'smile'), cat=C('floor', 'sit', 'open'), cam='pushClose'))
t(4, "A relaxed cat has soft eyes, ears pointing forward, and a loose body. It might lie stretched out, or even show its belly.",
  R(cat=C('sun', 'belly', 'sleepy'), cam='push'),
  CF('blink'))
t(4, "A stressed cat looks different. The body gets low and tight, crouched with the paws tucked under. The tail wraps close to the body, or tucks underneath.",
  R(cat=C('floor', 'crouch', 'wide'), cam='pushClose'),
  CARDS([['LOW, TIGHT BODY', 'tight'], ['PAWS TUCKED UNDER', 'tucked'], ['TAIL WRAPPED CLOSE', 'wraps']], 'STRESSED POSTURE'))
t(4, "Here's a trick to tell a relaxed loaf from a tense one. In a relaxed loaf, the cat looks soft and round, with eyes half closed. In a tense loaf, the body is pulled tight, the weight is shifted back, and the eyes stay wide open, ready to run.",
  CARDS([['RELAXED LOAF: SOFT, EYES HALF CLOSED', 'soft'], ['TENSE LOAF: TIGHT, EYES WIDE', 'tight']], 'LOAF CHECK'),
  R(cat=C('floor', 'loaf', 'wide'), cam='pushClose'))
t(4, "The ears turn sideways or go flat, like airplane wings. The pupils get big and round, even in bright light. And the whiskers pull back against the face.",
  BP('biteSigns'),
  CF('wide'))
t(4, "Scientists have even turned the cat's face into a tool. In 2019, researchers in Montreal created the Feline Grimace Scale, to help vets spot pain just by looking at a cat's face.",
  LAB(cam='push'),
  CF('stare'))
t(4, "It looks at five things: the ears, the eyes, the muzzle, the whiskers, and how the cat holds its head.",
  CARDS([['EARS', 'ears'], ['EYES', 'eyes'], ['MUZZLE', 'muzzle'], ['WHISKERS', 'whiskers'], ['HEAD POSITION', 'head']], 'FELINE GRIMACE SCALE'),
  CF('open'))
t(4, "A cat in pain squints a little, flattens its ears, tightens its muzzle, and holds its head low. It's subtle. But once you've seen it, you can't unsee it.",
  CF('sleepy'),
  BF('confused'))
t(4, "Another quiet sign is being always on alert. A stressed cat can't fully relax. It sleeps lightly, jumps at small sounds, and keeps watching the door.",
  R(cat=C('floor', 'loaf', 'stare'), cam='push'),
  CF('wide', fx='freeze'))
t(4, "So take a few seconds every day to really look at your cat. You know its normal face better than anyone. That makes you the best person to notice when something changes.",
  R(human=H('sitBack', 'smile'), cat=C('floor', 'sit', 'blink'), cam='push'),
  BF('smile'))

# ---- 5: EATING, SLEEPING, CLINGING ----
t(5, "Sign number five: changes in eating, sleeping, and attention.",
  CH(5, 'EATING, SLEEP AND ATTENTION', 'living'))
t(5, "Stress often shows up in your cat's daily routine. Some stressed cats eat less, or skip meals completely. Others eat more than usual, a bit like stress snacking.",
  R(cat=C('floor', 'crouch', 'open'), cam='pushClose'),
  CARDS([['EATING LESS', 'less'], ['EATING MORE', 'more']], 'APPETITE'))
t(5, "Be careful with a cat that stops eating. Unlike us, cats can get a serious liver problem if they go without food for just a few days. So if your cat hasn't eaten for more than a day, call your vet.",
  CARDS([['NOT EATING?', 'eating'], ['CALL YOUR VET', 'vet']], 'CAREFUL'),
  BF('confused'))
t(5, "Sleep can change too. Cats normally sleep somewhere between twelve and sixteen hours a day. A stressed cat might sleep much more, hidden away, or much less, staying alert all the time.",
  BP('energy', w='sleep'),
  R(cat=C('bedFoot', 'curl', 'sleepy'), fx='zzz', cam='push'))
t(5, "And then there's attention. Some stressed cats pull away from you. But others do the opposite. They become clingy, following you from room to room, meowing for attention, and getting upset when you leave.",
  BP('warning'),
  R(human=H('walk', 'smile'), cat=C('floor', 'walk', 'wide'), cam='left'))
t(5, "Clinginess can look sweet. And sometimes it is. But if it's new and sudden, it can mean your cat feels unsafe, and you are its safe place.",
  LAP(cam='push'),
  CF('open'))
t(5, "Weight can change as well. Some indoor cats eat out of boredom or stress and slowly gain weight. Others lose it without anyone noticing, because the fur hides it. Weighing your cat every month or two is one of the easiest health checks there is.",
  CARDS([['WEIGHT GOING UP?', 'gain'], ['WEIGHT GOING DOWN?', 'lose'], ['WEIGH MONTHLY', 'Weighing']], 'WEIGHT'),
  CF('open'))
t(5, "Watch out for loud meowing at night too, especially in older cats. It can be a sign of stress, but also of thyroid problems or age related changes in the brain.",
  R(human=H('sitBack', 'sleepy'), cat=C('bedNext', 'sit', 'wide'), set='bedroom', cam='push'),
  CF('wide', s='bedroom'))

# ---- 6: AGGRESSION AND SCRATCHING ----
t(6, "Sign number six: aggression and scratching.",
  CH(6, 'AGGRESSION AND SCRATCHING', 'living'))
t(6, "A stressed cat has a shorter fuse. It might hiss more, swat at other pets, or bite during petting it used to enjoy.",
  R(human=H('sitBack', 'surprised'), cat=C('lap', 'swat', 'wide'), cam='pushClose'),
  BP('petMeter'))
t(6, "There's a special kind of aggression that confuses a lot of owners. It's called redirected aggression.",
  BF('confused'),
  CF('stare'))
t(6, "Picture this. Your cat sees a strange cat outside the window. It gets furious, but it can't reach the other cat. Then you walk by, and suddenly your cat attacks you.",
  R(cat=C('sill', 'sit', 'stare'), cam='push'),
  R(human=H('walk', 'surprised'), cat=C('floor', 'swat', 'wide'), cam='pushClose'))
t(6, "It isn't personal. The stress has to go somewhere, and you were just the closest target. If this happens, give your cat space and time to cool down. It can take hours.",
  CF('wide'),
  CARDS([["IT'S NOT PERSONAL", 'personal'], ['GIVE IT SPACE', 'space'], ['IT CAN TAKE HOURS', 'hours']], 'REDIRECTED AGGRESSION'))
t(6, "Scratching can change too. Cats scratch to keep their claws healthy, but also to leave their scent. They have scent glands in their paws.",
  BP('glands', w='scent'),
  R(cat=C('floor', 'stand', 'open'), cam='push'))
t(6, "So a cat that suddenly scratches near doors and windows is often marking its territory, because it feels something out there is a threat.",
  R(cat=C('sill', 'sit', 'stare'), cam='pushClose'),
  CF('stare'))
t(6, "Never punish a stressed cat for any of this. Yelling or spraying water doesn't teach it what's wrong. It just adds one more scary thing to its life. You.",
  BP('catLogic'),
  BF('confused'))

# ---- 7: CAUSES ----
t(7, "So what actually stresses cats out? The answer might surprise you.",
  CH(7, 'WHAT STRESSES CATS OUT', 'living', kicker='THE CAUSES'))
t(7, "Cats are creatures of habit. They like to know what happens, when, and where. That's why the biggest stress triggers are usually changes.",
  CF('open'),
  R(cat=C('floor', 'loaf', 'open'), cam='push'))
t(7, "Moving house. A new baby. A new pet. Renovations. Visitors staying over. Even new furniture, or moving the litter box to a different room.",
  CARDS([['MOVING HOUSE', 'Moving'], ['A NEW BABY OR PET', 'baby'], ['RENOVATIONS', 'Renovations'], ['VISITORS', 'Visitors'], ['NEW FURNITURE', 'furniture'], ['MOVING THE LITTER BOX', 'litter']], 'BIG CHANGES'),
  CF('wide'))
t(7, "Other cats are another big one. Cats didn't evolve to live in groups with strangers. Two cats in the same house might look fine, but quietly compete for food, beds, and litter boxes.",
  R(cats='pile', cam='push'),
  CF('stare'))
t(7, "Signs of this silent conflict include one cat blocking a doorway or hallway, staring at the other cat, or one cat that always waits until the other leaves before eating.",
  CARDS([['BLOCKING DOORWAYS', 'doorway'], ['STARING', 'staring'], ['WAITING TO EAT', 'waits']], 'SILENT CONFLICT'),
  BF('confused'))
t(7, "Boredom matters too. An indoor cat has a hunter's brain with nothing to hunt. Without play, all that energy has nowhere to go.",
  BP('energy', w='energy'),
  R(cat=C('sill', 'sit', 'open'), cam='push'))
t(7, "And then there's the vet visit itself. For many cats, the carrier, the car ride, and the clinic smells are the most stressful hour of the whole year. A lot of cats run the moment the carrier comes out, because it only ever means one thing.",
  R(human=H('stand', 'smile'), cat=C('floor', 'crouch', 'wide'), cam='push'),
  CF('wide', fx='freeze'))
t(7, "The fix is simple. Leave the carrier out all the time, with a soft blanket inside, and toss treats in now and then. When it becomes a normal piece of furniture, or even a nap spot, vet days get much easier.",
  CARDS([['LEAVE IT OUT', 'out'], ['SOFT BLANKET INSIDE', 'blanket'], ['TREATS NOW AND THEN', 'treats']], 'CARRIER TRAINING'),
  BOX('sleepy', cam='pushClose'))
t(7, "And here's one most people never think about. You. In 2019, a study from Nottingham Trent University surveyed more than three thousand cat owners about their personality and their cat's behavior.",
  BF('surprised'),
  LAB(cam='left'))
t(7, "Owners who scored higher on neuroticism, which basically means more anxious and more easily stressed, were more likely to have cats with behavior problems, more stress related illness, and more anxious or aggressive cats.",
  BARS([['CALMER OWNERS', 0.4, 'CALMER CATS'], ['MORE ANXIOUS OWNERS', 0.8, 'MORE ISSUES']], 'neuroticism'),
  BF('confused'))
t(7, "That doesn't mean it's your fault. A link isn't proof of cause. But cats really do live inside our routines and our moods. A calm, predictable home is easier for them to understand.",
  CARDS([['A LINK, NOT PROOF', 'proof'], ['CALM HOME = CALMER CAT', 'calm']], 'GOOD NEWS'),
  LAP(cam='push'))

# ---- 8: HOW TO HELP ----
t(8, "So how do you help a stressed cat? Vets and cat experts actually agree on a simple plan. In 2013, two big feline vet associations published guidelines, built around five things every cat needs.",
  CH(8, 'HOW TO HELP', 'living', kicker='THE FIX'),
  LAB(cam='push'),
  CARDS([['1. A SAFE PLACE', 'safe'], ['2. SEPARATE RESOURCES', 'separate'], ['3. A CHANCE TO HUNT', 'hunt'], ['4. KIND, PREDICTABLE PEOPLE', 'people'], ['5. RESPECT FOR SMELL', 'smell']], 'THE 5 PILLARS'))
t(8, "One: a safe place. Every cat needs somewhere to hide and somewhere high up to watch from. A box, a covered bed, a cleared shelf, a cat tree near a window.",
  BOX('happy', cam='push'),
  R(cat=C('shelf', 'loaf', 'blink'), cam='up'))
t(8, "Height matters more than most people think. Cats feel safer when they can look down on the room. In a home with two cats, an extra shelf or cat tree often gives the shy cat a place to escape and lowers the tension for both.",
  R(cat=C('shelf', 'sit', 'happy'), cam='up'),
  CF('happy'))
t(8, "Two: separate resources. Food, water, litter boxes, scratching posts, and beds, spread around the house. Not all in one corner. And in a multi cat home, enough for everyone, so no cat has to walk past a rival to eat or pee.",
  CARDS([['FOOD AND WATER', 'Food'], ['LITTER BOXES', 'litter'], ['SCRATCHING POSTS', 'scratching'], ['BEDS', 'beds']], 'SPREAD THEM OUT'),
  R(cats='pile', cam='pushClose'))
t(8, "Fun fact: many cats prefer their water away from their food. In the wild, water near a kill could be dirty.",
  CF('smug'),
  R(cat=C('floor', 'crouch', 'happy'), cam='push'))
t(8, "Three: a chance to hunt. Play with your cat every day, ideally twice, for about ten to fifteen minutes. Use a wand toy and make it move like prey. Let it hide, run, and escape.",
  R(human=H('stand', 'happy'), cat=C('floor', 'crouch', 'wide'), cam='push'),
  BP('preyCycle'))
t(8, "And always let your cat win at the end. Let it catch the toy, then give it a small meal or a treat. Hunt, catch, eat, groom, sleep. That's the natural cycle, and it's deeply calming for a cat.",
  CARDS([['HUNT', 'Hunt'], ['CATCH', 'catch'], ['EAT', 'eat'], ['GROOM', 'groom'], ['SLEEP', 'sleep']], 'THE CYCLE'),
  R(cat=C('sun', 'curl', 'sleepy'), fx='zzz', cam='pushClose'))
t(8, "Four: kind, predictable people. Keep meals, play, and bedtime at roughly the same times. Let your cat choose when to be petted, and stop when it walks away.",
  R(human=H('sitBack', 'smile'), cat=C('floor', 'rub', 'happy'), cam='push'),
  CF('blink'))
t(8, "Five: respect your cat's nose. Cats feel safe when their home smells like them. Strong air fresheners, scented cleaners, and washing every bed at once can erase that safe smell overnight.",
  BP('glands', w='smell'),
  CF('sleepy'))
t(8, "You may have seen plug in diffusers that copy the calming scent cats leave with their cheeks. Some cats seem to like them, but the science is mixed. They can help a little, but they're not a replacement for the five pillars.",
  CF('blink'),
  CARDS([['CAN HELP A LITTLE', 'help'], ['NOT A MAGIC FIX', 'replacement']], 'DIFFUSERS'))
t(8, "So when you wash bedding, do it in turns, and leave one familiar blanket around. When you bring in something new, rub a soft cloth on your cat's cheeks, then wipe it on the new object. You're turning a stranger into family.",
  CARDS([['WASH IN TURNS', 'turns'], ['KEEP ONE BLANKET', 'blanket'], ['CHEEK RUB, THEN WIPE', 'cheeks']], 'SMELL HACKS'),
  R(cat=C('floor', 'rub', 'happy'), cam='pushClose'))
t(8, "And when big changes are coming, like a move or a new baby, prepare slowly. Introduce new things a little at a time, keep the old routines, and set up one quiet room that's only for your cat.",
  R(cat=C('box', 'loaf', 'happy'), set='bedroom', cam='push'),
  CF('happy', s='bedroom'))
t(8, "If the stress doesn't improve, talk to your vet. There are behavior specialists, and in some cases calming medication can really help. Asking for help isn't failing. It's being a good cat parent.",
  BF('smile', who='doc', s='lab'),
  LAP(cam='push'))

# ---- 9: RECAP + END ----
t(9, "So let's recap. Six quiet signs your cat might be stressed.",
  CF('open'))
t(9, "Hiding more. Grooming too much or too little. Litter box problems. A tense face and body. Changes in eating, sleep, or attention. And aggression or new scratching.",
  CARDS([['HIDING MORE', 'Hiding'], ['GROOMING CHANGES', 'Grooming'], ['LITTER BOX PROBLEMS', 'Litter'], ['TENSE FACE AND BODY', 'tense'], ['EATING, SLEEP, ATTENTION', 'eating'], ['AGGRESSION OR SCRATCHING', 'aggression']], 'THE 6 SIGNS'))
t(9, "And here's a quick daily check you can do in under a minute. Did your cat eat normally? Did it use the litter box? Did it come say hello, or at least look relaxed? Does its face look soft? If the answers suddenly change, that's your cue to look closer.",
  CARDS([['ATE NORMALLY?', 'eat'], ['USED THE BOX?', 'box'], ['SAID HELLO?', 'hello'], ['SOFT FACE?', 'face']], 'DAILY CHECK'),
  R(human=H('sitBack', 'smile'), cat=C('floor', 'sit', 'blink'), cam='push'))
t(9, "Remember, the goal isn't a cat that's never stressed. Every cat gets scared sometimes. The goal is a cat that feels safe enough to recover, with a hiding place, a routine, and a person who notices.",
  CF('happy'),
  BOX('happy', cam='push'))
t(9, "Your cat will probably never tell you out loud that it's stressed. But now you know how to listen to everything else.",
  CF('blink'),
  LAP(cam='push'))
t(9, "Has your cat ever shown one of these signs? Tell me in the comments. And if you want to understand your cat even better, check out the next video.",
  {'tpl': 'end', 'question': 'Which sign have YOU noticed?'})
