# Short "How your cat drinks water (it's physics)"
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
def Hm(who='you', pose='sitBack', expr='neutral', **k): return dict({'who': who, 'pose': pose, 'expr': expr}, **k)
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', who='you', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e, 'who': who}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
t(0, "Your cat doesn't drink water the way you think. It uses physics.",
  CF('smug', fx='freeze'),
  BF('confused'))
t(1, "It looks like the tongue scoops up water like a spoon. It doesn't.",
  R(human=Hm('you', 'sitBack', 'smile'), cat={'mode': 'floor', 'pose': 'sit', 'expr': 'open'}, cam='push'),
  CF('open'))
t(2, "In 2010, scientists at MIT filmed cats with high speed cameras. The tip of the tongue curls backward, and barely touches the surface.",
  BF('smile', 'doc', 'lab'),
  BP('lapping', title='SLOW MOTION'))
t(2, "Then the cat pulls it up so fast that a little column of water shoots up behind it.",
  BP('lapping', title='WATER COLUMN'),
  CF('wide'))
t(3, "And right before gravity pulls it back down... snap! The cat closes its mouth and catches it.",
  BP('lapping', title='SNAP!', snap=True),
  CF('blink'))
t(4, "Your cat does this about four times every second. Way too fast for your eyes to see.",
  CARDS([['~4 LAPS PER SECOND', 'four'], ['TOO FAST TO SEE', 'fast']], 'REIS ET AL., 2010'),
  CF('smug'))
t(5, "And the whole study started because a scientist watched his own cat drinking at breakfast.",
  R(human=Hm('you', 'sitBack', 'smile'), cat={'mode': 'floor', 'pose': 'sit', 'expr': 'happy'}, cam='push'),
  CF('happy'))
t(6, "Have you ever watched your cat drink? Tell me below!",
  {'tpl': 'end', 'question': 'Watched YOUR cat drink?'})
