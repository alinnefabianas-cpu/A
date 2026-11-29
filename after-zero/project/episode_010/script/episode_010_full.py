"""AFTER ZERO — Episode 010 — WHAT IF YOU WERE TRAPPED IN A CAVE?

3D episode: every shot is rendered in Blender (blender/ep10, built on blender/ep9) with CC0 assets from Poly Haven.
Same format: one beat = one shot. (speaker, text, visual, params)
speakers: N narrator · NOAH · LENA (cave surveyor) · MARKO (rescue diver)
"""

TITLE = "WHAT IF YOU WERE TRAPPED IN A CAVE?"
QUESTION = "Would <i>you</i> have<br />come back?"

CHAPTERS = [
    "TRAPPED", "THE CAVE", "DOWN", "THE STORM", "DARKNESS", "TIME",
    "COLD", "THE SOUND", "THE BREATH", "THE SQUEEZE", "THE DIVER", "LIGHT",
]
MOOD_MAP = [8, 2, 5, 9, 8, 6, 7, 9, 5, 9, 11, 11]

S = []


def scene(*beats):
    S.append(list(beats))


# ------------------------------------------------------------- 00 TRAPPED (cold open)
scene(
    ("-", "", "cave", {"room": "chamber", "light": "dark", "dur": 3.5}),
    ("N", "Three hundred meters under a mountain, there is a darkness so complete that your eyes never get used to it. You can hold your hand in front of your face, and see nothing at all.", "cave", {"room": "passage", "light": "dark", "glow": 0.15}),
    ("N", "There is no sun down here. No wind. No day and no night. Just the sound of water, dripping, somewhere in the dark. It has been dripping like that for a million years.", "cave", {"room": "drip"}),
    ("N", "And on a ledge above a black lake, two people are sitting very close together, sharing the light of a single headlamp. The batteries are almost gone. And the only way out is underwater.", "cave", {"room": "ledge", "light": "lamp", "noah": "sit", "lena": "sit"}),
    ("N", "This is the story of Noah. And of the days he spent trapped in a cave.", "title", {"title": TITLE, "tail": 4.5}),
)

# ------------------------------------------------------------- 01 THE CAVE
scene(
    ("N", "After nine days lost in the Canadian wilderness, Noah had seen enough sky to last a lifetime. Endless forest. Endless horizon. So when the next job came, he said yes before he even read the details.", "noah", {"mood": "calm", "time": "day"}),
    ("N", "A team of cave explorers in the mountains of Slovenia had discovered a new section of an old cave. Kilometers of passages that no human being had ever seen. They needed a photographer.", "entrance", {"time": "day"}),
    ("N", "The cave was called Zmajeva Jama. The Dragon's Cave. The local legend said a dragon slept somewhere inside the mountain, and its breath was the cold air that blew out of the entrance on summer days.", "entrance", {"time": "day", "cam": "mouth"}),
    ("N", "The leader of the team was a cave surveyor named Lena Kovač. Thirty-four years old. She had spent more time underground than anyone Noah had ever met. Her job was to draw the map, one meter at a time.", "lena", {"mood": "calm", "time": "day"}),
    ("LENA", "Three rules. Never go anywhere alone. Always carry three sources of light. And if I say we leave, we leave. No photos, no arguments. We just go.", "lena", {"mood": "calm", "time": "day", "seed": 2}),
    ("NOAH", "Three lights? Isn't that a bit much?", "noah", {"mood": "smile", "time": "day", "seed": 2}),
    ("LENA", "Down there, light is life. One light is no light. Two lights is one light. Three lights, maybe, you come home.", "lena", {"mood": "calm", "time": "day", "seed": 3}),
    ("N", "The weather forecast for the weekend was almost perfect. Sun on Saturday. A small chance of rain on Sunday, far to the north. Nothing to worry about. The plan was simple. Two days underground, one night in the big chamber, and back out before Sunday lunch.", "card", {"lines": ["SAT  SUN", "SUN  10% RAIN"]}),
)

