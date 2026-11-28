"""AFTER ZERO — Episode 009 — WHAT IF YOU WERE LOST IN THE WILDERNESS?

First 3D episode: every shot is rendered in Blender (blender/ep9) with CC0 models from Poly Haven.
Same format: one beat = one shot. (speaker, text, visual, params)
speakers: N narrator · NOAH · WALT (bush pilot) · DANIEL (journal, 1979)
"""

TITLE = "WHAT IF YOU WERE LOST IN THE WILDERNESS?"
QUESTION = "Would <i>you</i> have<br />left the river?"

CHAPTERS = [
    "LOST", "THE LAKE", "THE RIDGE", "THE FOG", "THE FIRST NIGHT", "FIRE",
    "WATER", "THE BEAR", "THE OLD CABIN", "THE LOOKOUT", "THREE FIRES", "THE JOURNAL",
]
MOOD_MAP = [8, 2, 6, 7, 8, 5, 6, 9, 11, 5, 9, 11]

S = []


def scene(*beats):
    S.append(list(beats))


# ------------------------------------------------------------- 00 LOST (cold open)
scene(
    ("-", "", "forest", {"time": "night", "cam": "crane", "dur": 4.0, "fire": True}),
    ("N", "Somewhere in the north of Canada, there is a forest so big that you could drop an entire country inside it, and never find it again.", "aerial", {"time": "dusk"}),
    ("N", "No roads. No towns. No phone signal. Just trees. Millions and millions of trees, and every one of them looks exactly the same.", "forest", {"time": "fog", "cam": "dolly"}),
    ("N", "And somewhere in the middle of it, a man is sitting beside a small fire. He has no map. No food. And nobody in the world knows where he is.", "fire", {"state": "night", "noah": "sit"}),
    ("N", "This is the story of Noah. And of the nine days he spent lost in the wilderness.", "title", {"title": TITLE, "tail": 4.5}),
)

# ------------------------------------------------------------- 01 THE LAKE
scene(
    ("N", "After eleven days stranded in space, Noah wanted only one thing. Silence. No alarms. No machines. No screens. Just the sound of wind in the trees.", "noah", {"mood": "calm", "time": "day"}),
    ("N", "So he rented a tiny cabin on a lake in the far north of British Columbia. The nearest road was two hundred kilometers away. The only way in was by floatplane.", "aerial", {"time": "day", "plane": True}),
    ("N", "The pilot was a man named Walt Brennan. Sixty-eight years old. Forty years flying the bush. A red flannel jacket, a white beard, and a voice like gravel in a bucket.", "walt", {"mode": "cockpit"}),
    ("WALT", "Fourteen days, son. I'll be back on the fourteenth, at noon. If something goes wrong, you press the orange button on that little box. It sends your position to a satellite, and I come running.", "walt", {"mode": "cockpit", "seed": 2}),
    ("N", "The orange box was a satellite messenger. About the size of a phone. The only connection between Noah and the rest of the world.", "messenger", {"state": "ok"}),
    ("N", "The plane touched down on water as smooth as glass, and slid up beside a small wooden dock. The cabin stood at the edge of the forest. One room, one stove, one window looking out at the lake.", "lake", {"time": "day", "plane": "dock"}),
    ("WALT", "One more thing. See that ridge to the west? Don't go past it. The forest on the other side all looks the same. Men have walked in there, and never walked out.", "walt", {"mode": "dock", "seed": 3}),
    ("NOAH", "Walt, I've survived the Arctic, the ocean, the desert and outer space. I think I can handle a few trees.", "noah", {"mood": "smile", "time": "day", "seed": 2}),
    ("WALT", "That's exactly what they all say.", "walt", {"mode": "dock", "seed": 4}),
    ("N", "Then the plane roared, lifted off the water, and shrank into the sky. And for the first time in a very long time, Noah was completely alone.", "lake", {"time": "day", "plane": "takeoff"}),
)

