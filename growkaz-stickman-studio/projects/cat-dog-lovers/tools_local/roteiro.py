# Roteiro "The Psychology of Cat People vs Dog People" (~16 min)
S = []
def t(cap, texto, *specs): S.append({'cap': cap, 'text': texto, 'specs': list(specs) or [{'tpl': 'room'}]})
def Hm(who='catp', pose='sitBack', expr='neutral', **k): return dict({'who': who, 'pose': pose, 'expr': expr}, **k)
R = lambda **k: dict({'tpl': 'room', 'set': 'living'}, **k)
CATR = lambda pose='sitBack', expr='smile', cat=None, **k: R(human=Hm('catp', pose, expr), cat=cat or {'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, **k)
DOGR = lambda pose='stand', expr='happy', dog=None, **k: R(human=Hm('dogp', pose, expr), dog=dog or {'pose': 'wag', 'expr': 'happy'}, **k)
CF = lambda e='open', s='living', **k: dict({'tpl': 'catface', 'set': s, 'expr': e}, **k)
DF = lambda e='happy', s='living', **k: dict({'tpl': 'dogface', 'set': s, 'expr': e}, **k)
BF = lambda e='smile', who='catp', s='living', **k: dict({'tpl': 'bigface', 'set': s, 'expr': e, 'who': who}, **k)
BP = lambda d, **k: dict({'tpl': 'bp', 'diagram': d}, **k)
BARS = lambda rows, w=None: {'tpl': 'data', 'kind': 'bars', 'rows': rows, 'w': w}
CH = lambda n, s, st='living', **k: dict({'tpl': 'chapter', 'n': n, 'str': s, 'set': st, 'kicker': f'PART {n}'}, **k)
LAB = lambda **k: dict({'tpl': 'room', 'set': 'lab', 'doc': True}, **k)
CARDS = lambda items, title=None: BP('cards', items=items, title=title)
VS = lambda l, r, w, **k: BP('versus', l=l, r=r, w=w, **k)
DUO = lambda l='smile', r='happy', focus=None, **k: dict({'tpl': 'duo', 'l': l, 'r': r, 'focus': focus}, **k)
PARTY = lambda focus='dogp', **k: dict({'tpl': 'party', 'focus': focus}, **k)
PARK = lambda **k: dict({'tpl': 'park'}, **k)
TR = lambda rows, title=None: BP('traits', rows=rows, title=title)
PHONE = lambda posts, title=None: BP('phone', posts=posts, title=title)
W = lambda pose='walk', **k: dict({'tpl': 'wild', 'cat': {'pose': pose}}, **k)
NIGHT = lambda **k: R(set='bedroom', human=Hm('catp', 'lie', 'smile'), cat={'mode': 'bedNext', 'pose': 'curl', 'expr': 'sleepy'}, **k)

# ---- 0: COLD OPEN ----
t(0, "Two strangers meet at a party. Within five minutes, one of them asks the question that seems to say everything about a person: are you a cat person, or a dog person?",
  PARTY('none', cam='push'),
  DUO('smile', 'happy'))
t(0, "It sounds like small talk. But psychologists have actually studied this question, with thousands of people, personality tests, and even millions of social media posts.",
  LAB(cam='left'),
  CARDS([['PERSONALITY TESTS', 'personality'], ['THOUSANDS OF PEOPLE', 'thousands'], ['SOCIAL MEDIA POSTS', 'social']], 'THE RESEARCH'))
t(0, "And it's a question that matters to a lot of people. In the United States alone, around sixty five million households have a dog, and about forty six million have a cat.",
  BARS([['CAT HOUSEHOLDS', 0.46, '~46M'], ['DOG HOUSEHOLDS', 0.65, '~65M']], w='sixty'))
t(0, "And the results are surprising. The animal you prefer may say something about how social you are, how you handle stress, how you like to be loved, and even whether you're single.",
  CARDS([['HOW SOCIAL YOU ARE', 'social'], ['HOW YOU HANDLE STRESS', 'stress'], ['HOW YOU LIKE TO BE LOVED', 'loved'], ['WHETHER YOU\'RE SINGLE', 'single']], 'YOUR PET MAY REVEAL'),
  BF('surprised', 'dogp'))
t(0, "Today, we're looking at the psychology of cat people versus dog people. What science says, what it doesn't say, and why your pet might be more like you than you think.",
  {'tpl': 'title', 'lines': ['CAT PEOPLE', 'VS DOG PEOPLE'], 'sub': 'THE PSYCHOLOGY'})
t(0, "Before we start, a quick warning. These are averages across big groups of people. Nobody is a stereotype. So if you don't recognize yourself in every detail, that's completely normal.",
  BF('thinking', 'catp'),
  DUO('smile', 'smile', 'none'))
t(0, "But stay until the end, because one study suggests that the choice between a cat and a dog may be written partly in your genes.",
  BP('dna'))

# ---- 1: BIG FIVE ----
t(1, "Part one: the big personality test.",
  CH(1, 'THE BIG PERSONALITY TEST'))
t(1, "In 2010, psychologist Sam Gosling and his team at the University of Texas asked more than four thousand five hundred people a simple question. Are you a dog person, a cat person, both, or neither?",
  LAB(cam='push'),
  BARS([['DOG PEOPLE', 0.46, '46%'], ['NEITHER', 0.28, '28%'], ['BOTH', 0.15, '15%'], ['CAT PEOPLE', 0.12, '12%']], w='dog'))
t(1, "Dog people were almost four times more common than cat people. Then every participant took a personality test based on the Big Five, the model most psychologists use to describe personality.",
  CARDS([['OPENNESS', 'Big'], ['CONSCIENTIOUSNESS', 'Five'], ['EXTRAVERSION', 'model'], ['AGREEABLENESS', 'psychologists'], ['NEUROTICISM', 'personality.']], 'THE BIG FIVE'))
t(1, "Openness is about curiosity and new ideas. Conscientiousness is about being organized and reliable. Extraversion is about energy and social life. Agreeableness is about being warm and cooperative. And neuroticism is about how strongly you feel stress and worry.",
  CARDS([['CURIOUS', 'curiosity'], ['ORGANIZED', 'organized'], ['SOCIAL', 'energy'], ['WARM', 'warm'], ['WORRIED', 'worry']], 'WHAT THEY MEAN'),
  BF('thinking', 'dogp'))
t(1, "So what did they find? Dog people scored higher on extraversion, agreeableness, and conscientiousness. On average, they were more outgoing, more cooperative, and more organized.",
  TR([['EXTRAVERSION', 0.42, 0.68, 'extraversion'], ['AGREEABLENESS', 0.48, 0.66, 'agreeableness'], ['CONSCIENTIOUSNESS', 0.5, 0.64, 'conscientiousness']], 'GOSLING ET AL., 2010'),
  DOGR('stand', 'happy', cam='left'))
t(1, "Cat people scored higher on openness. They were more curious, more creative, and more drawn to art, ideas, and unusual experiences.",
  TR([['OPENNESS', 0.7, 0.52, 'openness']], 'GOSLING ET AL., 2010'),
  CATR('sitBack', 'smile', cam='push'))
t(1, "But cat people also scored higher on neuroticism. That doesn't mean they're unstable. It means they tend to feel emotions like stress, worry, and sadness a little more intensely.",
  TR([['NEUROTICISM', 0.62, 0.46, 'neuroticism']], 'GOSLING ET AL., 2010'),
  BF('worried', 'catp'))
t(1, "And here's the interesting part. The differences match the animals themselves surprisingly well.",
  DUO('smile', 'happy'))
t(1, "Dogs are social pack animals. They love company, routines, and doing things together. It makes sense that outgoing, cooperative people would enjoy a companion like that.",
  PARK(cam='push'),
  DF('happy'))
t(1, "Cats are more independent and sensitive. They notice small changes, and they don't follow orders. That might appeal to people who are curious, sensitive, and comfortable with a quieter kind of company.",
  CATR('sitBack', 'smile', cat={'mode': 'floor', 'pose': 'sit', 'expr': 'blink'}, cam='right'),
  CF('blink'))
t(1, "One important detail: these differences were real, but small. Many cat people are outgoing, and many dog people are anxious. Your pet is a hint about your personality, not a diagnosis.",
  VS('"A DIAGNOSIS"', '"A SMALL HINT"', 'hint', pet='both'))
t(1, "And people who said they loved both animals usually landed somewhere in the middle, a little bit of each personality.",
  TR([['EXTRAVERSION', 0.42, 0.68, 'both'], ['OPENNESS', 0.7, 0.52, 'middle']], 'AND THE "BOTH" PEOPLE?'))
t(1, "Psychologists have a simple idea that may explain all of this. It's called similarity attraction. We tend to like people who are similar to us, and we choose friends and partners who share our energy and our values. It seems we may choose our animals the same way.",
  BP('mirror', title='SIMILARITY ATTRACTION'),
  DUO('smile', 'happy', 'both'))

# ---- 2: INTROVERTS & NONCONFORMISTS ----
t(2, "Part two: introverts, rule breakers, and night owls.",
  CH(2, 'THE QUIET REBELS', 'bedroom'))
t(2, "In 2014, psychologist Denise Guastello at Carroll University in Wisconsin ran a similar study with about six hundred college students. And she found a very similar pattern.",
  LAB(cam='left'),
  CARDS([['~600 STUDENTS', 'six'], ['CARROLL UNIVERSITY', 'Carroll'], ['SAME PATTERN', 'pattern']], 'GUASTELLO, 2014'))
t(2, "Dog lovers were more lively, meaning more energetic and outgoing. Many said they liked dogs because dogs are great company, someone to go out and do things with.",
  PARK(cam='right'),
  DOGR('stand', 'joy', cam='push'))
t(2, "Cat lovers were more introverted, more open minded, and more sensitive. And they were more likely to be non conformists. They were less interested in following the rules, and more likely to do things their own way.",
  CATR('sitBack', 'smirk', cam='push'),
  VS('"FOLLOW THE RULES"', '"MY OWN WAY"', 'own', pet='cat'))
t(2, "Sound familiar? That's basically the personality of a cat.",
  CF('smug'))
t(2, "The study also found something that made headlines around the world. Cat lovers scored higher on a test of intelligence.",
  BF('awe', 'catp'),
  CARDS([['CAT LOVERS', 'Cat'], ['HIGHER TEST SCORES', 'higher']], 'THE HEADLINE'))
t(2, "Before cat people start celebrating, let's be careful. This was one group of college students, and the difference was modest. The researchers didn't claim that owning a cat makes you smarter, or that dog people are less intelligent.",
  VS('"CATS MAKE YOU SMART"', '"ONE SMALL STUDY"', 'careful', pet='cat'),
  BF('thinking', 'dogp'))
t(2, "One possible explanation is lifestyle. A cat is easier to care for if you spend long hours studying, reading, or working at home. A dog fits better if you love being outside and on the move.",
  R(set='office', human=Hm('catp', 'sit', 'smile'), cat={'mode': 'keyboard', 'pose': 'loaf', 'expr': 'sleepy'}, cam='push'),
  PARK(cam='left'))
t(2, "And there's another pattern people often report. Dog people tend to be early birds, out the door for a morning walk. Cat people are more often night owls, still awake long after midnight, with a cat curled up nearby.",
  DUO('sleepy', 'joy', 'r', rset='sunrise'),
  NIGHT(cam='push'),
  CF('sleepy', 'bedroom'))
t(2, "This one comes from surveys rather than careful lab studies, so take it lightly. But it fits the animals too. Dogs wake up ready for a walk. Cats are most active at dawn and at dusk, and very active at three in the morning.",
  BP('clock'),
  R(set='bedroom', cat={'mode': 'zoom', 'pose': 'jump', 'expr': 'wide'}, fx='zoom', cam='push'))
t(2, "Here's one more twist. In the same research, cat lovers described themselves as more sensitive to the world around them. They noticed small details, small changes, and small moods. Exactly the kind of thing a cat notices too.",
  CF('wide'),
  CATR('sitBack', 'thinking', cat={'mode': 'floor', 'pose': 'sit', 'expr': 'open'}, cam='left'))

# ---- 3: SOCIAL MEDIA ----
t(3, "Part three: what millions of posts reveal.",
  CH(3, 'WHAT YOUR POSTS REVEAL', 'office'))
t(3, "In 2016, researchers at Facebook looked at about one hundred and sixty thousand people in the United States who shared photos of their cats or their dogs. Then they compared their profiles and their posts.",
  PHONE([['MY CAT 🐱', 'cat', 'cats'], ['MY DOG 🐶', 'dog', 'dogs'], ['MY CAT AGAIN', 'cat', 'compared']], 'FACEBOOK, 2016'),
  R(set='office', human=Hm('dogp', 'sit', 'smile', hold=False), cam='push'))
t(3, "The first finding: cat people were more likely to be single. About thirty percent of cat people listed themselves as single, compared with about twenty four percent of dog people.",
  BARS([['DOG PEOPLE', 0.24, '24%'], ['CAT PEOPLE', 0.30, '30%']], w='single'),
  CATR('sitBack', 'smile', cam='left'))
t(3, "Dog people also had more friends online. On average, about twenty six more friends than cat people.",
  BARS([['CAT PEOPLE', 0.62, 'FRIENDS'], ['DOG PEOPLE', 0.78, '+26']], w='friends'),
  PARTY('dogp', cam='push'))
t(3, "But cat people's friendships had their own pattern. Their networks were more likely to include other cat people. Cat people found each other.",
  BP('network'),
  CF('happy'))
t(3, "The emotions people shared were different too. Cat people were more likely to post that they felt tired, amused, or annoyed.",
  PHONE([['FEELING TIRED', 'cat', 'tired'], ['FEELING AMUSED', 'cat', 'amused'], ['FEELING ANNOYED', 'cat', 'annoyed']], 'CAT PEOPLE POST'),
  BF('sleepy', 'catp'))
t(3, "Dog people were more likely to post that they felt excited, proud, or blessed. More big, outgoing emotions, a lot like a dog greeting you at the door.",
  PHONE([['FEELING EXCITED', 'dog', 'excited'], ['FEELING PROUD', 'dog', 'proud'], ['FEELING BLESSED', 'dog', 'blessed']], 'DOG PEOPLE POST'),
  DF('happy'),
  DOGR('cheer', 'joy', dog={'pose': 'jump', 'expr': 'happy'}, cam='push'))
t(3, "Even their favorite books were different. Cat people were more likely to love fantasy, science fiction, and horror, classics like Dracula and Alice in Wonderland. Dog people leaned toward love stories and, of course, books about dogs.",
  DUO('smile', 'happy', None, lprop='book', rprop='book'),
  CARDS([['FANTASY', 'fantasy'], ['SCIENCE FICTION', 'science'], ['LOVE STORIES', 'love'], ['BOOKS ABOUT DOGS', 'books']], 'FAVORITE BOOKS'))
t(3, "Of course, this wasn't a scientific personality test. It was a snapshot of how people present themselves online. But it lined up remarkably well with what psychologists had already found.",
  BF('thinking', 'dogp'),
  DUO('smile', 'happy', 'none'))

# ---- 4: DOMINANCE ----
t(4, "Part four: who's in charge?",
  CH(4, "WHO'S IN CHARGE?", 'wild'))
t(4, "In 2015, Beatrice Alba and Nick Haslam at the University of Melbourne asked a different question. Do dog people and cat people differ in how much they like being in control?",
  LAB(cam='push'),
  CARDS([['DO YOU LIKE BEING IN CONTROL?', 'control']], 'ALBA & HASLAM, 2015'))
t(4, "They found that dog people scored higher on traits linked to dominance and competitiveness. On average, they were more comfortable leading, competing, and being in charge.",
  TR([['DOMINANCE', 0.44, 0.64, 'dominance'], ['COMPETITIVENESS', 0.46, 0.66, 'competitiveness']], 'ALBA & HASLAM, 2015'),
  BF('determined', 'dogp'))
t(4, "Now think about the relationship with each animal. A dog looks to you for direction. You say sit, and it sits. You're the leader, and the dog is happy to follow.",
  PARK(train=True, cam='push'),
  DF('happy'))
t(4, "A cat is different. You don't really give a cat orders. You negotiate. The cat decides when it wants attention, where it sleeps, and whether that command was worth listening to.",
  R(human=Hm('catp', 'point', 'confused'), cat={'mode': 'floor', 'pose': 'loaf', 'expr': 'smug'}, cam='push'),
  CF('smug'),
  VS('"I GIVE ORDERS"', '"WE NEGOTIATE"', 'negotiate', pet='cat'))
t(4, "History helps explain this. For thousands of years, humans bred dogs to work with us, herding, guarding, and hunting on command. Cats mostly domesticated themselves. They moved into our villages to hunt mice, and nobody ever asked them to take orders.",
  W('walk'),
  PARK(train=True, cam='left'))
t(4, "So it makes sense that people who enjoy a clear chain of command might prefer dogs. And people who are happy to share control, or who don't need to be in charge at all, might feel right at home with a cat.",
  DUO('smile', 'determined'))
t(4, "Researchers also point to how each pet shows love. A dog's love is loud and constant. It runs to the door every single time you come home.",
  R(human=Hm('dogp', 'kneel', 'joy'), dog={'pose': 'jump', 'expr': 'happy'}, fx='hearts', cam='push'),
  DF('happy'))
t(4, "A cat's love is quieter, and it has to be earned. A slow blink. A head bump. Choosing to sit next to you, but not on you. For some people, that's exactly what makes it feel special.",
  CF('blink'),
  CATR('sitBack', 'happy', cat={'mode': 'floor', 'pose': 'rub', 'expr': 'happy'}, fx='hearts', cam='pushClose'))
t(4, "One way to put it is like this. Dog people often want to be loved. Cat people often want to be chosen.",
  VS('"LOVE ME"', '"CHOOSE ME"', 'chosen', pet='both'))

# ---- 5: WHY WE CHOOSE ----
t(5, "Part five: why do we choose one or the other?",
  CH(5, 'WHY WE CHOOSE'))
t(5, "So where does this preference come from? The most obvious answer is childhood. Many people simply grow up with one kind of animal, and that animal starts to feel like home.",
  R(human=Hm('kid', 'sit', 'happy'), cat={'mode': 'floor', 'pose': 'sit', 'expr': 'happy'}, cam='push'),
  R(human=Hm('kid', 'stand', 'joy'), dog={'pose': 'wag', 'expr': 'happy'}, cam='left'))
t(5, "Lifestyle matters too. A dog needs walks, training, and company for much of the day. A cat is easier for people with small apartments, long work hours, or busy schedules.",
  CARDS([['DAILY WALKS', 'walks'], ['TRAINING', 'training'], ['COMPANY ALL DAY', 'company'], ['SMALL APARTMENT', 'apartments'], ['LONG WORK HOURS', 'hours']], 'LIFESTYLE'),
  R(set='office', human=Hm('catp', 'sit', 'neutral'), cat={'mode': 'keyboard', 'pose': 'walk', 'expr': 'open'}, cam='push'))
t(5, "But here's the surprising part. In 2019, researchers in Sweden and the United Kingdom studied more than thirty five thousand pairs of twins.",
  LAB(cam='left'),
  BP('twins'))
t(5, "Identical twins share all of their genes. Non identical twins share about half. If identical twins are more similar in their choices, that suggests genes play a role.",
  BP('twins', stage=2))
t(5, "And that's exactly what they found. Identical twins were much more likely to match in whether they owned a dog. The researchers estimated that genetics explained about half of the differences in dog ownership.",
  BARS([['WOMEN', 0.57, '57%'], ['MEN', 0.51, '51%']], w='half'),
  BP('dna', title='~50% GENETIC'))
t(5, "That doesn't mean there's a dog gene. It probably means that genes shape things like energy, sociability, and sensitivity, and those traits nudge us toward one kind of companion.",
  VS('"A DOG GENE"', '"PERSONALITY GENES"', 'shape', pet='both'),
  BF('thinking', 'catp'))
t(5, "And of course, many people are both. In Gosling's study, about fifteen percent of people said they loved cats and dogs equally.",
  DUO('happy', 'happy', 'both'),
  R(human=Hm('both', 'sitBack', 'happy'), cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, dog={'pose': 'sit', 'expr': 'happy'}, fx='hearts', cam='push'))

# ---- 6: PETS BECOME LIKE US ----
t(6, "Part six: your pet is becoming more like you.",
  CH(6, 'YOUR PET IS BECOMING YOU', 'bedroom'))
t(6, "Here's where it gets a little strange. It's not just that we choose pets that match us. Over time, our pets may start to reflect us.",
  BP('mirror'))
t(6, "In 2019, researchers in Sweden measured stress hormones in the hair of dogs and their owners over several months. The stress levels of dogs and owners moved together. When the owner was more stressed, the dog was too.",
  LAB(cam='push'),
  BP('cortisol'))
t(6, "And the direction mattered. It looked like the owners were influencing the dogs, not the other way around. Dogs seem to pick up on our moods, day after day.",
  BF('worried', 'dogp'),
  DF('sad'))
t(6, "Cats are affected too. In 2019, a team at Nottingham Trent University surveyed more than three thousand cat owners about their own personality and their cat's health and behavior.",
  LAB(cam='left'),
  CARDS([['3,000+ CAT OWNERS', 'three'], ['OWNER PERSONALITY', 'personality'], ["CAT'S HEALTH & BEHAVIOR", 'health']], 'FINKA ET AL., 2019'))
t(6, "Owners who scored higher on neuroticism were more likely to have cats with behavior problems, more anxious or aggressive behavior, more stress related illness, and even weight problems.",
  CARDS([['ANXIOUS BEHAVIOR', 'anxious'], ['STRESS ILLNESS', 'stress'], ['WEIGHT PROBLEMS', 'weight']], 'NEUROTIC OWNERS'),
  CF('wide'))
t(6, "Owners who were more conscientious and agreeable tended to have calmer, happier cats. The researchers compared it to parenting. The way we behave shapes the animals that live with us.",
  CATR('sitBack', 'happy', fx='hearts', cam='push'),
  CF('blink'))
t(6, "Other research suggests that dogs can even develop personalities that resemble their owners. Calm owners often have calmer dogs. Energetic owners often have more energetic dogs.",
  DUO('smile', 'joy', 'r'),
  PARK(cam='right'))
t(6, "So if you've ever thought your pet is just like you, you might be right. And it means that taking care of your own stress is also a way of taking care of them.",
  BF('awe', 'catp'),
  DOGR('kneel', 'happy', dog={'pose': 'sit', 'expr': 'happy'}, fx='hearts', cam='pushClose'))
t(6, "Even Sigmund Freud noticed this. He often had his dog, a chow chow named Jofi, in the room during therapy sessions. He reportedly believed Jofi could sense how tense or calm a patient was.",
  R(set='office', doc=True, dog={'pose': 'lie', 'expr': 'sleepy'}, cam='push'),
  DF('sleepy', 'office'))
t(6, "And the good effects flow both ways. A large review in 2019 found that dog owners had about a twenty four percent lower risk of dying from any cause over the study periods, likely helped by all those walks.",
  BARS([['NON-OWNERS', 1.0, '100%'], ['DOG OWNERS', 0.76, '-24%']], w='lower'),
  PARK(cam='left'))
t(6, "Cats seem to help the heart too. A study from the University of Minnesota followed more than four thousand adults, and found that people who had owned a cat had roughly a one third lower risk of dying from a heart attack.",
  BARS([['NEVER OWNED A CAT', 1.0, 'RISK'], ['CAT OWNERS', 0.67, '~-33%']], w='third'),
  CATR('sitBack', 'happy', fx='hearts', cam='pushClose'))
t(6, "Scientists can't prove the pets caused these benefits. Healthier, calmer people may also be more likely to own pets. But the connection between our health and our animals is clearly real.",
  BF('thinking', 'dogp'))

# ---- 7: STEREOTYPES ----
t(7, "Part seven: the stereotypes.",
  CH(7, 'THE STEREOTYPES', 'wild'))
t(7, "Let's talk about the stereotypes, because everybody knows them. The crazy cat lady. The loud, sporty dog guy.",
  DUO('nervous', 'joy', None, lsolo=True),
  BF('confused', 'catp'))
t(7, "In 2020, researchers at Colorado State University showed women dating style photos of men. The same men were shown either with a cat or without one.",
  LAB(cam='push'),
  CARDS([['MAN ALONE', 'without'], ['MAN WITH A CAT', 'cat']], 'KOGAN & VOLSCHE, 2020'))
t(7, "Many women rated the men holding cats as less masculine, more neurotic, and less dateable. This was especially true for women who described themselves as dog people.",
  CARDS([['LESS MASCULINE', 'masculine'], ['MORE NEUROTIC', 'neurotic'], ['LESS DATEABLE', 'dateable']], 'MEN WITH CATS'),
  BF('confused', 'dogp'))
t(7, "But that study measured a stereotype, not reality. And the stereotype is mostly wrong. Cat owners are not lonely or strange. Most cat people have partners, families, and full social lives.",
  VS('"LONELY AND STRANGE"', '"JUST A CAT PERSON"', 'wrong', pet='cat'),
  PARTY('catp', cam='left'))
t(7, "The dog stereotype is only partly true as well. Yes, dog owners tend to be more active. One study in the United Kingdom found that dog owners were about four times more likely to get the recommended amount of exercise.",
  PARK(cam='push'),
  BARS([['NON-OWNERS', 0.22, '1x'], ['DOG OWNERS', 0.88, '~4x']], w='four'))
t(7, "And dogs are famous social magnets. When you walk a dog, strangers stop to chat with you much more often. In a way, a dog is a social life on a leash.",
  PARK(social=True, cam='push'),
  DF('happy'))
t(7, "But that doesn't make cat people antisocial. It just means their social life happens differently. Fewer big crowds, more deep friendships, and maybe a long online conversation with other cat people at two in the morning.",
  NIGHT(cam='left'),
  BP('network'))
t(7, "So who's happier? In 2018, the General Social Survey in the United States asked pet owners how happy they were. Dog owners were about twice as likely as cat owners to say they were very happy.",
  BARS([['CAT OWNERS', 0.18, '18%'], ['DOG OWNERS', 0.36, '36%']], w='twice'),
  DOGR('stand', 'joy', cam='push'))
t(7, "But before dog people start celebrating, there's a catch. That survey couldn't say why. Dog owners were also more likely to be married and own a home, and those things are linked to happiness too. A dog might be a sign of a happy life, not the cause of it.",
  VS('"DOGS MAKE YOU HAPPY"', '"HAPPY LIVES HAVE DOGS"', 'sign', pet='dog'),
  BF('thinking', 'catp'))

# ---- 8: CONCLUSION ----
t(8, "So, what does it all mean?",
  CH(8, 'SO, WHICH ARE YOU?', kicker='THE VERDICT'))
t(8, "If you're a dog person, you might be more outgoing, more cooperative, more organized, and more comfortable taking the lead. You love energy, loyalty, and a friend who's always happy to see you.",
  DOGR('cheer', 'joy', dog={'pose': 'jump', 'expr': 'happy'}, cam='push'),
  CARDS([['OUTGOING', 'outgoing'], ['COOPERATIVE', 'cooperative'], ['ORGANIZED', 'organized'], ['LOVES TO LEAD', 'lead']], 'DOG PEOPLE'))
t(8, "If you're a cat person, you might be more curious, more independent, more sensitive, and happy to do things your own way. You love a relationship built on trust, where affection has to be earned.",
  CATR('sitBack', 'happy', cam='push'),
  CARDS([['CURIOUS', 'curious'], ['INDEPENDENT', 'independent'], ['SENSITIVE', 'sensitive'], ['DOES IT THEIR WAY', 'way']], 'CAT PEOPLE'))
t(8, "And if you love both, you might just have the best of both worlds.",
  R(human=Hm('both', 'sitBack', 'happy'), cat={'mode': 'lap', 'pose': 'loaf', 'expr': 'happy'}, dog={'pose': 'sit', 'expr': 'happy'}, fx='hearts', cam='pushClose'))
t(8, "But remember, every one of these differences is small, and every person is unique. A single question at a party can't tell you who someone really is.",
  PARTY('none', cam='left'),
  BF('smile', 'dogp'))
t(8, "So let's try a quick test. It's a free Saturday morning. Do you grab your shoes and head outside to meet friends? Or do you make a coffee, open a book, and enjoy the quiet?",
  DUO('sleepy', 'joy', None, rset='sunrise'),
  CARDS([['HEAD OUTSIDE', 'outside'], ['STAY IN WITH A BOOK', 'book']], 'FREE SATURDAY'))
t(8, "Do you like a friend who's excited to see you every single time? Or a friend who doesn't need much, but chooses you anyway? Your answer might match your pet better than you expect.",
  VS('"ALWAYS EXCITED"', '"CHOOSES ME ANYWAY"', 'chooses', pet='both'),
  CF('blink'))
t(8, "What it can tell you is what kind of love makes you feel at home. The loud kind that runs to the door. Or the quiet kind that slowly blinks at you from across the room.",
  DF('happy'),
  CF('blink'),
  DUO('happy', 'happy', 'both'))
t(8, "And here's the best news of all. Your cat or your dog doesn't care about any of these labels. It doesn't care how outgoing you are, or how organized your house is. It only cares whether you show up, day after day.",
  DOGR('kneel', 'happy', dog={'pose': 'sit', 'expr': 'happy'}, fx='hearts', cam='push'),
  CATR('sitBack', 'happy', fx='hearts', cam='pushClose'))
t(8, "So the next time someone at a party asks if you're a cat person or a dog person, you'll know the real answer. It's not just about animals. It's a small window into how you like to live, and how you like to love.",
  PARTY('catp', cam='push'),
  BF('happy', 'catp'))
t(8, "So, are you a cat person, a dog person, or both? Tell me in the comments, and subscribe for more animal psychology.",
  {'tpl': 'end', 'question': 'Cat person, dog person, or both?'})