# ------------------------------------------------------------- 02 DOWN
scene(
    ("N", "The entrance was a black mouth in the side of the mountain, half hidden by beech trees. And Lena was right. Cold air was pouring out of it, like the breath of something enormous.", "entrance", {"time": "day", "cam": "mouth", "noah": "enter", "lena": True}),
    ("N", "The first hour was easy. A wide tunnel, sloping gently down. Then the tunnel narrowed, and they had to crawl on hands and knees over wet stones. The daylight behind them shrank to a dot. Then it was gone.", "cave", {"room": "crawl", "light": "lamp", "noah": "crawl", "lena": "crawl"}),
    ("N", "After two hours, they reached a spot Lena called the Throat. A low passage where the ceiling dropped down almost to the floor, with a shallow stream running through it. They had to lie flat in the water and slide through, one at a time.", "cave", {"room": "throat", "light": "lamp", "noah": "crawl"}),
    ("LENA", "Remember this place. This is the only way back. If it ever fills with water, we are on the wrong side.", "lena", {"mood": "calm", "time": "cave"}),
    ("N", "Noah laughed. He thought she was joking. She wasn't.", "noah", {"mood": "smile", "time": "cave"}),
    ("N", "Past the Throat, the cave opened up. And Noah stopped breathing. They were standing at the edge of a chamber so huge that their headlamps couldn't reach the ceiling. Stalactites hung from the dark like stone chandeliers, some of them longer than a bus.", "cave", {"room": "cathedral", "light": "lamp", "noah": "stand", "lena": "stand"}),
    ("N", "Lena called it the Cathedral. Below them, an underground river flowed into a black lake, so clear and still that the stalactites were reflected in it perfectly. It looked like the cave went on forever, up and down.", "cave", {"room": "lake", "light": "lamp"}),
    ("N", "For the rest of the day, Noah photographed everything. Crystals as thin as hair. Stone curtains, folded like fabric. Tiny white shrimp in the lake, with no eyes at all, because in a world without light, eyes are useless.", "cave", {"room": "crystals", "light": "flash"}),
    ("N", "That night, they ate soup from a little stove, on a dry ledge above the lake. Lena turned off her lamp to show him the darkness. Total, perfect, black. Noah held his hand in front of his eyes. Nothing.", "cave", {"room": "ledge", "light": "stove", "noah": "sit", "lena": "sit"}),
    ("NOAH", "It's like being dead. Or not born yet.", "noah", {"mood": "calm", "time": "cave", "seed": 3}),
)

# ------------------------------------------------------------- 03 THE STORM
scene(
    ("N", "What neither of them knew was that the small chance of rain far to the north had turned into something else. A storm system had stalled over the mountains. And in the middle of the night, it broke.", "storm", {"phase": "clouds"}),
    ("N", "In six hours, more rain fell on the mountain than normally falls in a month. It soaked into the forest, into the soil, and into the limestone underneath. Because a mountain like this is full of holes, like a sponge. And all of that water was looking for a way down.", "storm", {"phase": "rain"}),
    ("N", "Noah woke up because the cave had changed its voice. The gentle trickle of the river had become a roar. And the air felt different. Heavier. Wetter.", "cave", {"room": "ledge", "light": "lamp", "noah": "wake", "lena": "sit"}),
    ("LENA", "Get up. Get your things. We leave. Now.", "lena", {"mood": "worried", "time": "cave"}),
    ("N", "They ran back across the Cathedral, slipping on the wet rock. The river beside them was brown now, and it was rising fast. Water poured from cracks in the walls, from holes in the ceiling. The whole mountain was weeping.", "cave", {"room": "cathedral", "light": "lamp", "flood": 0.5, "noah": "run", "lena": "run"}),
    ("N", "When they reached the Throat, it was already too late. The low passage where they had crawled through a shallow stream was now completely underwater. Brown water, churning, right up to the ceiling.", "cave", {"room": "throat", "light": "lamp", "flood": 1.0}),
    ("NOAH", "We can swim it. It's only, what, fifteen meters?", "noah", {"mood": "scared", "time": "cave"}),
    ("LENA", "Fifteen meters, in the dark, against that current, without a mask? No. That is how people die. We go up. We find high ground. And we wait.", "lena", {"mood": "worried", "time": "cave", "seed": 2}),
    ("N", "They climbed back to the highest ledge in the Cathedral, ten meters above the lake. And they watched the black water rise. One meter. Two. Three. It stopped, finally, just below their feet.", "cave", {"room": "ledge", "light": "lamp", "flood": 0.8, "noah": "sit", "lena": "sit"}),
)

