# Roteiro "Why Do Cats Knock Things Off Tables?" — (capítulo, texto, specs de plano)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})

# ---- COLD OPEN ----
t(0, "There's a glass of water on the edge of the table. Your cat walks over, sits down, and looks you straight in the eyes.",
  {'tpl': 'table', 'obj': 'glass', 'cat': 'sit', 'human': 'stand', 'cam': 'push'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'stare'})
t(0, "Then, very slowly, one paw reaches out. Tap. Tap. Push.",
  {'tpl': 'paw', 'obj': 'glass', 'mode': 'tap', 'taps': ['Tap', 'Push']},
  {'tpl': 'table', 'obj': 'glass', 'cat': 'swat', 'push': 'Push', 'fall': True, 'freeze': True})
t(0, "Why do cats do this? Are they evil geniuses, or is there a real reason behind the chaos?",
  {'tpl': 'bigface', 'set': 'living', 'expr': 'shocked'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'smug'})
t(0, "If you live with a cat, you've probably seen this a hundred times. Pens, keys, phones, cups, plants. Nothing on a flat surface is safe.",
  {'tpl': 'table', 'obj': 'keys', 'cat': 'swat', 'push': 'keys', 'fall': True, 'cam': 'left'},
  {'tpl': 'table', 'obj': 'plant', 'cat': 'swat', 'push': 'safe', 'fall': True, 'cam': 'right'})
t(0, "Scientists and vets have some answers, and the last one might change how you react forever.",
  {'tpl': 'title', 'lines': ['WHY DO CATS KNOCK', 'THINGS OFF TABLES?'], 'sub': 'THE REAL REASONS'})

# ---- 1: HUNTER'S TEST ----
t(1, "Reason one: the hunter's test.",
  {'tpl': 'chapter', 'n': 1, 'str': "THE HUNTER'S TEST", 'set': 'wild'})
t(1, "In the wild, a cat can't afford to get hurt. Before it bites something, it taps it with a paw first.",
  {'tpl': 'wild', 'cat': {'pose': 'crouch'}, 'cam': 'push'},
  {'tpl': 'wild', 'cat': {'pose': 'swat'}, 'mouse': True, 'cam': 'pushClose'})
t(1, "Is it alive? Will it run? Will it bite back? A quick tap gives the answer, without risking its face.",
  {'tpl': 'bp', 'diagram': 'tapQuestions'})
t(1, "Big cats do it too. Lions and tigers often paw at unfamiliar objects before they ever touch them with their mouths.",
  {'tpl': 'wild', 'cat': {'pose': 'swat'}, 'big': True, 'cam': 'push'})
t(1, "Mother cats even bring injured prey back to their kittens, so the kittens can practice tapping and pouncing safely.",
  {'tpl': 'kittens', 'mode': 'nurse', 'cam': 'push'})
t(1, "A cat's paws are packed with sensitive nerve endings. They can feel texture, weight, temperature and even tiny vibrations.",
  {'tpl': 'bp', 'diagram': 'pawSensors'})
t(1, "Your cat's whiskers help too. They sense the shape and position of an object right in front of its face, where its eyes can't focus well.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'open'})
t(1, "So when your cat taps a pen across the table, it's doing exactly what its ancestors did with a mouse. Testing it.",
  {'tpl': 'paw', 'obj': 'pen', 'mode': 'tap', 'taps': ['taps', 'Testing']},
  {'tpl': 'table', 'obj': 'pen', 'cat': 'swat', 'push': 'Testing', 'fall': True, 'cam': 'left'})
t(1, "And if the object moves, wobbles or rolls, that's even more exciting. Things that move are things worth hunting.",
  {'tpl': 'table', 'obj': 'cup', 'cat': 'swat', 'push': 'rolls', 'fall': True, 'cam': 'push'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'wide'})
t(1, "Even well fed house cats keep this instinct. Hunting and eating are controlled by different parts of the brain, so a full belly doesn't switch off the hunter.",
  {'tpl': 'bp', 'diagram': 'brain'},
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, 'cam': 'push'})

# ---- 2: LITTLE SCIENTIST ----
t(1, "Some cats are much more into it than others. Young, active cats and very playful personalities tend to be the biggest table bandits.",
  {'tpl': 'room', 'set': 'living', 'cats': 'kittensPlay', 'cam': 'left'})
