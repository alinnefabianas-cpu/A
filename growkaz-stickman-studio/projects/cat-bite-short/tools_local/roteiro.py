# Short viral "Why your cat bites you while you pet it"
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', **k: dict({'tpl': 'catface', 'set': 'living', 'expr': e}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
t(0, "You're petting your cat. It's purring. Everything is perfect.",
  R(human={'pose': 'sitBack', 'expr': 'happy'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, cam='push', fx='hearts'))
t(0, "And then... CHOMP! It bites you.",
  R(human={'pose': 'sitBack', 'expr': 'shocked'}, cat={'mode': 'lap', 'pose': 'sit', 'expr': 'wide'}, cam='pushClose', fx='bite'),
  CF('wide', fx='freeze'))
t(0, "But why?",
  {'tpl': 'bigface', 'set': 'living', 'expr': 'confused'})
t(1, "Scientists call this petting induced aggression, and it's super common. Your cat isn't being mean. It just had too much.",
  BP('petMeter'))
t(2, "Cats are extremely sensitive to touch. Stroking the same spot over and over goes from nice, to annoying, to way too much.",
  R(human={'pose': 'sitBack', 'expr': 'smile'}, cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'smug'}, cam='left'),
  CF('smug'))
t(3, "But your cat almost always warns you first. A twitching tail. Ears turning sideways. Skin rippling on the back.",
  BP('biteSigns'))
t(3, "And the purring stops.",
  CF('stare', fx='freeze'))
t(4, "When you see the signs, stop. Pet the cheeks and chin, keep it short, and let your cat ask for more.",
  BP('touchMap'),
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, cam='push', fx='hearts'))
t(5, "Has your cat ever bitten you like this? Tell me below!",
  {'tpl': 'end', 'question': 'Has YOUR cat done this?'})
