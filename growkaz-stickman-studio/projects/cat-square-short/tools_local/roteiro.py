# Short viral "Why your cat sits in a square of tape"
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs)})
R = lambda **k: dict({'tpl': 'room', 'set': 'living', 'tape': True}, **k)
t(0, "Put a square of tape on the floor, and your cat will sit in it. Every. Single. Time.",
  R(cat={'mode': 'tapeWalk', 'pose': 'walk'}, cam='push'),
  R(cat={'mode': 'tape', 'pose': 'sit', 'expr': 'smug'}, cam='pushClose'),
  {'tpl': 'catface', 'set': 'living', 'expr': 'smug', 'fx': 'freeze'})
t(0, "But why?",
  {'tpl': 'bigface', 'set': 'living', 'expr': 'confused'})
t(1, "In 2017, thousands of owners tried this online. Cat after cat walked straight into the square and sat down.",
  R(set='bedroom', cat={'mode': 'tapeWalk', 'pose': 'walk'}, cam='left', ov={'badge': '#CATSQUARE', 'w': '2017'}),
  R(set='office', cat={'mode': 'tape', 'pose': 'loaf', 'expr': 'happy'}, cam='push'),
  R(cat={'mode': 'tape', 'pose': 'sit', 'expr': 'blink'}, cam='right'))
t(2, "Scientists think a square feels like a box. And for a cat, a box means safety.",
  R(tape=False, cat={'mode': 'box'}, cam='pushClose', fx='hearts'),
  {'tpl': 'catface', 'set': 'living', 'expr': 'happy'})
t(2, "In a 2014 study, shelter cats that got a hiding box were much less stressed.",
  {'tpl': 'data', 'kind': 'bars', 'rows': [['NO BOX', 0.85, 'STRESSED'], ['WITH A BOX', 0.35, 'CALM']], 'w': '2014'})
t(3, "Then in 2021, researchers tried something wild. An invisible square, made only of corners.",
  {'tpl': 'bp', 'diagram': 'kanizsa'})
t(3, "There was no real square at all. Just an illusion. And the cats still sat inside it.",
  {'tpl': 'bp', 'diagram': 'kanizsa', 'catIn': True},
  {'tpl': 'catface', 'set': 'living', 'expr': 'stare', 'fx': 'freeze'})
t(4, "So your cat sees illusions just like you do. And any border feels like a cozy little box.",
  {'tpl': 'bigface', 'set': 'living', 'expr': 'awe'},
  R(cat={'mode': 'tape', 'pose': 'curl', 'expr': 'sleepy'}, cam='pushClose', fx='hearts'))
t(5, "Try it tonight, and tell me if your cat sat in the square!",
  {'tpl': 'end', 'question': 'Did YOUR cat sit in it?'})
