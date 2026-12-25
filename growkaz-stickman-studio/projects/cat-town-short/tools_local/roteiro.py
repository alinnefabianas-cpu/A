# Short "In this town, whatever a cat sits on becomes theirs" (story format, 9:16)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
RED, GOLD = '#ff4d6d', '#f2c21a'
ST = lambda place, cats, **k: dict({'tpl': 'street', 'place': place, 'cats': cats}, **k)
C = lambda who, **k: dict({'who': who}, **k)
MAP = lambda **k: dict({'tpl': 'townmap'}, **k)
TF = lambda who, e='open', **k: dict({'tpl': 'townface', 'who': who, 'expr': e}, **k)
SMALL = {'window': 'c1', 'fish': 'c2', 'fountain': 'c3', 'box': 'c4', 'car': 'c5', 'milk': 'c3', 'bridge': 'c1', 'clock': 'c2'}
COVER = {'tpl': 'cover', 'kicker': 'IN THIS TOWN', 'lines': ['SIT ON IT', "AND IT'S", 'YOURS'], 'hl': 2, 'catExpr': 'smug'}

t(0, "In this town, whatever a cat sits on becomes theirs.",
  COVER)
t(1, "A sunny windowsill. A fish stand. The fountain in the square. Sit on it, and it's yours. Forever.",
  ST('window', [C('c1', enter=True, sit='windowsill')], own='c1'),
  ST('fish', [C('c2', enter=True, sit='fish', side=-1)], own='c2', cam='right'),
  ST('fountain', [C('c3', enter=True, sit='fountain')], own='c3'),
  MAP(owners=SMALL))
t(1, "Most cats owned something small. A cardboard box. A doormat. The warm roof of a car.",
  ST('box', [C('c4', sit='top', pose='loaf', expr='happy')], own='c4', claimed=True),
  ST('mat', [C('c3', sit='top', pose='curl')], own='c3', claimed=True, cam='left'),
  ST('car', [C('c5', sit='top', pose='loaf', expr='sleepy')], own='c5', claimed=True))
t(2, "Then Boss came to town. The biggest cat anyone had ever seen.",
  ST('none', [C('boss', walk=True), C('c1', x=0.8, scared=True), C('c4', x=0.2, scared=True, facing=1)], mood='dusk', shake=True),
  TF('boss', 'smug'))
t(2, "He sat on the fish stand, and every fish in town was his. He sat on the fountain, and nobody could drink without asking.",
  ST('fish', [C('boss', enter=True, sit='fish'), C('c2', x=0.85, flee='fish')], prev='c2', own='boss'),
  ST('fountain', [C('boss', sit='fountain'), C('c3', x=0.84, pose='sit', expr='sleepy', facing=-1)], own='boss', claimed=True, cam='left'))
t(2, "The milk bar. The bridge. The clock tower. One by one, the whole town turned red.",
  MAP(owners=dict(SMALL, fish='boss', fountain='boss'), token='boss',
      claims=[['milk', 'boss', 'milk'], ['bridge', 'boss', 'bridge'], ['clock', 'boss', 'clock'], ['*', 'boss', 'red']]))
t(3, "And Pip, the smallest kitten in town, owned nothing at all. Not even a box.",
  ST('none', [C('pip', walk=True, slow=True)], mood='night', redTown=True),
  TF('pip', 'open', small=True, mood='night'))
t(3, "But Pip noticed something nobody else had. The rule never said a thing. It said whatever.",
  TF('pip', 'smug', small=True, mood='night', alt=True),
  {'tpl': 'rule', 'hlWord': 'whatever'})
t(4, "That night, Boss fell asleep on top of the clock tower, right above everything he owned.",
  {'tpl': 'tower', 'mode': 'sleep'})
t(4, "Pip climbed. One step. Then another. Then, very gently, Pip sat on Boss.",
  {'tpl': 'tower', 'mode': 'climb'},
  {'tpl': 'perch', 'sitWord': 'sat'})
t(5, "Boss woke up golden. Pip owned Boss. And everything Boss owned now belonged to Pip.",
  TF('boss', 'wide', gold=True, mood='night'),
  MAP(owners={k: 'boss' for k in SMALL}, wave={'who': 'pip', 'from': 'clock', 'cue': 'everything'}, night=True))
t(6, "The next morning, Pip gave it all back. The fish. The fountain. Every sunny spot.",
  ST('fish', [C('c2', sit='fish', expr='happy'), C('pip', x=0.2, pose='sit', expr='happy', facing=1)], own='c2', claimed=True, mood='golden'),
  ST('fountain', [C('c3', sit='fountain', expr='happy')], own='c3', claimed=True, mood='golden', cam='right'),
  MAP(owners={k: 'boss' for k in SMALL}, restore=SMALL, morning=True))
t(6, "Pip kept only one thing. Boss. It turns out he makes a very warm bed.",
  ST('window', [C('boss', sit='windowsill', pose='loaf', expr='sleepy'), C('pip', sit='onBoss', pose='curl')], own='pip', claimed=True, mood='golden', hearts=True, cam='pushClose'))
t(7, "What would your cat sit on first? Tell me below!",
  {'tpl': 'end', 'question': 'What would YOUR cat claim?'})
