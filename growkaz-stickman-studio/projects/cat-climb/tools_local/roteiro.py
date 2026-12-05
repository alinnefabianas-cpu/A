# Roteiro "Why Does Your Cat Climb On You?" — cada trecho: (capítulo, texto, [specs de shots])
# spec: dict com tpl e parâmetros; o builder divide o trecho entre os specs nas fronteiras de palavras.
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})

# ---- COLD OPEN ----
t(0, "It's three in the morning. You're fast asleep. And then you feel it: four tiny paws, slowly climbing onto your chest.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'sleepy'}, 'cat': {'mode': 'floor', 'pose': 'walk'}, 'cam': 'push', 'ov': {'badge': '3:00 AM', 'w': 'three'}},
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'sleepy'}, 'cat': {'mode': 'chestClimb'}, 'cam': 'pushClose'})
t(0, "You open your eyes, and two glowing eyes are staring right back at you.",
  {'tpl': 'bigface', 'set': 'bedroom', 'expr': 'surprised'},
  {'tpl': 'catface', 'set': 'bedroom', 'expr': 'stare', 'fx': 'freeze'})
t(0, "Why do cats do this? Why do they climb on your lap, your shoulders, your keyboard, and even your face?",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'confused'}, 'cat': {'mode': 'lap'}, 'cam': 'left'},
  {'tpl': 'room', 'set': 'office', 'human': {'pose': 'sit', 'expr': 'neutral'}, 'cat': {'mode': 'keyboard'}, 'cam': 'push'})
t(0, "The answer is a mix of warmth, safety, love, and one reason that is honestly a little shocking.",
  {'tpl': 'title', 'lines': ['WHY DOES YOUR CAT', 'CLIMB ON YOU?'], 'sub': 'THE SHOCKING TRUTH'})

# ---- 1: HEATER ----
t(1, "Reason one: you are a heater. And for a cat, that's a very big deal.",
  {'tpl': 'chapter', 'n': 1, 'str': 'YOU ARE A HEATER', 'set': 'living'})
t(1, "Your body sits at around thirty seven degrees Celsius, about ninety eight point six Fahrenheit.",
  {'tpl': 'bp', 'diagram': 'humanTemp'})
