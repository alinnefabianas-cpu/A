# Short "Your cat hides a baby cry in its purr" (McComb et al. 2009, Current Biology)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
def Hm(who='you', pose='sitBack', expr='neutral', **k): return dict({'who': who, 'pose': pose, 'expr': expr}, **k)
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', who='you', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e, 'who': who}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
COVER = {'tpl': 'cover', 'kicker': "IT'S A TRICK", 'lines': ['YOUR CAT', 'HIDES A CRY', 'IN ITS PURR'], 'hl': 1, 'catExpr': 'smug'}
t(0, "Your cat is hiding a secret sound inside its purr.",
  COVER)
t(1, "Ever notice your cat purrs louder right before breakfast? That's not a coincidence.",
  R(human=Hm('you', 'stand', 'sleepy'), cat={'mode': 'floor', 'pose': 'sit', 'expr': 'open'}, cam='push'),
  CF('smug'))
t(2, "In 2009, scientists at the University of Sussex recorded cats purring in two situations: relaxing, and asking for food.",
  BF('smile', 'doc', 'lab'),
  CARDS([['RELAXED PURR', 'relaxing'], ['FOOD PURR', 'food']], 'MCCOMB ET AL., 2009'))
t(3, "The food purr had something extra. A high pitched cry, buried right inside the low rumble.",
  BP('purrcry'))
t(3, "And that cry sits in the same range as a human baby crying.",
  BP('purrcry'),
  BF('surprised'))
t(4, "When people heard the recordings, they rated the food purrs as more urgent and harder to ignore. Even people who never owned a cat.",
  CARDS([['MORE URGENT', 'urgent'], ['HARDER TO IGNORE', 'ignore']], 'WHAT PEOPLE FELT'),
  BF('confused'))
t(5, "So your cat isn't just being cute. It's using your own parenting instincts to get breakfast.",
  CF('smug'),
  R(human=Hm('you', 'stand', 'smile'), cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, cam='pushClose', fx='hearts'))
t(6, "Does your cat do the breakfast purr? Tell me below!",
  {'tpl': 'end', 'question': 'Does YOUR cat do it?'})
