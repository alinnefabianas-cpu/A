# Short viral "Your cat has never tasted sugar"
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
BARS = lambda rows, w=None: {'tpl': 'data', 'kind': 'bars', 'rows': rows, 'w': w}
W = lambda pose='walk', **k: dict({'tpl': 'wild', 'cat': {'pose': pose}}, **k)
LAB = lambda **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True}, **k)
t(0, "Your cat has never tasted sugar. Not once. Not in its entire life.",
  CF('wide', fx='freeze'),
  BF('shocked'))
t(0, "Cake, ice cream, candy... To your cat, sweet tastes like absolutely nothing.",
  R(human={'pose': 'sit', 'expr': 'smile'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'wide'}, cam='pushClose'),
  CF('smug'))
t(1, "In 2005, scientists found out why. The gene cats need to taste sweetness is broken. It simply doesn't work.",
  LAB(cam='left'),
  BP('noSweet', w='sweetness'))
t(2, "Cats are pure meat eaters. Sugar was never on the menu, so evolution just switched that sense off.",
  W('crouch', mouse=True),
  BP('noSweet', w='Cats', w2='meat'))
t(3, "They also have way fewer taste buds. You have about nine thousand. Your cat? Only around four hundred seventy.",
  BARS([['YOU', 0.78, '~9,000'], ['YOUR CAT', 0.06, '~470']], w='You'))
t(4, "So if your cat begs for ice cream, it wants the fat, not the sugar. And sweets aren't safe for cats, so just say no.",
  R(human={'pose': 'sit', 'expr': 'neutral'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'smug'}, cam='push'),
  {'tpl': 'insert', 'kind': 'bowl'},
  BF('confused'))
t(5, "Did you know this? Tell me below!",
  {'tpl': 'end', 'question': 'Did YOU know this?'})
