# Short viral "Cats don't meow at other cats. Only at you."
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
t(0, "Cats almost never meow at other cats. That sound? It's only for you.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'stare', 'fx': 'freeze'},
  R(human={'pose': 'stand', 'expr': 'surprised'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'open', 'meow': True}, cam='pushClose', fx='meow'),
  {'tpl': 'bigface', 'set': 'living', 'expr': 'shocked'})
t(1, "Adult cats talk to each other with smells, body language, and hisses.",
  R(cats='colony', cam='push', fx='scent'),
  {'tpl': 'catface', 'set': 'living', 'expr': 'smug'})
t(1, "Meowing is mostly a kitten thing. It's how babies call their mom.",
  {'tpl': 'kittens', 'mode': 'nurse', 'cam': 'pushClose'})
t(2, "But living with humans, cats noticed something. We're terrible with smells, but we react to sounds.",
  R(human={'pose': 'sit', 'expr': 'confused'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'open'}, cam='left'),
  {'tpl': 'bigface', 'set': 'living', 'expr': 'confused'},
  R(human={'pose': 'sit', 'expr': 'surprised'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'open', 'meow': True}, cam='pushClose', fx='meow'))
t(3, "Feral cats barely meow at all. But pet cats? They can meow non stop.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['FERAL CATS', 0.12, 'rarely'], ['PET CATS', 0.8, 'ALL DAY']], 'w': 'barely'})
t(4, "Some even hide a baby like cry inside their purr, so you can't ignore them.",
  {'tpl': 'bp', 'diagram': 'purrcry'},
  {'tpl': 'catface', 'set': 'bedroom', 'expr': 'open', 'fx': 'meowFace'})
t(5, "And every cat builds its own private language with its human. Your cat's meows mean something only you understand.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'sit', 'expr': 'happy', 'meow': True}, cam='push', fx='meow'),
  {'tpl': 'catface', 'set': 'living', 'expr': 'blink'},
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'chest', 'pose': 'curl'}, cam='pushClose', fx='hearts'))
t(6, "So when your cat meows at you... it's speaking a language it invented just for you.",
  {'tpl': 'bigface', 'set': 'living', 'expr': 'awe'},
  {'tpl': 'catface', 'set': 'living', 'expr': 'happy', 'fx': 'freeze'})
t(7, "Follow. Your cat would want you to.",
  {'tpl': 'end', 'question': "Your cat's favorite meow?"})
