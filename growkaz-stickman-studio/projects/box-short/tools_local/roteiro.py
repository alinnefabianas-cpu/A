# Short "Cats sit in fake squares" (Smith, Byosiere & Chouinard-Thuly 2021; Vinke et al. 2014)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
def Hm(who='you', pose='sitBack', expr='neutral', **k): return dict({'who': who, 'pose': pose, 'expr': expr}, **k)
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', who='you', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e, 'who': who}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
BOX = lambda e='happy', **k: R(cat={'mode': 'box', 'pose': 'loaf', 'expr': e}, **k)
BARS = lambda rows, w=None: {'tpl': 'data', 'kind': 'bars', 'rows': rows, 'w': w}
COVER = {'tpl': 'cover', 'kicker': 'SCIENCE SAYS', 'lines': ['CATS SIT IN', 'FAKE', 'SQUARES'], 'hl': 1, 'catExpr': 'happy'}
t(0, "Your cat will sit inside a square that doesn't even exist.",
  COVER)
t(1, "You already know the rule. If it fits, it sits. Boxes, baskets, even a sheet of paper on the floor.",
  BOX('happy', cam='push'),
  CF('smug'))
t(2, "In 2021, scientists asked cat owners to tape two shapes on the floor at home. One was a real square. The other was an illusion.",
  BF('smile', 'doc', 'lab'),
  BP('kanizsa', show='both'))
t(3, "Just four corners shaped like little pac-men, with nothing between them. Your brain fills in the missing square.",
  BP('kanizsa', show='illusion'))
t(4, "And so did the cats. They sat in the fake square about as often as in the real one.",
  BP('kanizsa', show='sit'))
t(5, "Why the obsession? A box feels safe. In a shelter study, cats given a hiding box calmed down faster than cats without one.",
  BOX('sleepy', cam='pushClose'),
  BARS([['NO HIDING BOX', 0.55, 'MORE STRESS'], ['WITH A HIDING BOX', 0.25, 'CALMER, FASTER']], 'box'))
t(6, "What's the weirdest thing your cat sat in? Tell me below!",
  {'tpl': 'end', 'question': 'Where does YOUR cat sit?'})