# ------------------------------------------------------------- 04 DARKNESS
scene(
    ("N", "The first thing Lena did was turn off her lamp. Then she told Noah to turn off his. And they sat there in the dark, listening to the water.", "cave", {"room": "ledge", "light": "dark", "glow": 0.08}),
    ("LENA", "From now on, we use one light at a time. Only when we need it. The dark can't hurt us. Running out of light can.", "lena", {"mood": "worried", "time": "cave", "seed": 3}),
    ("N", "They emptied their bags onto the rock, and counted everything. Two headlamps. Spare batteries for maybe thirty hours. A candle and a lighter. Four energy bars. A bag of nuts. Half a packet of soup. One emergency blanket, the shiny kind, thin as paper. Lena's notebook and pencil.", "inventory", {}),
    ("N", "Lena's team on the surface knew where they were. They would raise the alarm when the two of them didn't come out on Sunday. But nobody could reach them until the water went down. And in a storm like this, Lena said, that could take days. Maybe weeks.", "entrance", {"time": "storm", "cam": "mouth", "flood": True}),
    ("N", "Outside, Lena was right. By Sunday evening, there were police cars, an ambulance and a cave rescue team parked in the mud below the entrance. But water was gushing out of the cave mouth like a fire hose. Nobody could get in.", "camp", {"time": "night", "rain": True}),
    ("N", "Down below, in the dark, Noah discovered something about himself. When he couldn't see, his mind filled the darkness with pictures. Faces. Shapes. Bright colors that weren't there. It's a known effect. Scientists call it the prisoner's cinema.", "cave", {"room": "ledge", "light": "dark", "glow": 0.06, "visions": True}),
    ("NOAH", "Lena? Are you still there?", "noah", {"mood": "scared", "time": "dark"}),
    ("LENA", "I'm right here. I'm not going anywhere. Neither of us is.", "lena", {"mood": "calm", "time": "dark"}),
)

# ------------------------------------------------------------- 05 TIME
scene(
    ("N", "Without the sun, time began to fall apart. Noah's watch had died in the river. Lena's phone had died the first night. They slept when they were tired. They ate when they were hungry. And soon, neither of them knew if it was morning, or the middle of the night.", "watch", {"state": "dead"}),
    ("N", "In 1962, a young French scientist named Michel Siffre spent two months alone in a cave, with no clock. When his team finally called him out, he was sure it was a month earlier than it really was. Deep underground, the human mind loses whole days, and never notices.", "card", {"lines": ["1962", "63 DAYS UNDERGROUND", "HE COUNTED 35"]}),
    ("N", "So Lena made a calendar. Every time they woke up, she drew a line in her notebook. One line. Two lines. Three lines.", "notebook", {"page": "tally", "n": 3}),
    ("LENA", "Three sleeps. So maybe three days. Maybe less. It doesn't matter. What matters is that we keep counting.", "lena", {"mood": "tired", "time": "cave"}),
    ("N", "They split one energy bar into four pieces. One piece every sleep. Noah had never thought about how big a quarter of an energy bar was. It was very small.", "cave", {"room": "ledge", "light": "candle", "noah": "eat", "lena": "sit"}),
    ("N", "To fill the silence, they talked. About everything. Lena told him about the first cave she ever entered, at seven years old, holding her father's hand. Noah told her about the Arctic, the ocean, the desert. And the forest in Canada, and the old pilot who rocked his wings.", "cave", {"room": "ledge", "light": "candle", "noah": "sit", "lena": "sit", "talk": True}),
    ("LENA", "You know what your problem is? You keep going to places that want to kill you.", "lena", {"mood": "smile", "time": "candle"}),
    ("NOAH", "And you go into a dragon's mouth for fun.", "noah", {"mood": "smile", "time": "candle"}),
    ("N", "For the first time in days, they laughed. And the sound echoed through the Cathedral, bouncing from wall to wall, until it seemed like the whole mountain was laughing with them.", "cave", {"room": "cathedral", "light": "candle", "small": True}),
)

