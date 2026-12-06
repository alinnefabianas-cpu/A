# Short viral "Your cat isn't staring at nothing"
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
t(0, "Your cat isn't staring at nothing. It's seeing something you can't.",
  {'tpl': 'catface', 'set': 'bedroom', 'expr': 'stare', 'fx': 'freeze'},
  R(set='bedroom', cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, cam='pushClose', fx='corner'),
  {'tpl': 'bigface', 'set': 'bedroom', 'expr': 'scared'})
t(1, "Cats can see ultraviolet light. Things that are invisible to you glow for them.",
  {'tpl': 'bp', 'diagram': 'uvSpectrum'},
  R(cat={'mode': 'floor', 'pose': 'sit', 'expr': 'wide'}, cam='push', fx='uv'))
t(1, "Hidden trails on the floor. Patterns on flowers. Even marks on your clothes.",
  R(cat={'mode': 'floor', 'pose': 'walk', 'expr': 'wide'}, cam='left', fx='uv'),
  {'tpl': 'catface', 'set': 'living', 'expr': 'wide'},
  R(human={'pose': 'stand', 'expr': 'surprised'}, cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, cam='pushClose', fx='uv'))
t(2, "And their ears? You hear up to twenty kilohertz. Cats hear up to sixty four.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['YOU', 0.31, '20 kHz'], ['YOUR CAT', 1.0, '64 kHz']], 'w': 'twenty'})
t(2, "That's a mouse squeaking inside your wall. A bug crawling on the ceiling.",
  R(cat={'mode': 'floor', 'pose': 'crouch', 'expr': 'stare'}, cam='pushClose', fx='wallMouse'),
  {'tpl': 'catface', 'set': 'living', 'expr': 'stare'},
  R(set='bedroom', cat={'mode': 'floor', 'pose': 'sit', 'expr': 'wide'}, cam='up', fx='ceilingBug'))
t(3, "Their eyes also lock onto tiny movements. One speck of dust can be a target.",
  {'tpl': 'catface', 'set': 'living', 'expr': 'wide', 'fx': 'dustTarget'},
  R(cat={'mode': 'floor', 'pose': 'jump', 'expr': 'wide'}, cam='push', fx='dustTarget'))
t(4, "So next time your cat stares at an empty corner... it's not empty for them.",
  R(set='bedroom', cat={'mode': 'floor', 'pose': 'sit', 'expr': 'stare'}, cam='pull', fx='corner'),
  {'tpl': 'bigface', 'set': 'bedroom', 'expr': 'shocked'},
  {'tpl': 'catface', 'set': 'bedroom', 'expr': 'stare', 'fx': 'freeze'})
t(5, "Follow, before your cat sees something you don't.",
  {'tpl': 'end', 'question': 'What does YOUR cat stare at?'})
