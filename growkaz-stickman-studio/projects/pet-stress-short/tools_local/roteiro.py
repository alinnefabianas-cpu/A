# Short "Your dog can feel your stress"
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
def Hm(who='catp', pose='sitBack', expr='neutral', **k): return dict({'who': who, 'pose': pose, 'expr': expr}, **k)
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CATR = lambda pose='sitBack', expr='smile', cat=None, **k: R(human=Hm('catp', pose, expr), cat=cat or {'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, **k)
DOGR = lambda pose='stand', expr='happy', dog=None, **k: R(human=Hm('dogp', pose, expr), dog=dog or {'pose': 'wag', 'expr': 'happy'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
DF = lambda e='happy', s='living', **k: dict({'tpl': 'dogface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', who='catp', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e, 'who': who}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
LAB = lambda **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
t(0, "Your dog can feel your stress. Not just today. For months.",
  DF('sad', fx='freeze'),
  BF('sad', 'dogp'))
t(1, "In 2019, scientists in Sweden measured a stress hormone in the hair of dogs and their owners.",
  LAB(cam='push'),
  BP('cortisol'))
t(1, "The levels moved together. When the owner was stressed, the dog was stressed too. And it was the owners affecting the dogs, not the other way around.",
  BP('cortisol'),
  DOGR('stand', 'worried', dog={'pose': 'lie', 'expr': 'sad'}, cam='pushClose'),
  DF('sad'))
t(2, "Cats feel it too. A study of more than three thousand cat owners found that anxious, neurotic owners were more likely to have cats with behavior problems, stress illness, and even weight problems.",
  R(human=Hm('catp', 'sitBack', 'sad'), cat={'mode': 'floor', 'pose': 'sit', 'expr': 'wide'}, cam='push'),
  CARDS([['ANXIOUS BEHAVIOR', 'behavior'], ['STRESS ILLNESS', 'illness'], ['WEIGHT PROBLEMS', 'weight']], 'NEUROTIC OWNERS'),
  CF('wide'))
t(3, "Calm, kind owners? Calmer, happier cats.",
  CATR('sitBack', 'happy', fx='hearts', cam='push'),
  CF('blink'))
t(4, "So taking care of your own stress is also a way of taking care of them.",
  BF('awe', 'catp'),
  DOGR('kneel', 'happy', dog={'pose': 'sit', 'expr': 'happy'}, fx='hearts', cam='pushClose'))
t(5, "Is your pet just like you? Tell me below!",
  {'tpl': 'end', 'question': 'Is your pet just like YOU?'})