# ------------------------------------------------------------- 06 COLD
scene(
    ("N", "Caves don't freeze. But they never warm up, either. Deep inside this mountain, the temperature stays at nine degrees, all year round, for thousands of years. And everything Noah and Lena wore was soaking wet.", "card", {"lines": ["9°C", "100% HUMIDITY", "NO SUN. EVER."]}),
    ("N", "Wet clothes steal heat from your body twenty-five times faster than dry air. Slowly, quietly, the cave was draining the warmth out of them. Their fingers went numb. Their lips turned blue. Noah couldn't stop shivering.", "noah", {"mood": "tired", "time": "cave"}),
    ("N", "They wrung out their socks and their jackets, again and again. They sat back to back, then pressed together, wrapped in the shiny emergency blanket, which crackled every time one of them moved.", "cave", {"room": "ledge", "light": "candle", "noah": "huddle", "lena": "huddle"}),
    ("N", "Water, at least, they had. The lake was right below them. Rain that had soaked through hundreds of meters of stone, filtered by the rock. Cold and clean, and tasting of the mountain.", "cave", {"room": "lake", "light": "lamp", "noah": "drink"}),
    ("N", "On the fourth sleep, Lena checked the lake. She had scratched a mark on the rock at the waterline, with the point of her pencil. The water was dropping. Slowly. A few centimeters. But dropping.", "cave", {"room": "mark", "light": "lamp"}),
    ("LENA", "It's going down. Do you see? It's going down. They'll come. They'll come through the Throat as soon as they can.", "lena", {"mood": "hope", "time": "cave"}),
    ("N", "Then, on the fifth sleep, the first headlamp died. Lena changed the batteries. And she did the math out loud, very quietly. Ten hours of light left. Maybe twelve.", "cave", {"room": "ledge", "light": "dim", "lena": "sit"}),
)

# ------------------------------------------------------------- 07 THE SOUND
scene(
    ("N", "It was Noah who heard it first. In the silence after the candle went out. A faint sound, far away. Tap. Tap. Tap.", "cave", {"room": "passage", "light": "dark", "glow": 0.12}),
    ("NOAH", "Lena. Lena, listen. Do you hear that? Someone's knocking. They're here!", "noah", {"mood": "hope", "time": "dark"}),
    ("N", "They shouted until their voices broke. They banged rocks against the wall. Three knocks. Three knocks. Three knocks. And they waited for an answer.", "cave", {"room": "ledge", "light": "lamp", "noah": "bang", "lena": "sit"}),
    ("N", "Tap. Tap. Tap. Always the same rhythm. Never faster. Never closer. After an hour, Lena turned on the light, and followed the sound to the far wall of the Cathedral.", "cave", {"room": "drip", "light": "lamp"}),
    ("N", "It was a drop of water. Falling from a stalactite onto a flat stone. Tap. Tap. Tap. It had been falling there long before they came. It would be falling there long after.", "cave", {"room": "drip", "light": "lamp", "close": True}),
    ("N", "Noah sat down on the wet rock, and for the first time since the storm, he cried. And then, trying to climb back up to the ledge in the half dark, Lena slipped.", "noah", {"mood": "cry", "time": "cave"}),
    ("N", "She fell two meters onto the rocks below. Noah heard the sound her ankle made. A sharp, wet crack. And then a scream that filled the Cathedral.", "cave", {"room": "ledge", "light": "lamp", "lena": "hurt", "noah": "kneel"}),
    ("LENA", "It's broken. It's broken. I can't stand on it. Noah, I can't walk.", "lena", {"mood": "cry", "time": "cave"}),
    ("N", "Noah splinted her ankle with two pieces of a plastic tube, and strips torn from his shirt, the way she told him to. Then he carried her back up to the ledge on his back, one step at a time. It took an hour.", "cave", {"room": "ledge", "light": "dim", "noah": "carry"}),
)