# ------------------------------------------------------------- 02 THE RIDGE
scene(
    ("N", "The first four days were perfect. Noah woke up at sunrise. He drank coffee on the dock while mist drifted over the water. He fished. He read. He slept ten hours a night.", "lake", {"time": "dawn", "noah": "dock"}),
    ("N", "At night, he sat by the fire pit outside the cabin and watched the stars come out. More stars than he had ever seen from the ground. Even from space, he thought, it hadn't felt this peaceful.", "fire", {"state": "camp", "noah": "sit", "cabin": True}),
    ("N", "But Noah was a photographer. And every evening, the sun went down behind that ridge to the west, painting it gold. He kept looking at it. Wondering what was on the other side.", "ridge", {"time": "dusk", "from": "lake"}),
    ("N", "On the fifth morning, he packed a small bag. Water, a sandwich, his camera, a jacket. And the orange messenger, clipped to the strap. Just a day hike. Up to the ridge for the view, and back before dinner.", "cabin", {"view": "exterior", "time": "morning", "noah": "leave"}),
    ("N", "The forest swallowed him in minutes. Tall firs and pines, dark and quiet, their trunks covered in moss. The only sounds were his own footsteps, and somewhere far away, a woodpecker.", "forest", {"time": "day", "cam": "follow", "noah": "walk"}),
    ("N", "The climb took three hours. And when Noah finally stepped out onto the bare rock of the ridge, he forgot how tired he was.", "ridge", {"time": "day", "noah": "arrive"}),
    ("N", "On the other side, the forest went on forever. A green ocean of trees, rolling over hill after hill, all the way to a line of snowy mountains on the horizon. Not a single road. Not a single roof. Not one sign that a human being had ever been there.", "ridge", {"time": "day", "noah": "back", "cam": "vista"}),
    ("NOAH", "Walt, you old liar. It's the most beautiful thing I've ever seen.", "noah", {"mood": "smile", "time": "ridge", "seed": 3}),
    ("N", "He took photographs for an hour. He didn't notice the clouds building up in the west. He didn't notice the temperature dropping. Not until the first cold breath of fog rolled over the ridge, and swallowed the sun.", "ridge", {"time": "fog", "noah": "back", "cam": "vista"}),
)

# ------------------------------------------------------------- 03 THE FOG
scene(
    ("N", "In five minutes, the world disappeared. The fog was so thick that Noah could barely see his own hands. The view, the mountains, the lake behind him, all gone.", "forest", {"time": "fog", "cam": "pan", "noah": "stand"}),
    ("N", "He wasn't worried. Not yet. He knew the way down. Keep the slope on your left. Follow the ridge back to the trees. He'd done it a hundred times in his head.", "forest", {"time": "fog", "cam": "follow", "noah": "walk"}),
    ("N", "But in fog, a mountain plays tricks on you. The ridge split into two. Both slopes looked the same. Noah picked the one that felt right. It was the wrong one.", "map", {"phase": "wrong"}),
    ("N", "He walked downhill for an hour, through forest that looked exactly like the forest he had come through. Same firs. Same moss. Same fallen logs. By the time the fog lifted, the sun was low, and nothing looked familiar.", "forest", {"time": "dusk", "cam": "dolly", "noah": "look"}),
    ("NOAH", "Okay. Okay. No problem. That's what the button is for.", "noah", {"mood": "worried", "time": "dusk"}),
    ("N", "To reach a clearing where the satellite could see him, he had to cross a stream. The rocks were wet. His boot slipped. He fell hard, and caught himself on his hands in the icy water.", "stream", {"time": "dusk", "noah": "fall"}),
    ("N", "He was fine. A scraped knee, a cold hand. But when he stood up, the strap on his bag was empty. The orange messenger was gone.", "stream", {"time": "dusk", "noah": "search"}),
    ("N", "He searched until it was too dark to see. He found it, finally, jammed between two rocks, under half a meter of rushing water. The screen was black. He pressed the orange button. Nothing. He pressed it again. Nothing.", "messenger", {"state": "dead"}),
    ("N", "Noah sat down on the riverbank. The forest was turning blue, then black. And the truth arrived slowly, like the cold. Nobody knew where he was. Walt wasn't coming for nine more days. And when he came, he would look for Noah at the cabin. Not here.", "noah", {"mood": "scared", "time": "night"}),
)

