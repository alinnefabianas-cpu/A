# Short vertical "Why your cat wakes you up at 3 AM"
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
t(0, "It's three a.m. Four little paws climb onto your chest, and a face is staring right at you.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'sleepy'}, 'cat': {'mode': 'chestClimb'}, 'cam': 'push', 'ov': {'badge': '3:00 AM', 'w': 'three'}},
  {'tpl': 'catface', 'set': 'bedroom', 'expr': 'stare', 'fx': 'freeze'})
t(0, "Why does your cat do this?",
  {'tpl': 'bigface', 'set': 'bedroom', 'expr': 'confused'})
t(1, "Reason one: cats are crepuscular. Their wild ancestors hunted at dawn and dusk, so the early morning is prime time.",
  {'tpl': 'wild', 'cat': {'pose': 'crouch'}, 'cam': 'push'},
  {'tpl': 'wild', 'cat': {'pose': 'walk'}, 'cam': 'right'})
t(2, "Reason two: you trained them. One sleepy morning, you got up and filled the bowl.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'sleepy'}, 'cat': {'mode': 'chest', 'pose': 'sit', 'expr': 'open', 'meow': True}, 'cam': 'pushClose', 'ov': {'badge': '5:30 AM', 'w': 'morning'}},
  {'tpl': 'insert', 'kind': 'bowl'})
t(2, "And your cat learned a lesson: climbing on my human works. Every time you give in, that lesson gets stronger.",
  {'tpl': 'bp', 'diagram': 'loop'})
t(3, "Here's the fix. Play hard before bedtime, then give a small meal. Hunt, eat, sleep.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'happy', 'wand': True}, 'cat': {'mode': 'floor', 'pose': 'jump'}, 'cam': 'left'},
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'sleepy'}, 'cat': {'mode': 'bedFoot', 'pose': 'curl', 'expr': 'sleepy'}, 'cam': 'pull', 'fx': 'zzz'})
t(3, "And never reward the wake up call. No food, no attention. Boring wins.",
  {'tpl': 'bigface', 'set': 'bedroom', 'expr': 'sleepy'},
  {'tpl': 'catface', 'set': 'bedroom', 'expr': 'sleepy'})
t(4, "Does your cat wake you up too? Follow for more cat secrets!",
  {'tpl': 'end', 'question': "Your cat's alarm time?"})