t(2, "Reason two: your cat is a little scientist.",
  {'tpl': 'chapter', 'n': 2, 'str': 'THE LITTLE SCIENTIST', 'set': 'living'})
t(2, "Cats are curious, and they learn about the world by poking it. What happens if I push this? It falls. What if I push it again?",
  {'tpl': 'table', 'obj': 'keys', 'cat': 'swat', 'push': 'falls', 'fall': True, 'cam': 'left'},
  {'tpl': 'table', 'obj': 'phone', 'cat': 'swat', 'push': 'again', 'fall': True, 'cam': 'right'})
t(2, "Kittens spend hours batting at things to learn how objects move, how far they go, and what sound they make when they hit the floor.",
  {'tpl': 'room', 'set': 'living', 'cats': 'kittensPlay', 'cam': 'push'})
t(2, "For an adult cat, a falling object is a tiny experiment with a very satisfying result: movement, noise, and sometimes, a human running into the room.",
  {'tpl': 'table', 'obj': 'plant', 'cat': 'swat', 'push': 'movement', 'fall': True, 'cam': 'push'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'shocked'}, 'cat': {'mode': 'floor', 'pose': 'sit', 'expr': 'smug'}, 'door': True, 'cam': 'left'})
t(2, "Gravity never gets old for a cat. The object falls the same way every time, but your cat checks again anyway, just to be sure.",
  {'tpl': 'table', 'obj': 'cup', 'cat': 'swat', 'push': 'checks', 'fall': True, 'cam': 'push'})
t(2, "Some cats watch the object all the way to the floor, then look back up at you, as if to say: did you see that?",
  {'tpl': 'table', 'obj': 'pen', 'cat': 'sit', 'broken': True, 'cam': 'pushClose'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'smug'})
