# Short "How to say I love you in cat" (slow blink, Humphrey et al. 2020)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
def Hm(who='you', pose='sitBack', expr='neutral', **k): return dict({'who': who, 'pose': pose, 'expr': expr}, **k)
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', who='you', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e, 'who': who}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
COVER = {'tpl': 'cover', 'kicker': 'TRY THIS TONIGHT', 'lines': ['SAY', 'I LOVE YOU', 'IN CAT'], 'hl': 1}
t(0, "This is how you say I love you... in cat.",
  COVER)
t(1, "Your cat already says it to you. You just keep missing it.",
  CF('stare'),
  BF('confused'))
t(2, "When a cat looks at you and slowly closes its eyes, that's not sleepiness. It's trust.",
  CF('blink'),
  BP('blinkEyes'))
t(2, "In the wild, closing your eyes in front of someone means: I know you won't hurt me.",
  R(human=Hm('you', 'sitBack', 'smile'), cat={'mode': 'floor', 'pose': 'sit', 'expr': 'blink'}, cam='push'))
t(3, "In 2020, scientists at the University of Sussex tested it. When owners slow blinked at their cats, the cats slow blinked back.",
  BF('smile', 'doc', 'lab'),
  CARDS([['OWNER SLOW BLINKS', 'owners'], ['CAT BLINKS BACK', 'back']], 'HUMPHREY ET AL., 2020'))
t(3, "And cats were more likely to walk up to a total stranger who blinked at them.",
  R(human=Hm('you', 'sitBack', 'smile'), cat={'mode': 'floor', 'pose': 'sit', 'expr': 'happy'}, cam='pushClose'))
t(4, "So here's how. Relax your face. Look at your cat with soft eyes. Slowly close them for a second or two, then open them again.",
  BF('smile'),
  BP('blinkEyes'),
  CF('blink'))
t(5, "If your cat blinks back... congratulations. You're speaking cat.",
  R(human=Hm('you', 'sitBack', 'smile'), cat={'mode': 'lap', 'pose': 'curl', 'expr': 'blink'}, cam='push', fx='hearts'))
t(6, "Go try it right now, then tell me: did your cat blink back?",
  {'tpl': 'end', 'question': 'Did YOUR cat blink back?'})