# ------------------------------------------------------------- 08 THE BREATH
scene(
    ("N", "That night, if it was night, Lena couldn't sleep from the pain. To help her, Noah lit the last stub of the candle. And that's when he saw it.", "cave", {"room": "ledge", "light": "candle", "noah": "sit", "lena": "lie"}),
    ("N", "The flame wasn't standing straight. It was leaning. Very slightly. Away from the lake, and toward the back wall of the Cathedral. Something was pushing it.", "candle", {"lean": True}),
    ("NOAH", "Lena. The flame. It's moving. Is that wind? How can there be wind down here?", "noah", {"mood": "shock", "time": "candle"}),
    ("N", "Lena stared at it for a long time. And then she smiled, for the first time since her fall.", "lena", {"mood": "hope", "time": "candle"}),
    ("LENA", "The dragon's breath. Caves breathe, Noah. When the air outside is warmer or colder than the air inside, it moves. If air is coming in, there's another hole. Another way to the surface.", "lena", {"mood": "hope", "time": "candle", "seed": 2}),
    ("N", "In her notebook, Lena opened the map she had been drawing for three years. At the back of the Cathedral, there was a crack she had never explored. Too narrow, she had always thought. A dead end.", "map", {"phase": "crack"}),
    ("N", "But it was the only place the air could be coming from. And someone had to go and look. Someone who could still walk.", "cave", {"room": "crack", "light": "lamp", "noah": "stand"}),
    ("LENA", "You can't go alone. That's rule number one. Never alone.", "lena", {"mood": "worried", "time": "cave", "seed": 4}),
    ("NOAH", "Rule number three. If you say we leave, we leave. Well, you can't leave. So I'm going to find you a way out.", "noah", {"mood": "calm", "time": "cave", "seed": 4}),
)

# ------------------------------------------------------------- 09 THE SQUEEZE
scene(
    ("N", "He took one headlamp, the lighter, and a ball of string from Lena's kit, tied to a rock at the entrance of the crack. So he could always find his way back. Lena kept the other lamp, and the last of the batteries.", "cave", {"room": "crack", "light": "lamp", "noah": "enter"}),
    ("N", "The crack was so narrow that Noah had to turn sideways. Then it got narrower. He took off his helmet and pushed it ahead of him. He breathed out, all the way, to make his chest smaller, and slid forward a few centimeters at a time.", "cave", {"room": "squeeze", "light": "lamp", "noah": "squeeze"}),
    ("N", "Halfway through, he got stuck. Rock pressing on his back. Rock pressing on his chest. He couldn't move forward. He couldn't move back. And for one long, horrible minute, Noah thought this was where he would die. Wedged in the stone, three hundred meters underground.", "noah", {"mood": "scared", "time": "squeeze"}),
    ("N", "He forced himself to stop. To breathe slowly. In. Out. He felt the cold air brushing against his face, coming from ahead. The dragon's breath. He let all the air out of his lungs, and pushed with his toes. And the mountain let him go.", "cave", {"room": "squeeze", "light": "lamp", "noah": "squeeze", "push": True}),
    ("N", "On the other side, the passage climbed steeply upward, over boulders and loose stones, for what felt like hours. The string ran out. He tied on his bootlaces. And then, finally, he turned off his headlamp, to save the battery. And he saw it.", "cave", {"room": "shaft", "light": "dark", "beam": 0.4}),
    ("N", "Light. Real light. Grey and faint, falling from a hole high above him, at the top of a vertical shaft. Thirty meters straight up. Too steep to climb. But a raindrop fell from it, and landed on his face. And it smelled of grass.", "cave", {"room": "shaft", "light": "beam", "noah": "look_up"}),
    ("NOAH", "Help! Help! Is anybody up there? We're down here! Help!", "noah", {"mood": "hope", "time": "shaft"}),
    ("N", "Nobody answered. The hole was just a crack in a forest somewhere, on a mountain nobody was searching. Noah shouted until he had no voice left. Then he made a choice.", "cave", {"room": "shaft", "light": "beam", "noah": "sit"}),
    ("N", "He tied his green jacket to a long stick, and wedged it as high up in the shaft as he could reach. A flag, for anyone who might look down. And then he turned around, and crawled back through the squeeze. Because Lena was alone in the dark. And he had promised.", "cave", {"room": "squeeze", "light": "lamp", "noah": "squeeze", "back": True}),
)