# ------------------------------------------------------------- 04 THE FIRST NIGHT
scene(
    ("N", "Most people who die in the wilderness don't die from bears, or falls, or hunger. They die from cold. And from panic. People who are lost tend to keep walking, faster and faster, deeper and deeper into the forest, until they're exhausted.", "forest", {"time": "night", "cam": "pan"}),
    ("N", "Noah remembered a rule from a survival book. Four letters. Stop. Think. Observe. Plan. If you're lost, the first thing you do is nothing at all.", "card", {"lines": ["STOP", "THINK", "OBSERVE", "PLAN"]}),
    ("N", "So he stopped. He breathed. He took inventory. One bottle of water, half full. Half a sandwich. A rain jacket. A camera with a cracked screen. A small knife. And, at the bottom of the bag, a fire starter. A little rod of metal that throws sparks.", "inventory", {}),
    ("N", "It was too dark to make a proper fire. The wood was wet. So he did the next best thing. He found a huge fallen log, and dug himself a nest beside it, under the roots. He piled branches and dry needles on top of himself, as thick as he could.", "shelter", {"phase": "build", "time": "night"}),
    ("N", "It was the longest night of his life. The temperature dropped to two degrees. Noah shivered so hard his teeth hurt. And all around him, in the dark, the forest was full of sounds. Branches cracking. Something moving through the leaves.", "shelter", {"phase": "night", "time": "night"}),
    ("NOAH", "It's just the wind. It's just the wind. It's just the wind.", "noah", {"mood": "scared", "time": "night", "seed": 2}),
    ("N", "It wasn't the wind. But whatever it was, it didn't come closer. And at five in the morning, a grey light crept between the trees. Noah was alive. Stiff, cold, hungry. But alive.", "forest", {"time": "dawn", "cam": "crane"}),
)

# ------------------------------------------------------------- 05 FIRE
scene(
    ("N", "On the second day, Noah made a decision. He would not try to walk out. Not yet. He would stay close to the stream, build a real shelter, and make a fire. Fire meant warmth. Fire meant clean water. And fire meant smoke, that someone might see.", "stream", {"time": "day", "noah": "stand", "cam": "wide"}),
    ("N", "He built a lean-to against a big rock. A long branch as the frame. Smaller branches leaned against it, side by side. Then a thick layer of fir boughs on top, like the scales of a fish, so the rain would run off.", "shelter", {"phase": "leanto", "time": "day"}),
    ("N", "The fire was harder. Everything was damp. He struck the rod. Sparks flew, and died. He struck it again. And again. Fifty times. A hundred. His hands were bleeding.", "fire", {"state": "try", "noah": "kneel"}),
    ("N", "Then he remembered something Walt had said in the plane. Birch bark burns even when it's wet. It's full of oil. He found a white birch tree near the water, peeled off a strip of the papery bark, and shaved it into curls.", "forest", {"time": "day", "cam": "low", "birch": True}),
    ("N", "One spark. A tiny orange glow. He blew on it, gently, like you'd blow on a baby bird. The glow grew. A flame. Then two. Then the dry twigs caught with a crackle, and Noah laughed out loud, alone in the forest.", "fire", {"state": "small", "noah": "kneel"}),
    ("NOAH", "Yes! Yes! Come on, come on. Good. Good girl.", "noah", {"mood": "smile", "time": "fire"}),
    ("N", "That night, with the fire crackling in front of the shelter, Noah slept for six hours straight. And for the first time since the fog, he felt like he might actually make it.", "fire", {"state": "night", "noah": "sleep", "shelter": True}),
)

