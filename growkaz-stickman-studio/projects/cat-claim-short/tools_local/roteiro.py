# Short vertical "Your cat isn't cuddling you. It's claiming you."
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
t(0, "Your cat isn't just cuddling you. It's claiming you.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'smug', 'fx': 'freeze'},
  {'tpl': 'bigface', 'set': 'living', 'expr': 'shocked'})
t(1, "Cats have scent glands on their cheeks, their chin, their forehead, and between their paw pads.",
  {'tpl': 'bp', 'diagram': 'glands'})
t(1, "When your cat rubs its face on you, that's called bunting. It's leaving its scent on you.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'sit', 'expr': 'smile'}, 'cat': {'mode': 'shoulder', 'pose': 'rub', 'expr': 'happy'}, 'cam': 'pushClose', 'fx': 'scent'})
t(1, "When it kneads you, the glands in its paws mark you too.",
  {'tpl': 'insert', 'kind': 'paws', 'fx': 'scent'})
t(1, "And when it sleeps on you, it covers you in its smell.",
  {'tpl': 'room', 'set': 'bedroom', 'human': {'pose': 'lie', 'expr': 'sleepy'}, 'cat': {'mode': 'chest', 'pose': 'curl', 'expr': 'sleepy'}, 'cam': 'push', 'fx': 'scent'})
t(2, "To other cats, that smell says one thing: this human is my property.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'smug'},
  {'tpl': 'bigface', 'set': 'living', 'expr': 'shocked', 'stamp': 'MINE', 'bars': 'scope'})
t(2, "That's why your cat rubs on you the second you come home. You smell like the outside world, and it has to fix that, fast.",
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'happy'}, 'cat': {'mode': 'floor', 'pose': 'rub'}, 'door': True, 'cam': 'push', 'fx': 'scent'},
  {'tpl': 'room', 'set': 'living', 'human': {'pose': 'stand', 'expr': 'surprised'}, 'cat': {'mode': 'shoulderClimb'}, 'cam': 'pushClose', 'fx': 'scent'})
t(3, "So next time your cat climbs on you, congratulations. You've been claimed.",
  {'tpl': 'title', 'lines': ["YOU'VE BEEN", 'CLAIMED'], 'sub': None})
t(3, "Follow for more cat secrets!",
  {'tpl': 'end', 'question': 'Has YOUR cat claimed you?'})