# ------------------------------------------------------------- 10 THE DIVER
scene(
    ("N", "When Noah came back to the ledge, Lena was lying very still. The lamp beside her was off. For one terrible second, he thought he was too late.", "cave", {"room": "ledge", "light": "dim", "lena": "lie", "noah": "kneel"}),
    ("LENA", "You came back. You idiot. You found a way out, and you came back.", "lena", {"mood": "cry", "time": "cave"}),
    ("NOAH", "Never alone. Rule number one.", "noah", {"mood": "cry", "time": "cave"}),
    ("N", "They shared the last quarter of the last energy bar. They turned off the last light. And they lay in the dark, holding hands, listening to the water.", "cave", {"room": "ledge", "light": "dark", "glow": 0.05}),
    ("N", "Then the lake began to glow. A faint green light, deep under the black water, growing brighter and brighter, moving toward them. Noah thought it was another vision. The prisoner's cinema. Then a head broke the surface. A mask. A helmet. Three lights.", "cave", {"room": "lake", "light": "diver"}),
    ("MARKO", "Lena! Lena Kovač! Bog! You're alive! You're both alive!", "marko", {"mood": "shock", "time": "cave"}),
    ("N", "His name was Marko. A cave diver from the rescue team. With two other divers, he had been trying to swim through the Throat for days, fighting the current, laying a guide line one meter at a time. Nobody up there believed they would find anyone alive.", "marko", {"mood": "calm", "time": "cave", "seed": 2}),
    ("N", "Marko opened a waterproof bag. Chocolate. Warm tea in a thermos. Dry clothes. Fresh batteries. Noah had never seen anything so beautiful in his life.", "inventory", {"rescue": True}),
    ("LENA", "How long? How long have we been down here? I counted six sleeps.", "lena", {"mood": "tired", "time": "cave"}),
    ("MARKO", "Lena. It's been eleven days.", "marko", {"mood": "worried", "time": "cave", "seed": 3}),
    ("N", "Eleven days. Lena's notebook said six. Somewhere in the darkness, the mountain had stolen five whole days from them, and they had never noticed. Just like it had stolen a month from Michel Siffre, sixty years before.", "notebook", {"page": "tally", "n": 6, "eleven": True}),
)

# ------------------------------------------------------------- 11 LIGHT
scene(
    ("N", "Lena couldn't swim through the Throat with a broken ankle. But she didn't have to. Two days later, the rescue team on the surface followed Noah's directions, and his string, and his bootlaces, and found the shaft from above. And at the bottom of a crack in the forest, tangled in the roots, they found a green jacket.", "shaft_top", {"time": "day", "team": True}),
    ("N", "They widened the hole, and lowered a stretcher on a rope. Lena went up first. Thirty meters, swinging gently, toward a circle of light.", "cave", {"room": "shaft", "light": "beam", "stretcher": True}),
    ("N", "Then it was Noah's turn. He came up out of the earth into a grey, rainy morning, in the middle of a beech forest. And the light was so bright, after thirteen days in the dark, that the rescuers had to cover his eyes with dark glasses.", "shaft_top", {"time": "day", "noah": "out"}),
    ("N", "He didn't care. He sat down in the wet grass, and felt the rain on his face, and listened to the birds. And he laughed, and laughed, and couldn't stop.", "noah", {"mood": "smile", "time": "forest"}),
    ("N", "At the bottom of the mountain, half the village was waiting in the rain. Lena's father, who had not left the entrance for eleven days, held his daughter's hand all the way to the ambulance, and didn't say a word.", "camp", {"time": "day", "crowd": True}),
    ("N", "Lena's ankle healed. And one year later, she went back into Zmajeva Jama, with a new team, to finish her map. The new passage that Noah had found turned out to be the longest in the whole cave system. Four kilometers of tunnels, nobody had ever seen.", "map", {"phase": "full"}),
    ("N", "On the map, Lena gave it a name. Not after a dragon. Not after herself. She called it The Way Back. Because that's what it was. The way back to the light. And the way back for a friend who could have left alone.", "map", {"phase": "named"}),
    ("N", "Noah still has the photograph he took that first night, on the ledge above the lake, before the storm. Lena, laughing, with her lamp turned off. It's completely black. Nothing on it at all. It's his favorite picture.", "cave", {"room": "lake", "light": "lamp", "end": True}),
    ("N", "Because sometimes you have to lose all the light in the world, to understand what it's worth.", "entrance", {"time": "dawn", "cam": "wide"}),
    ("-", "", "endCard", {"dur": 5.0}),
    ("N", "If you found a way out of the darkness, and your friend couldn't follow... would you have climbed toward the light, or crawled back into the dark? Tell us in the comments.", "endCard", {"question": True, "q": QUESTION}),
    ("N", "And remember... when everything ends, the story begins.", "endCard", {"question": True, "q": QUESTION, "tail": 4.0}),
)