# ------------------------------------------------------------- 06 WATER
scene(
    ("N", "Water wasn't the problem. The stream was clean and cold. But even clean-looking water can carry parasites that will make you sick for weeks. And out here, being sick could kill you.", "stream", {"time": "day", "cam": "low"}),
    ("N", "So Noah boiled it. His water bottle was metal. He filled it, set it in the coals, and waited until it bubbled. Then he let it cool and drank. Again and again, all day long.", "fire", {"state": "boil", "noah": "sit"}),
    ("N", "Food was the real problem. On the third day, Noah ate the last bite of his sandwich. After that, there was only what the forest gave him.", "noah", {"mood": "tired", "time": "day"}),
    ("N", "Blueberries, in a sunny patch near the stream. A few at a time. Pine nuts, picked from the cones. Once, a handful of ants, which tasted like lemon. He tried to catch a fish with his hands, and failed for two hours.", "forest", {"time": "day", "cam": "dolly", "noah": "pick", "berries": True}),
    ("N", "He scratched a line into his walking stick every morning. Three lines. Four. Five. His belt needed a new hole. His legs felt heavy. His thoughts were getting slow.", "card", {"lines": ["DAY 5"], "tally": 5}),
    ("N", "And every day, he climbed onto a big rock above the stream and listened. For engines. For voices. For anything. But the only sound was the wind in the trees.", "stream", {"time": "dusk", "noah": "rock", "cam": "wide"}),
)

# ------------------------------------------------------------- 07 THE BEAR
scene(
    ("N", "On the fifth night, Noah woke up and didn't know why. The fire had burned down to red coals. The forest was silent. Too silent. Not a single cricket.", "fire", {"state": "embers", "noah": "sleep", "shelter": True}),
    ("N", "Then he smelled it. A heavy, wet, animal smell. And on the other side of the clearing, just at the edge of the firelight, something huge stepped out of the dark.", "bear", {"phase": "shadow"}),
    ("N", "A grizzly bear. Three hundred kilos of muscle and claws. Standing on its back legs, taller than a man, sniffing the air. Sniffing him.", "bear", {"phase": "stand"}),
    ("N", "Every part of Noah's body screamed at him to run. But he knew that was the worst thing he could do. You can't outrun a bear. If you run, you become prey.", "noah", {"mood": "scared", "time": "fire", "seed": 3}),
    ("N", "So he stood up slowly. He raised his arms over his head, to look as big as possible. And he spoke. Not a scream. A low, steady voice.", "bear", {"phase": "face", "noah": True}),
    ("NOAH", "Hey, bear. Hey. I see you. I'm not food. You hear me? I'm not food. Go on. Go home.", "bear", {"phase": "face", "noah": True, "seed": 2}),
    ("N", "He threw a branch on the coals. Sparks exploded into the air. The bear dropped to all fours, grunted, and stared at him for the longest ten seconds of his life.", "bear", {"phase": "sparks"}),
    ("N", "Then it turned, and walked back into the dark, as if Noah had never been there at all.", "bear", {"phase": "leave"}),
    ("N", "Noah didn't sleep again that night. He sat with his back to the rock, feeding the fire until dawn. And when the sun came up, he knew he couldn't stay. He was getting weaker every day. If he waited any longer, he wouldn't have the strength to walk out at all.", "fire", {"state": "dawn", "noah": "sit", "shelter": True}),
)