t(2, "Cats also seem to prefer pushing things from high places. A shelf gives the longest fall, and the biggest payoff.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'shelf', 'pose': 'swat'}, 'shelfFall': True, 'cam': 'up'})
t(2, "New things are especially tempting. A mug you just put down, a set of keys, or anything out of its usual place gets inspected right away.",
  {'tpl': 'paw', 'obj': 'cup', 'mode': 'tap', 'taps': ['keys', 'inspected']})
t(2, "Cats also seem to enjoy the sound. A crash, a clink or a thud is a big, interesting event in a quiet house.",
  {'tpl': 'bp', 'diagram': 'soundWave'})
t(2, "Some scientists even describe cats as testing cause and effect, the same way toddlers drop spoons from their high chairs again and again.",
  {'tpl': 'room', 'set': 'lab', 'doc': True, 'cam': 'push', 'ov': {'readout': ['CAUSE', '→ EFFECT'], 'w': 'cause'}},
  {'tpl': 'bp', 'diagram': 'toddler'})

# ---- 3: ATTENTION ----
t(3, "Reason three: it gets your attention. Every single time.",
  {'tpl': 'chapter', 'n': 3, 'str': 'IT GETS ATTENTION', 'set': 'office'})
t(3, "Watch carefully the next time it happens. Many cats look right at you before they push something off. That's not an accident.",
  {'tpl': 'table', 'obj': 'cup', 'set': 'office', 'cat': 'sit', 'human': 'sit', 'cam': 'push'},
  {'tpl': 'catface', 'set': 'office', 'expr': 'stare'})
t(3, "You're working, or watching TV, or scrolling on your phone. Your cat walks onto the desk. Nothing happens.",
  {'tpl': 'room', 'set': 'office', 'human': {'pose': 'sit', 'expr': 'neutral'}, 'cat': {'mode': 'keyboard', 'pose': 'walk'}, 'cam': 'right'})
t(3, "Then the pen hits the floor, and suddenly you're looking, talking, and getting up. Mission accomplished.",
  {'tpl': 'table', 'obj': 'pen', 'set': 'office', 'cat': 'swat', 'push': 'pen', 'fall': True, 'human': 'sitShock', 'cam': 'push'},
  {'tpl': 'bigface', 'set': 'office', 'expr': 'angry'})
t(3, "Some cats even look at you, wait until you notice, and only then push. That's a cat that knows its audience.",
  {'tpl': 'table', 'obj': 'cup', 'cat': 'swat', 'push': 'push', 'fall': True, 'human': 'stand', 'cam': 'push'})
t(3, "To a cat, even a frustrated 'Hey! Stop that!' is still attention. And attention is a reward.",
  {'tpl': 'room', 'set': 'office', 'human': {'pose': 'stand', 'expr': 'angry'}, 'cat': {'mode': 'floor', 'pose': 'sit', 'expr': 'happy'}, 'cam': 'left', 'ov': {'callout': 'STILL A REWARD', 'w': 'reward'}})
t(3, "Remember, studies show that many cats prefer interacting with people even over food. Your reaction is the prize.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['PEOPLE', 0.9, '#1'], ['FOOD', 0.6, '#2'], ['TOYS', 0.4, '#3']], 'w': 'prefer'})
t(3, "Even the sound of your footsteps coming to check is part of the fun. For an indoor cat, that may be the most exciting thing that happened all afternoon.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'worried'}, 'cat': {'mode': 'floor', 'pose': 'sit', 'expr': 'happy', 'tail': 'up'}, 'door': True, 'cam': 'push'})
t(3, "Cats are excellent at learning what works. One study even found that cats recognize their own names, especially when their owner says them.",
  {'tpl': 'room', 'set': 'lab', 'doc': True, 'cam': 'right', 'ov': {'readout': ['CATS KNOW', 'THEIR NAMES'], 'w': 'names'}})
t(3, "Knocking something off a table works almost every time. From your cat's point of view, why would it ever stop?",
  {'tpl': 'catface', 'set': 'office', 'expr': 'smug'})
t(3, "So if your cat knocks things over mostly when you're busy, it's probably saying: hey, look at me.",
  {'tpl': 'catface', 'set': 'office', 'expr': 'open'},
  {'tpl': 'bp', 'diagram': 'loop'})

# ---- 4: BOREDOM ----
t(4, "Reason four: boredom.",
  {'tpl': 'chapter', 'n': 4, 'str': 'BOREDOM', 'set': 'living'})
t(4, "A wild cat spends hours every day stalking, chasing and pouncing. It may hunt ten or more times a day.",
  {'tpl': 'wild', 'cat': {'pose': 'walk'}, 'cam': 'right'},
  {'tpl': 'data', 'kind': 'card', 'title': 'WILD CAT', 'subtitle': 'HUNTS PER DAY', 'from': 0, 'to': 10, 'unit': '+', 'w': 'ten'})
t(4, "An indoor cat often has nothing to hunt at all. All that energy has to go somewhere.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'sill', 'pose': 'loaf', 'expr': 'sleepy'}, 'cam': 'push', 'fx': 'zzz'})
t(4, "And that somewhere is often your bookshelf, your kitchen counter, or the remote control on the coffee table.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'shelf', 'pose': 'swat'}, 'shelfFall': True, 'cam': 'up'},
  {'tpl': 'table', 'obj': 'remote', 'cat': 'swat', 'push': 'remote', 'fall': True, 'cam': 'left'})
t(4, "Cats that don't get enough play are more likely to invent their own games. Unfortunately, those games usually involve gravity.",
  {'tpl': 'table', 'obj': 'glass', 'cat': 'swat', 'push': 'gravity', 'fall': True, 'cam': 'push'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'happy'})
t(4, "Without enough play, cats can get frustrated and stressed. Some start overeating, overgrooming, or attacking feet under the blanket.",
  {'tpl': 'bp', 'diagram': 'warning2'})
t(4, "Experts often recommend at least two play sessions a day, around ten to fifteen minutes each, for indoor cats. A tired cat is a calmer cat.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['SESSIONS / DAY', 0.5, '2+'], ['MINUTES EACH', 0.8, '10-15']], 'w': 'two'},
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'sun', 'pose': 'curl', 'expr': 'sleepy'}, 'cam': 'left', 'fx': 'zzz'})
t(4, "Even a cardboard box, a crumpled paper ball, or a new spot by the window can make a bored cat's day more interesting.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'floor', 'pose': 'swat', 'expr': 'happy'}, 'puzzle': True, 'cam': 'right'})
t(4, "If the knocking happens a lot, especially at night or in the early morning, your cat might simply need more to do.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'sleepy'}, 'cat': {'mode': 'nightstand'}, 'cam': 'push', 'ov': {'badge': '4:00 AM', 'w': 'night'}})

# ---- 5: HUNGER ----
t(5, "Reason five: breakfast, please.",
  {'tpl': 'chapter', 'n': 5, 'str': 'BREAKFAST, PLEASE', 'set': 'bedroom'})
t(5, "Some cats have figured out that the fastest way to get a sleepy human out of bed is a loud crash.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'shocked'}, 'cat': {'mode': 'nightstand', 'pose': 'swat'}, 'nightFall': True, 'cam': 'pushClose', 'ov': {'badge': '5:30 AM', 'w': 'crash'}})
t(5, "If your cat knocks things over right before mealtime, and you respond by filling the bowl, you've just taught it a trick.",
  {'tpl': 'insert', 'kind': 'bowl'},
  {'tpl': 'bp', 'diagram': 'loop'})
t(5, "Cats are crepuscular, which means they're naturally most active at dawn and dusk. That's prime time for hunting, and for knocking things over.",
  {'tpl': 'bp', 'diagram': 'clock'})
t(5, "In the wild, cats eat many small meals, often after hunting around dawn and dusk. Your cat's internal clock still follows that rhythm.",
  {'tpl': 'wild', 'cat': {'pose': 'crouch'}, 'mouse': True, 'cam': 'push'})
t(5, "So that six a.m. crash in the kitchen? It's not chaos. It's an alarm clock with fur.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'shocked'}, 'cat': {'mode': 'nightstand', 'pose': 'swat'}, 'nightFall': True, 'cam': 'push', 'ov': {'badge': '6:00 AM', 'w': 'six'}})
t(5, "Some cats even push the empty food bowl itself across the floor. The message is hard to miss.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'floor', 'pose': 'swat', 'expr': 'smug'}, 'feeder': False, 'bowlPush': True, 'cam': 'pushClose'})
t(5, "An automatic feeder can help, because then the food arrives on schedule, no matter what your cat breaks.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'floor', 'pose': 'sit', 'expr': 'happy'}, 'feeder': True, 'cam': 'push'})

# ---- 6: SHOCKING ----
t(6, "And now, the most important part. Your cat isn't being naughty.",
  {'tpl': 'chapter', 'n': 6, 'kicker': 'THE TWIST', 'str': "IT'S NOT NAUGHTY", 'set': 'living', 'bars': 'scope'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'open', 'fx': 'freeze'})
t(6, "Cats don't understand the human idea of good and bad behavior. To your cat, a glass on the floor isn't a crime. It's just something that happened.",
  {'tpl': 'bp', 'diagram': 'catLogic'},
  {'tpl': 'table', 'obj': 'glass', 'cat': 'sit', 'broken': True, 'cam': 'push'})
t(6, "And here's the shocking part. Punishing a cat almost never works. Yelling, spraying water, or chasing your cat doesn't teach it to leave the table alone.",
  {'tpl': 'bigface', 'set': 'living', 'expr': 'angry', 'stamp': 'NO', 'stampWord': 'never'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'point', 'expr': 'angry'}, 'cat': {'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, 'cam': 'left'})
t(6, "Instead, your cat learns something else: that you are scary. It connects the bad experience with you, not with the table.",
  {'tpl': 'bp', 'diagram': 'punish'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'wide'})
t(6, "Vets warn that punishment can make cats stressed and fearful, and stressed cats often develop more problem behaviors, not fewer.",
  {'tpl': 'room', 'set': 'lab', 'doc': True, 'cam': 'push', 'ov': {'readout': ['PUNISHMENT', '= MORE STRESS'], 'w': 'stressed'}})
t(6, "Cats also don't feel guilt the way people do. That guilty look is usually your cat reacting to your angry voice and body language.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'wide'},
  {'tpl': 'bigface', 'set': 'living', 'expr': 'angry'})
t(6, "And your cat isn't taking revenge. Cats don't plan revenge. They simply repeat what works.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'blink'})
t(6, "Your cat may even learn to wait until you leave the room. The glass still falls. You just don't see it.",
  {'tpl': 'table', 'obj': 'glass', 'cat': 'swat', 'push': 'falls', 'fall': True, 'empty': True, 'cam': 'pull'})
t(6, "Instead of punishment, try redirection. Calmly move your cat to a better spot, and reward it there.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'smile', 'hold': True}, 'cat': {'mode': 'hands', 'pose': 'sit', 'expr': 'happy'}, 'cam': 'push'})
t(6, "So the real solution isn't to stop the hunter inside your cat. It's to give that hunter something better to do.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'blink'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'happy', 'wand': True}, 'cat': {'mode': 'floor', 'pose': 'jump'}, 'cam': 'push'})

# ---- 7: HOW TO STOP ----
t(7, "So, how do you stop it?",
  {'tpl': 'chapter', 'n': 7, 'kicker': 'THE FIX', 'str': 'HOW TO STOP IT', 'set': 'living'})
t(7, "Step one: play. Two or three short, intense play sessions a day, with a wand toy that moves like prey. Let your cat catch it at the end.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'happy', 'wand': True}, 'cat': {'mode': 'floor', 'pose': 'jump'}, 'cam': 'left'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'smile', 'wand': True}, 'cat': {'mode': 'floor', 'pose': 'crouch', 'expr': 'wide'}, 'cam': 'pushClose'})
t(7, "Step two: let them work for food. Puzzle feeders and treat balls give your cat something to bat and push, legally.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'floor', 'pose': 'swat', 'expr': 'happy'}, 'puzzle': True, 'cam': 'push'})
t(7, "Step three: make a knock off zone. A shelf or a cat tree with light toys your cat is allowed to push off. Some owners even use ping pong balls.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'shelf', 'pose': 'swat', 'expr': 'happy'}, 'shelfFall': True, 'balls': True, 'cam': 'up'})
t(7, "Step four: protect the precious stuff. Put breakables away, and keep glasses in the middle of the table, not on the edge.",
  {'tpl': 'table', 'obj': 'glass', 'center': True, 'cat': 'sit', 'cam': 'push'})
t(7, "A short play session right before breakfast also helps. It copies the natural routine of hunt, eat, groom, and sleep.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'happy', 'wand': True}, 'cat': {'mode': 'floor', 'pose': 'jump'}, 'cam': 'push'},
  {'tpl': 'insert', 'kind': 'bowl'})
t(7, "Step five: don't reward the crash. Stay calm, pick it up later, and give attention when your cat is doing something you like instead.",
  {'tpl': 'bigface', 'set': 'living', 'expr': 'neutral'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sitBack', 'expr': 'happy'}, 'cat': {'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, 'cam': 'push', 'fx': 'hearts'})
t(7, "Step six: change the spot. Double sided tape on a favorite shelf, or clearing the edge, makes it much less fun.",
  {'tpl': 'table', 'obj': 'cup', 'center': True, 'tape': True, 'cat': 'sit', 'cam': 'left'})
t(7, "And give your cat a window perch or a bird feeder to watch. A busy mind has less time for gravity experiments.",
  {'tpl': 'room', 'set': 'living', 'cat': {'mode': 'sill', 'pose': 'sit', 'expr': 'wide'}, 'cam': 'push'})
t(7, "Most of all, be consistent. Everyone in the house should react the same way, or your cat will keep testing the rules.",
  {'tpl': 'room', 'set': 'living', 'cats': None, 'human': {'pose': 'stand', 'expr': 'determined'}, 'cat': {'mode': 'floor', 'pose': 'sit'}, 'cam': 'right'})
t(7, "And if the knocking suddenly starts out of nowhere, along with other changes in behavior, a quick vet check is always a good idea.",
  {'tpl': 'room', 'set': 'lab', 'doc': True, 'cat': {'mode': 'table', 'pose': 'sit'}, 'cam': 'push'})

# ---- END ----
t(8, "So, why do cats knock things off tables? Because they're hunters, scientists, attention seekers, and sometimes just very hungry.",
  {'tpl': 'table', 'obj': 'cup', 'cat': 'swat', 'push': 'hungry', 'fall': True, 'cam': 'pull'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'smug'})
t(8, "Give them the right outlets, and you'll have a happier cat, and a lot fewer broken mugs.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sitBack', 'expr': 'happy'}, 'cat': {'mode': 'chest', 'pose': 'curl'}, 'cam': 'pull', 'fx': 'hearts'})
t(8, "But they're never trying to make you angry. They're just being cats.",
  {'tpl': 'title', 'lines': ['JUST', 'BEING CATS'], 'sub': None})
t(8, "So next time a mug goes flying, take a breath. Your little hunter is just doing its job.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'blink'})
t(8, "What's the weirdest thing your cat has ever knocked over? Tell me in the comments, and subscribe for more cat science.",
  {'tpl': 'end', 'question': 'What did YOUR cat knock over?'})
