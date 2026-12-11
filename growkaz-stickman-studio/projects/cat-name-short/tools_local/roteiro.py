# Short "Your cat knows its name (it's just ignoring you)"
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
def Hm(who='you', pose='sitBack', expr='neutral', **k): return dict({'who': who, 'pose': pose, 'expr': expr}, **k)
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', who='you', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e, 'who': who}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
LAB = lambda **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
t(0, "Your cat knows its name. It's just choosing to ignore you.",
  CF('smug', fx='freeze'),
  BF('confused'))
t(1, "In 2019, scientists in Japan tested seventy eight cats. First, they played four ordinary words, one after another. Each time, the cats cared a little less.",
  BF('smile', 'doc', 'lab'),
  CARDS([['WORD 1', 'four'], ['WORD 2', 'ordinary'], ['WORD 3', 'another'], ['WORD 4', 'Each']], 'SAITO ET AL., 2019'),
  CF('sleepy'))
t(2, "Then they played the cat's name. Ears turned. Heads moved. Suddenly, they were paying attention.",
  CF('wide', fx='freeze'),
  R(human=Hm('you', 'sitBack', 'smile'), cat={'mode': 'floor', 'pose': 'sit', 'expr': 'wide'}, cam='pushClose'))
t(2, "It even worked when a total stranger said the name.",
  BF('surprised'))
t(3, "But most cats only showed it with their ears and their head. No running over. They heard you. They just didn't come.",
  R(human=Hm('you', 'sitBack', 'confused'), cat={'mode': 'floor', 'pose': 'loaf', 'expr': 'smug'}, cam='push'),
  CF('smug'))
t(4, "And in 2022, another study found that cats also learn the names of the other cats they live with, and even the names of their humans.",
  CF('open'),
  CARDS([['THEIR OWN NAME', 'learn'], ["OTHER CATS' NAMES", 'other'], ["THEIR HUMANS' NAMES", 'humans']], 'CATS KNOW...'))
t(5, "So next time your cat ignores you... it heard you. Loud and clear.",
  R(human=Hm('you', 'sitBack', 'happy'), cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, fx='hearts', cam='push'),
  CF('blink'))
t(6, "Does your cat come when you call? Tell me below!",
  {'tpl': 'end', 'question': 'Does YOUR cat come?'})