# ------------------------------------------------------------- 08 THE OLD CABIN
scene(
    ("N", "There's another rule of survival. If you're lost, follow water downhill. Streams join rivers. Rivers lead to lakes. And lakes, sometimes, lead to people.", "map", {"phase": "stream"}),
    ("N", "So on the sixth morning, Noah put out his fire, took his walking stick, and followed the stream. For hours. Over fallen trees, through thick bushes, along slippery banks.", "stream", {"time": "day", "noah": "walk", "cam": "follow"}),
    ("N", "In the afternoon, he saw something that didn't belong. A straight line. In nature, nothing is perfectly straight. Through the trees, half buried in moss and ferns, there was a roof.", "oldcabin", {"view": "reveal"}),
    ("N", "It was a cabin. Very old, built from logs, the roof sagging and green. The door hung on one hinge. It looked like nobody had been there in forty years.", "oldcabin", {"view": "exterior"}),
    ("NOAH", "Hello? Is anyone here? Hello?", "oldcabin", {"view": "exterior", "noah": "door", "seed": 2}),
    ("N", "Inside, everything was covered in dust. A table. A chair. A rusted stove. An oil lamp. A bed frame. On a shelf, a few tin cans, and a box of matches, wrapped in plastic. Real matches.", "oldcabin", {"view": "interior"}),
    ("N", "And on the table, under the dust, a notebook. Its leather cover had gone soft with age. On the first page, written in pencil, a name. Daniel Brennan. And a date. September, nineteen seventy-nine.", "journal", {"page": "cover"}),
    ("N", "Brennan. Noah stared at the name for a long time. It was Walt's name.", "noah", {"mood": "shock", "time": "cabin"}),
    ("N", "He lit the oil lamp with a real match, sat on the old bed, and began to read. The handwriting was neat at first. A young man, twenty-three years old, building a cabin in the wild. Fishing. Hunting. Happy.", "journal", {"page": "early"}),
    ("DANIEL", "September twelfth. Finished the roof today. Walt would laugh at my carpentry. He always said I'd never last a month out here. Little brother, I've lasted three.", "journal", {"page": "roof"}),
    ("N", "Then the entries changed. An injury. A broken leg, from a fall on the rocks. Winter coming early. Food running low. The handwriting got shakier, page after page.", "journal", {"page": "shaky"}),
    ("DANIEL", "If anyone finds this. Follow the creek north, to the old fire lookout on the hill. From there you can see the whole valley. I tried to reach it. I couldn't. My leg won't let me. Tell Walt I wasn't scared. Tell him it's beautiful here.", "journal", {"page": "last"}),
    ("N", "That was the last page. Noah closed the notebook very gently. Forty-six years ago, Walt's big brother had walked into this forest. And never walked out.", "oldcabin", {"view": "interior", "noah": "sit", "lamp": True}),
)

# ------------------------------------------------------------- 09 THE LOOKOUT
scene(
    ("N", "Noah slept in the old cabin that night, under a roof, beside a fire in the old stove. He ate two cans of beans that had expired before he was born. They were the best thing he had ever tasted.", "oldcabin", {"view": "interior", "noah": "eat", "lamp": True}),
    ("N", "In the morning, he put the notebook in his bag, and followed Daniel's directions. The creek north. Then a long, steep hill, through rocks and fallen trees.", "forest", {"time": "day", "cam": "follow", "noah": "climb"}),
    ("N", "His legs shook. Twice he had to stop and lie down. But at the top of the hill, rising above the trees, there it was. A wooden tower. Four tall legs, a ladder, and a small cabin on top, with windows on every side.", "lookout", {"phase": "approach"}),
    ("N", "Fire lookouts were built all over Canada, a century ago. Rangers lived in them all summer, watching for smoke. Most of them were abandoned long ago. This one was still standing. Just.", "lookout", {"phase": "low"}),
    ("N", "The ladder creaked under his weight. One of the rungs snapped. Noah held on, heart pounding, and kept climbing. Forty rungs. Fifty. And then he was at the top.", "lookout", {"phase": "climb"}),
    ("N", "From up there, he could see everything. The whole valley. The stream he'd followed. The ridge where he'd gotten lost. And far to the east, sparkling in the sun, a lake. A big one. Big enough for a plane to land on.", "lookout", {"phase": "view"}),
    ("NOAH", "There you are. There you are.", "noah", {"mood": "hope", "time": "lookout"}),
)