t(1, "Cats feel most comfortable when the air around them is between about thirty and thirty eight degrees. That's much warmer than most of our homes.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['YOUR HOME', 0.55, '21°C'], ['CAT COMFORT', 0.9, '30-38°C']], 'w': 'thirty'})
t(1, "Cats originally come from the deserts of the Middle East and North Africa. Their bodies are built for heat, which is why your cat can happily bake in a sunbeam that would make you sweat.",
  {'tpl': 'wild', 'cat': {'pose': 'sit'}, 'sun': True, 'cam': 'push'},
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'sun', 'pose': 'curl', 'expr': 'sleepy'}, 'cam': 'left', 'fx': 'heat'})
t(1, "Below that comfort zone, a cat has to burn energy just to stay warm. So it goes looking for free heat.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'floor', 'pose': 'sit', 'expr': 'open'}, 'cam': 'push', 'fx': 'cold'})
t(1, "Sunny windows, warm laptops, the top of the fridge, and the warmest, softest object in the house: you.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'sill', 'pose': 'loaf'}, 'cam': 'right'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'smile'}, 'cat': {'mode': 'lap', 'pose': 'curl'}, 'cam': 'push', 'fx': 'heat'})
t(1, "Your lap and your chest are the hottest spots on your body that a cat can actually lie on.",
  {'tpl': 'bp', 'diagram': 'heatmap'})
t(1, "Some cats even learn exactly where your warmest spots are, like the space between your knees, or the curve of your neck.",
  {'tpl': 'bp', 'diagram': 'heatmap'})
t(1, "That's why cats often climb on you when you're under a blanket, or right after you sit down on the couch.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sitBack', 'expr': 'happy'}, 'cat': {'mode': 'lapArrive'}, 'cam': 'left'})
t(1, "To your cat, you are not just a person. You are a living, breathing, purring heated bed.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'happy'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sitBack', 'expr': 'smile'}, 'cat': {'mode': 'chest', 'pose': 'curl'}, 'cam': 'pushClose', 'fx': 'zzz'})

# ---- 2: LOOKOUT ----
t(2, "Reason two: the high ground.",
  {'tpl': 'chapter', 'n': 2, 'str': 'THE HIGH GROUND', 'set': 'wild'})
t(2, "The wild ancestor of your cat, the African wildcat, is a small hunter that is also hunted. Eagles, jackals and big snakes all see it as a meal.",
  {'tpl': 'wild', 'cat': {'pose': 'walk'}, 'cam': 'right'},
  {'tpl': 'wild', 'cat': {'pose': 'crouch'}, 'danger': True, 'cam': 'push'})
t(2, "So it learned that height means safety. From a tree branch, it can watch everything, and nothing can sneak up on it.",
  {'tpl': 'wild', 'cat': {'pose': 'tree'}, 'cam': 'pull'})
t(2, "Your cat still carries that instinct. That's why it loves cat trees, bookshelves and the top of the fridge.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'shelf'}, 'cam': 'up'})
t(2, "Even indoor cats with no predators around feel calmer when they can see the whole room. Being up high gives them a feeling of control.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'shelf'}, 'cam': 'pull'})
t(2, "And when you're standing up, the highest, safest spot in the room is often your shoulders.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'surprised'}, 'cat': {'mode': 'shoulderClimb'}, 'cam': 'push'})
t(2, "From up there, your cat gets a perfect view of the room, and a giant, warm bodyguard right underneath it.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'smile'}, 'cat': {'mode': 'shoulder'}, 'cam': 'pushClose', 'ov': {'callout': 'LOOKOUT TOWER', 'w': 'view'}})
t(2, "Height also helps cats avoid trouble. In homes with several cats, the cat sitting highest often gets left alone, and your lap or shoulder is the best seat in the house.",
  {'tpl': 'room', 'set': 'living', 'cats': 'trio', 'human': {'pose': 'sitBack', 'expr': 'smile'}, 'cam': 'push'})
t(2, "Studies in shelters have found that cats with high places to rest show fewer signs of stress. Height is not a luxury for a cat. It's a need.",
  {'tpl': 'data', 'kind': 'card', 'title': 'SHELTER CATS', 'subtitle': 'STRESS SIGNS', 'from': 100, 'to': 60, 'unit': '%', 'w': 'fewer'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'open'})

# ---- 3: ATTENTION ----
t(3, "Reason three: it works. Climbing on you is the fastest way to get your attention.",
  {'tpl': 'chapter', 'n': 3, 'str': 'IT WORKS', 'set': 'office'})
t(3, "Think about what happens when your cat walks across your keyboard. You stop typing. You look at it. You pet it, or you move it.",
  {'tpl': 'room', 'set': 'office', 'human': {'pose': 'sit', 'expr': 'neutral'}, 'cat': {'mode': 'keyboard', 'pose': 'walk'}, 'cam': 'push'},
  {'tpl': 'insert', 'kind': 'keyboard'},
  {'tpl': 'room', 'set': 'office', 'human': {'pose': 'sit', 'expr': 'smile', 'pet': True}, 'cat': {'mode': 'keyboard', 'pose': 'sit', 'expr': 'happy'}, 'cam': 'left'})
t(3, "Either way, your cat just learned something: when I climb on my human, things happen.",
  {'tpl': 'bp', 'diagram': 'loop'})
t(3, "Scientists call this operant learning. A behavior that gets rewarded is repeated. And cats are very fast learners.",
  {'tpl': 'room', 'set': 'lab', 'doc': True, 'cam': 'push', 'ov': {'readout': ['BEHAVIOR', 'REWARDED = REPEATED'], 'w': 'rewarded'}})
t(3, "And if you laugh, talk to them, or pick them up, that counts as a reward too.",
  {'tpl': 'room', 'set': 'office', 'human': {'pose': 'sit', 'expr': 'joy', 'pet': True}, 'cat': {'mode': 'keyboard', 'pose': 'sit', 'expr': 'happy'}, 'cam': 'pushClose', 'fx': 'hearts'})
t(3, "Some cats even figure out exactly which spot works best: your face. Nobody can keep sleeping with a cat standing on their face.",
  {'tpl': 'bigface', 'set': 'bedroom', 'expr': 'sleepy', 'paw': True},
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'shocked'}, 'cat': {'mode': 'head', 'pose': 'sit', 'expr': 'open'}, 'cam': 'pushClose'})
t(3, "That's why so many cats climb on their humans at breakfast time. Somewhere along the way, a sleepy human got up and filled the bowl.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'sleepy'}, 'cat': {'mode': 'chest', 'pose': 'sit', 'expr': 'open', 'meow': True}, 'cam': 'pushClose', 'ov': {'badge': '5:30 AM', 'w': 'breakfast'}},
  {'tpl': 'insert', 'kind': 'bowl'})
t(3, "One study found that cats can even mix a hidden cry into their purr, a sound similar to a human baby, to make their requests harder to ignore.",
  {'tpl': 'bp', 'diagram': 'purrcry'})
t(3, "So yes, sometimes your cat climbs on you because it loves you. And sometimes, it's climbing on you because it wants second breakfast.",
  {'tpl': 'bigface', 'set': 'bedroom', 'expr': 'smirk'},
  {'tpl': 'catface', 'set': 'bedroom', 'expr': 'smug'})

# ---- 4: BOND ----
t(4, "Reason four: you are family.",
  {'tpl': 'chapter', 'n': 4, 'str': 'YOU ARE FAMILY', 'set': 'living'})
t(4, "Cats have a reputation for being loners. But cats that live together in a friendly group often sleep piled on top of each other.",
  {'tpl': 'room', 'set': 'living', 'cats': 'pile', 'cam': 'push'})
t(4, "They groom each other, rub against each other, and share their warmest sleeping spots.",
  {'tpl': 'room', 'set': 'living', 'cats': 'groom', 'cam': 'left', 'fx': 'hearts'})
t(4, "Lying on top of someone means: I trust you completely. A sleeping cat is a vulnerable cat.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'smile'}, 'cat': {'mode': 'chest', 'pose': 'curl', 'expr': 'sleepy'}, 'cam': 'push', 'fx': 'zzz'})
t(4, "Cats also show trust with the slow blink, a tail held high, and rubbing against your legs. Climbing on you often combines many of these signals at once.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'blink'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'smile'}, 'cat': {'mode': 'floor', 'pose': 'rub', 'tail': 'up'}, 'cam': 'left', 'fx': 'hearts'})
t(4, "In 2019, researchers at Oregon State University tested the bond between cats and their owners, using a test made for human babies.",
  {'tpl': 'room', 'set': 'lab', 'doc': True, 'cam': 'right', 'ov': {'readout': ['OREGON STATE', '2019'], 'w': '2019'}})
t(4, "About sixty four percent of the cats were securely attached. They used their human as a safe base, just like a child uses a parent.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['SECURE', 0.64, '64%'], ['INSECURE', 0.36, '36%']], 'w': 'sixty'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'happy'}, 'cat': {'mode': 'lap', 'pose': 'sit', 'expr': 'happy'}, 'cam': 'push', 'fx': 'hearts'})
t(4, "Some cats even follow one favorite person from room to room, and climb only on them. Often it's the person who feeds them, plays with them, or simply stays still the longest.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'smile'}, 'cat': {'mode': 'floor', 'pose': 'walk', 'tail': 'up'}, 'cam': 'right'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sitBack', 'expr': 'happy'}, 'cat': {'mode': 'chest', 'pose': 'curl'}, 'cam': 'push', 'fx': 'hearts'})
t(4, "So when your cat chooses to sleep on you, it's treating you the same way it would treat its closest cat friend.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'blink'})

# ---- 5: KITTEN ----
t(5, "Reason five: your cat still thinks it's a kitten.",
  {'tpl': 'chapter', 'n': 5, 'str': 'THE KITTEN INSIDE', 'set': 'kittens'})
t(5, "Newborn kittens spend their first weeks climbing all over their mother. They climb to find milk, to stay warm, and to feel safe.",
  {'tpl': 'kittens', 'mode': 'nurse', 'cam': 'push'})
t(5, "While they drink, they push their tiny paws against her belly. That's the origin of kneading, or making biscuits.",
  {'tpl': 'kittens', 'mode': 'knead', 'cam': 'pushClose'})
t(5, "During domestication, cats kept many of these kitten behaviors into adulthood. Scientists call this neoteny.",
  {'tpl': 'bp', 'diagram': 'neoteny'})
t(5, "Some experts believe cats see us as a kind of giant, clumsy, hairless cat. Not exactly mom, but close enough to climb on.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'confused'}, 'cat': {'mode': 'lap', 'pose': 'knead', 'expr': 'happy'}, 'cam': 'left'},
  {'tpl': 'bigface', 'set': 'living', 'expr': 'happy', 'catEars': True})
t(5, "Kittens that are gently handled by people early in life usually grow up more cuddly, and much more likely to climb on their humans.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'happy'}, 'cat': {'mode': 'hands', 'pose': 'sit', 'kitten': True, 'expr': 'happy'}, 'cam': 'push', 'fx': 'hearts'})
t(5, "That's also why some cats suckle on blankets or sweaters. It's the same comforting kitten behavior, carried into adult life.",
  {'tpl': 'insert', 'kind': 'paws'})
t(5, "So when your cat climbs onto your lap and starts kneading, it may be feeling exactly what it felt as a tiny kitten: warm, safe, and loved.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sitBack', 'expr': 'smile'}, 'cat': {'mode': 'lap', 'pose': 'knead', 'expr': 'happy'}, 'cam': 'pushClose', 'fx': 'hearts'})

# ---- 6: SHOCKING ----
t(6, "And now, the shocking one. Your cat is claiming you.",
  {'tpl': 'chapter', 'n': 6, 'str': 'YOU BELONG TO THEM', 'set': 'living', 'bars': 'scope'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'smug', 'fx': 'freeze'})
t(6, "Cats have scent glands all over their bodies: on their cheeks, their chin, their forehead, the base of their tail, and between the pads of their paws.",
  {'tpl': 'bp', 'diagram': 'glands'})
t(6, "Those glands release pheromones, chemical messages that other cats can read. They are invisible to us, but to a cat, they are like name tags.",
  {'tpl': 'bp', 'diagram': 'pheromone'})
t(6, "When your cat rubs its face against you, it's called bunting. It leaves its scent on you.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'smile'}, 'cat': {'mode': 'shoulder', 'pose': 'rub', 'expr': 'happy'}, 'cam': 'pushClose', 'fx': 'scent'})
t(6, "When it kneads you with its paws, the glands in its paws mark you too.",
  {'tpl': 'insert', 'kind': 'paws', 'fx': 'scent'})
t(6, "And when it walks over you, sleeps on you, and rubs its body on you, it covers you in its own smell.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'neutral'}, 'cat': {'mode': 'chest', 'pose': 'walk'}, 'cam': 'left', 'fx': 'scent'})
t(6, "Researchers have found that one of these facial pheromones is used specifically to mark familiar friends, the members of a cat's own group.",
  {'tpl': 'room', 'set': 'lab', 'doc': True, 'cam': 'push', 'ov': {'callout': 'FACIAL PHEROMONE', 'w': 'facial'}})
t(6, "In a cat colony, everyone shares a group smell. It's how cats know who belongs, and who is a stranger.",
  {'tpl': 'room', 'set': 'living', 'cats': 'colony', 'cam': 'right', 'fx': 'scent'})
t(6, "So when your cat climbs all over you, it's mixing its scent with yours. It's turning you into a member of its colony.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'surprised'}, 'cat': {'mode': 'shoulder', 'pose': 'rub', 'expr': 'happy'}, 'cam': 'push', 'fx': 'scent'})
t(6, "In other words, you don't own your cat. Your cat has labeled you, very carefully, as its property.",
  {'tpl': 'bigface', 'set': 'living', 'expr': 'shocked', 'stamp': 'MINE', 'bars': 'scope'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'smug'})
t(6, "Have you ever seen your cat rub its cheek on the corner of a door, a table leg, or your shoes? It's the same thing. It's marking its territory, and you are part of that territory.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'floor', 'pose': 'rub'}, 'doorFrame': True, 'cam': 'push', 'fx': 'scent'},
  {'tpl': 'bp', 'diagram': 'territory'})
t(6, "Scent also fades over time, so cats keep re-marking the people they love. That's why the rubbing never really stops. Your cat is keeping its label fresh.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'smile'}, 'cat': {'mode': 'lap', 'pose': 'rub', 'expr': 'happy'}, 'cam': 'pushClose', 'fx': 'scent'})
t(6, "And that's also why your cat often climbs on you right after you come home. You smell like the outside world, and it needs to fix that, fast.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'happy'}, 'cat': {'mode': 'floor', 'pose': 'rub'}, 'door': True, 'cam': 'left', 'fx': 'scent'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'smile'}, 'cat': {'mode': 'shoulderClimb'}, 'cam': 'pushClose', 'fx': 'scent'})

# ---- 7: WARNING ----
t(7, "But sometimes, climbing can be a warning sign.",
  {'tpl': 'chapter', 'n': 7, 'str': 'WHEN TO WORRY', 'set': 'bedroom'})
t(7, "If a cat that usually keeps its distance suddenly becomes very clingy, it may be stressed, or it may not feel well.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'sit', 'expr': 'worried'}, 'cat': {'mode': 'lap', 'pose': 'loaf', 'expr': 'sleepy'}, 'cam': 'push'})
t(7, "Cats are experts at hiding pain. Clinginess, hiding, eating less, or sleeping much more than usual can all be clues.",
  {'tpl': 'bp', 'diagram': 'warning'})
t(7, "Big changes like moving, a new pet, or a new baby can also make a cat seek extra comfort.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'worried'}, 'cat': {'mode': 'floor', 'pose': 'sit', 'expr': 'wide'}, 'boxes': True, 'cam': 'right'})
t(7, "Older cats can also become more clingy as their eyesight and hearing fade, because staying close to you helps them feel secure.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'sit', 'expr': 'smile'}, 'cat': {'mode': 'lap', 'pose': 'loaf', 'expr': 'sleepy', 'old': True}, 'cam': 'push'})
t(7, "If the change is sudden and you're not sure why, a quick visit to the vet is always a good idea.",
  {'tpl': 'room', 'set': 'lab', 'doc': True, 'cat': {'mode': 'table', 'pose': 'sit'}, 'cam': 'push'})

# ---- 8: RESPOND ----
t(8, "So, what should you do when your cat climbs on you?",
  {'tpl': 'chapter', 'n': 8, 'str': 'WHAT TO DO', 'set': 'living'})
t(8, "Most of the time, just enjoy it. Your cat is giving you warmth, trust, and its very best compliment.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sitBack', 'expr': 'happy'}, 'cat': {'mode': 'chest', 'pose': 'curl', 'expr': 'sleepy'}, 'cam': 'push', 'fx': 'hearts'})
t(8, "If the claws hurt, keep them trimmed, or put a soft blanket on your lap before your cat settles in.",
  {'tpl': 'insert', 'kind': 'claws'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'smile'}, 'cat': {'mode': 'lap', 'pose': 'loaf'}, 'blanket': True, 'cam': 'left'})
t(8, "If you need a break, don't push your cat away. Offer it a warm bed or a cat tree right next to you.",
  {'tpl': 'room', 'set': 'office', 'human': {'pose': 'sit', 'expr': 'smile'}, 'cat': {'mode': 'bedNext', 'pose': 'curl'}, 'cam': 'right'})
t(8, "Cats often prefer people who let them make the first move. So let your cat come to you, and it will come to you more often.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'smile'}, 'cat': {'mode': 'floor', 'pose': 'walk'}, 'cam': 'right'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'happy'}, 'cat': {'mode': 'lapArrive'}, 'cam': 'push'})
t(8, "If your cat loves your shoulders, a sturdy cat tree by the window gives it the same great view, without the claws in your back.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'shelf', 'pose': 'sit'}, 'cam': 'up'})
t(8, "And for the three a.m. wake up calls, don't reward them with food, or your cat will learn that climbing on your face works.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'sleepy'}, 'cat': {'mode': 'chest', 'pose': 'sit', 'expr': 'open', 'meow': True}, 'cam': 'push', 'ov': {'badge': '3:00 AM', 'w': 'three'}})
t(8, "Instead, play with your cat before bedtime, and give it a small meal. A tired, full cat sleeps much better.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'happy', 'wand': True}, 'cat': {'mode': 'floor', 'pose': 'jump'}, 'cam': 'left'},
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'sleepy'}, 'cat': {'mode': 'bedFoot', 'pose': 'curl', 'expr': 'sleepy'}, 'cam': 'pull', 'fx': 'zzz'})

# ---- END ----
t(8, "And remember, every cat is different. Some are lap cats, some are shoulder cats, and some prefer to sit right next to you. All of them are showing love in their own way.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sitBack', 'expr': 'happy'}, 'cats': 'trio', 'cam': 'pull', 'fx': 'hearts'})
t(9, "So, why does your cat climb on you? Because you're warm, you're tall, you're useful, you're family, and most of all, you are theirs.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sitBack', 'expr': 'happy'}, 'cat': {'mode': 'chest', 'pose': 'curl'}, 'cam': 'pull', 'fx': 'hearts'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'blink'})
t(9, "Next time you feel those four little paws climbing onto your chest, you'll know: you've been claimed.",
  {'tpl': 'title', 'lines': ["YOU'VE BEEN", 'CLAIMED'], 'sub': None})
t(9, "Where does your cat love to climb the most? Tell me in the comments, and subscribe for more cat science.",
  {'tpl': 'end', 'question': 'Where does YOUR cat climb?'})