# ------------------------------------------------------------- 10 THREE FIRES
scene(
    ("N", "Noah knew one more rule. Three of anything means help. Three whistles. Three flashes of light. Three fires, in a triangle. It's a signal every pilot in the world understands.", "card", {"lines": ["THREE FIRES", "= HELP"], "triangle": True}),
    ("N", "So he spent the whole day building them. On the bare rock beside the tower, he gathered wood. Dead branches, dry grass, and on top, green fir boughs. Green wood makes white smoke. Thick white smoke, that can be seen for fifty kilometers.", "signal", {"phase": "build"}),
    ("N", "What Noah didn't know was that Walt Brennan hadn't waited for the fourteenth day. When the messenger stopped sending its daily signal, Walt knew. Something was wrong.", "walt", {"mode": "cockpit", "worried": True, "seed": 5}),
    ("N", "For four days, Walt flew over the forest. From sunrise to sunset. Back and forth, over the ridge, over the valleys, until his eyes burned. Search teams from the town said the forest was too big. Walt said nothing. He just kept flying.", "aerial", {"time": "day", "plane": True, "search": True}),
    ("WALT", "Not again. You hear me? Not this forest. Not again.", "walt", {"mode": "cockpit", "worried": True, "seed": 6}),
    ("N", "On the morning of the ninth day, Noah heard it. Very faint. A buzz, like a mosquito, somewhere far away. An engine.", "lookout", {"phase": "listen"}),
    ("N", "He lit the fires. One. Two. Three. The flames caught the dry wood, and then the green boughs, and three thick columns of white smoke rose straight up into the cold blue sky.", "signal", {"phase": "smoke"}),
    ("N", "The buzz faded. Noah's heart sank. Then it came back. Louder. Closer. And over the trees, he saw it. A small white plane, with red wings, banking hard toward the smoke.", "signal", {"phase": "plane"}),
    ("N", "The plane passed so low over the tower that Noah felt the wind. And the pilot rocked its wings. Left, right. Left, right. The oldest signal in the bush. I see you.", "aerial", {"time": "day", "plane": True, "flyby": True}),
    ("NOAH", "Walt! Walt! Over here! I'm here!", "lookout", {"phase": "wave"}),
)

# ------------------------------------------------------------- 11 THE JOURNAL
scene(
    ("N", "An hour later, the floatplane landed on the big lake. And when Noah stumbled out of the trees onto the shore, Walt was standing on the float, his cap in his hands.", "lake", {"time": "day", "plane": "rescue", "noah": "shore"}),
    ("WALT", "You stubborn idiot. I told you. I told you not to go past that ridge.", "walt", {"mode": "dock", "worried": True, "seed": 7}),
    ("N", "Then the old man grabbed him in a hug so tight that Noah couldn't breathe. And neither of them said anything for a very long time.", "lake", {"time": "day", "plane": "hug"}),
    ("N", "They sat on the float, with a thermos of coffee, and Noah told him everything. The fog. The bear. The cabin. And then, very carefully, he took the notebook out of his bag, and put it in Walt's hands.", "journal", {"page": "cover", "hands": True}),
    ("N", "Walt opened it. He saw the name. And his hands began to shake.", "walt", {"mode": "dock", "cry": True, "seed": 8}),
    ("WALT", "Danny. I was nineteen when he left. I searched for him for twenty years. Every summer. Every valley. That's why I started flying. To find him.", "walt", {"mode": "dock", "cry": True, "seed": 9}),
    ("N", "Walt read the last page. Tell Walt I wasn't scared. Tell him it's beautiful here. And the old pilot, who had flown into storms and blizzards for forty years, covered his face with his hands and cried.", "lake", {"time": "dusk", "plane": "float"}),
    ("N", "The next summer, Walt and Noah flew back to the valley together, with a team of rangers. They found Daniel's resting place, near the foot of the hill, within sight of the lookout. They built a small cairn of stones, and Walt placed his brother's notebook inside it, wrapped in oilcloth.", "lookout", {"phase": "cairn"}),
    ("WALT", "Forty-six years, Danny. You were almost there. You were almost there.", "walt", {"mode": "cairn", "seed": 10}),
    ("N", "Today, the old fire lookout has been repaired. There's a new ladder, a new roof, a box of supplies, and a radio. And a small sign on the door, carved in wood. Daniel's Lookout. If you're lost, you're safe here.", "lookout", {"phase": "repaired"}),
    ("N", "Noah still goes back to the north every year, to fly with Walt. And every time they pass over the valley, Walt rocks the wings. Left, right. Left, right.", "aerial", {"time": "dusk", "plane": True, "flyby": True}),
    ("N", "Because some people go into the forest to get lost. And some people, after forty-six years, finally get to be found.", "forest", {"time": "dusk", "cam": "crane", "lookout": True}),
    ("-", "", "endCard", {"dur": 5.0}),
    ("N", "If you were lost in a forest that never ends, with no map and no signal... would you have stayed by the river, or followed a dead man's directions up the hill? Tell us in the comments.", "endCard", {"question": True, "q": QUESTION}),
    ("N", "And remember... when everything ends, the story begins.", "endCard", {"question": True, "q": QUESTION, "tail": 4.0}),
)
