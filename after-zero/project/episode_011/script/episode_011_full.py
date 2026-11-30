"""AFTER ZERO — Episode 011 — WHAT IF YOU WERE STRANDED ON A VOLCANIC ISLAND?

3D episode: every shot is rendered in Blender (blender/ep11, built on blender/ep9 + ep10) with CC0 assets from Poly Haven.
Same format: one beat = one shot. (speaker, text, visual, params)
speakers: N narrator · NOAH · AMARA (volcanologist) · MATEO (boat captain)
"""

TITLE = "WHAT IF YOU WERE STRANDED ON A VOLCANIC ISLAND?"
QUESTION = "Would <i>you</i> have<br />swum for it?"

CHAPTERS = [
    "STRANDED", "THE ISLAND", "THE MOUNTAIN", "THE SHAKING", "ASH", "WATER",
    "THE GAS", "RIVER OF FIRE", "THE SIGNAL", "THE NIGHT SEA", "THE SWIM", "NEW LAND",
]
MOOD_MAP = [8, 2, 5, 9, 8, 6, 7, 9, 5, 9, 11, 11]

S = []


def scene(*beats):
    S.append(list(beats))


# ------------------------------------------------------------- 00 STRANDED (cold open)
scene(
    ("-", "", "island", {"time": "night", "plume": 1.0, "glow": 1.0, "cam": "far", "dur": 3.5}),
    ("N", "In the middle of the Pacific Ocean, a thousand kilometers from the nearest city, there is a mountain that is waking up. For three hundred years it has been asleep. Tonight, it is breathing fire.", "island", {"time": "night", "plume": 1.0, "glow": 1.0, "cam": "close"}),
    ("N", "Rivers of molten rock are crawling down its sides, glowing like the inside of a furnace. Ash is falling like grey snow. And the sea around the island is hissing, where the lava touches the water.", "lava", {"time": "night"}),
    ("N", "And on a black beach at the foot of the volcano, two people are standing at the edge of the water, looking out into the darkness, waiting for a boat that may never come.", "beach", {"time": "night", "ash": 0.8, "glow": 1.0, "noah": "stand", "amara": "stand"}),
    ("N", "This is the story of Noah. And of the days he spent stranded on a volcanic island.", "title", {"title": TITLE, "tail": 4.5}),
)

# ------------------------------------------------------------- 01 THE ISLAND
scene(
    ("N", "After eleven days trapped in a cave in Slovenia, Noah swore he would never go underground again. He wanted sky. Sun. Open water. So when a science magazine offered him a job on a tropical island, he thought it was the perfect cure.", "noah", {"mood": "smile", "time": "day"}),
    ("N", "The island was called Tavu. A tiny, uninhabited speck of land in the South Pacific, three kilometers across. No trees, no houses, no people. Just a black cone of rock, rising straight out of the sea.", "island", {"time": "day", "plume": 0.15, "cam": "far"}),
    ("N", "Tavu was a volcano. And lately, it had started to grumble. Small earthquakes. A thin plume of steam from the crater. Scientists wanted to know if it was going to erupt. And they had sent one person to find out.", "island", {"time": "day", "plume": 0.2, "cam": "close"}),
    ("N", "Her name was Doctor Amara Reyes. Thirty-seven years old. A volcanologist who had climbed into the craters of nineteen active volcanoes. Her job was to place sensors on the mountain, and listen to its heartbeat.", "amara", {"mood": "calm", "time": "day"}),
    ("AMARA", "People think volcanoes are monsters. They're not. They're just the planet, breathing. You only have to learn to read the breath.", "amara", {"mood": "smile", "time": "day", "seed": 2}),
    ("NOAH", "And what is it saying right now?", "noah", {"mood": "calm", "time": "day", "seed": 2}),
    ("AMARA", "Right now? It's saying, come closer. That's the part you never trust.", "amara", {"mood": "calm", "time": "day", "seed": 3}),
    ("N", "The boat that brought them was an old fishing boat, captained by a man named Mateo. He had sailed these waters for thirty years. He helped them carry their gear onto the beach, and promised to come back in four days.", "boat", {"time": "day", "mateo": True, "cam": "beach"}),
    ("MATEO", "Four days. If the mountain gets angry, you call me on the radio, and I come sooner. Okay? Don't be heroes.", "mateo", {"mood": "calm", "time": "day"}),
    ("N", "Then the boat turned, and grew smaller, and disappeared over the horizon. And for the first time, Noah understood how small the island really was. And how big the ocean around it.", "beach", {"time": "day", "boat": "leave", "noah": "stand", "amara": "stand"}),
)

# ------------------------------------------------------------- 02 THE MOUNTAIN
scene(
    ("N", "They set up camp on the beach. A single tent, a box of food, twenty liters of fresh water, a satellite radio, and six orange cases full of scientific instruments.", "beach", {"time": "day", "camp": True, "noah": "work", "amara": "work"}),
    ("N", "The sand under their feet was completely black. Not dirty. Black. Because it wasn't made from shells and coral like a normal beach. It was made from lava, smashed into tiny pieces by the waves.", "sand", {}),
    ("N", "The next morning, they started to climb. There was no path. Just loose black rock that slid under their boots, and sharp ridges of old lava, frozen into strange shapes, like twisted rope.", "slope", {"time": "day", "noah": "climb", "amara": "climb"}),
    ("N", "Higher up, the ground started to steam. Small cracks in the rock breathed out hot gas that smelled like rotten eggs. Yellow crystals of sulfur grew around the edges, bright as paint.", "vents", {"time": "day"}),
    ("AMARA", "Don't step on the yellow. The rock underneath can be paper thin. And under it, it's three hundred degrees.", "amara", {"mood": "worried", "time": "slope"}),
    ("N", "At the top, they stood on the rim of the crater, and looked down. Two hundred meters below, at the bottom of a huge stone bowl, there was a lake. Not of water. Of acid. Bright green, and steaming.", "crater", {"time": "day", "glow": 0.0}),
    ("N", "Amara placed her sensors around the rim. Little grey boxes with antennas, that would listen to every tremor inside the mountain, and send the data to a tablet down at the camp.", "slope", {"time": "day", "amara": "kneel", "noah": "stand", "sensor": True}),
    ("N", "That night, Noah sat outside the tent, looking at the stars. Millions of them, more than he had ever seen in his life. And somewhere deep under his feet, he could feel it. A faint vibration. Like the island had a heartbeat.", "beach", {"time": "night", "camp": True, "noah": "sit", "stars": True}),
    ("NOAH", "Amara. Did you feel that?", "noah", {"mood": "worried", "time": "night"}),
)

# ------------------------------------------------------------- 03 THE SHAKING
scene(
    ("N", "Amara was already awake, staring at the screen of her tablet. The thin green line of the seismograph, which had been almost flat all day, was jumping. Small earthquakes. Ten. Twenty. Fifty. One after another.", "seismo", {"state": "swarm"}),
    ("AMARA", "It's a swarm. The magma is moving. It's coming up.", "amara", {"mood": "worried", "time": "night"}),
    ("NOAH", "How long do we have?", "noah", {"mood": "scared", "time": "night", "seed": 2}),
    ("AMARA", "Maybe weeks. Maybe hours. I'm calling Mateo. We leave in the morning.", "amara", {"mood": "worried", "time": "night", "seed": 2}),
    ("N", "She never got the chance. At four in the morning, the whole island jumped. A violent earthquake threw them both to the ground. Rocks the size of cars broke loose from the slopes, and came crashing down toward the beach.", "beach", {"time": "night", "camp": True, "shake": True, "noah": "fall", "amara": "fall"}),
    ("N", "When the shaking stopped, the tent was flattened under a pile of stones. And so was the box with the satellite radio.", "inventory", {"broken": True}),
    ("N", "Then they heard it. A deep, enormous boom, that they felt in their chests more than in their ears. They looked up. And the top of the mountain was on fire.", "island", {"time": "night", "plume": 0.9, "glow": 0.8, "cam": "beach"}),
    ("N", "A fountain of glowing red rock shot hundreds of meters into the night sky, and fell back onto the slopes in burning showers. Tavu had woken up.", "crater", {"time": "night", "glow": 1.0, "fountain": True}),
)

# ------------------------------------------------------------- 04 ASH
scene(
    ("N", "By sunrise, the sun did not rise. A gigantic cloud of ash had spread across the sky, and the morning was the color of dirty milk. Then the ash began to fall.", "beach", {"time": "ash", "ash": 1.0, "noah": "stand", "amara": "stand"}),
    ("N", "It was not soft, like snow. Volcanic ash is tiny pieces of rock and glass, sharp as broken bottles. It got into their eyes, their teeth, their lungs. Amara tore her shirt into strips, soaked them in seawater, and tied them over their faces.", "amara", {"mood": "worried", "time": "ash"}),
    ("AMARA", "Breathe through the cloth. Always. The ash cuts your lungs from the inside. You won't feel it today. You'll feel it in a week.", "amara", {"mood": "worried", "time": "ash", "seed": 2}),
    ("N", "They dug through the rocks where the camp had been, and saved what they could. One tarp. A first aid kit. Half the food. A flare gun with two flares. And only six liters of fresh water. The rest had leaked into the sand.", "inventory", {}),
    ("N", "Out at sea, Mateo had seen the eruption from his village, two hundred kilometers away. He tried to sail toward the island. But the ash cloud was so thick that the sky turned black at noon, and the wind threw burning stones onto his deck. He had to turn back.", "boat", {"time": "ash", "mateo": True, "cam": "sea"}),
    ("N", "No ship could reach Tavu. No plane could fly through the ash. The world knew there were two people on the island. And the world could do nothing at all.", "island", {"time": "ash", "plume": 1.0, "cam": "far"}),
    ("NOAH", "So what do we do?", "noah", {"mood": "scared", "time": "ash"}),
    ("AMARA", "We do what the volcano does. We stay patient. And we stay alive.", "amara", {"mood": "calm", "time": "ash", "seed": 3}),
)

# ------------------------------------------------------------- 05 WATER
scene(
    ("N", "Six liters of water, for two people, under a hot tropical sun. Every scientist knows the numbers. In heat like that, a human body needs at least three liters a day just to survive. They had two days. Maybe three.", "card", {"lines": ["6 LITERS", "2 PEOPLE", "3 DAYS"]}),
    ("N", "There was water everywhere around them, of course. The whole Pacific Ocean. But seawater is three times saltier than your blood. Drink it, and your kidneys use more water to get rid of the salt than the water you drank. You die of thirst faster.", "beach", {"time": "ash", "ash": 0.5, "noah": "kneel", "waves": True}),
    ("N", "So Amara showed him a trick. They dug a hole in the black sand, put an empty cup in the middle, and covered the hole with the tarp, with a small stone in the center, right above the cup.", "still", {"stage": "build"}),
    ("N", "The black sand soaked up the heat of the sun. Moisture evaporated, hit the underside of the tarp, and ran down to the lowest point, above the cup. Drip. Drip. Fresh water. Pure enough to drink.", "still", {"stage": "drip"}),
    ("N", "It was a solar still. By evening, it had made half a cup. It wasn't enough. But it was something. And on that island, something was the difference between hope and no hope.", "noah", {"mood": "tired", "time": "ash"}),
    ("N", "That night, Amara opened her tablet. Two of her sensors had survived. And she watched the green line, hour after hour, reading the volcano like a doctor reading a heart monitor.", "seismo", {"state": "big"}),
    ("NOAH", "Why do you still care about the data? We might not get off this island.", "noah", {"mood": "tired", "time": "night", "seed": 3}),
    ("AMARA", "Because if I understand what it's going to do next, we live. If I don't, we die. This isn't data, Noah. This is the map out.", "amara", {"mood": "calm", "time": "glow"}),
)

# ------------------------------------------------------------- 06 THE GAS
scene(
    ("N", "On the third day, the wind changed. The ash cloud drifted away to the west, and for a few hours, they could see blue sky again. Noah wanted to celebrate. Amara didn't.", "beach", {"time": "day", "ash": 0.2, "noah": "stand", "amara": "stand"}),
    ("N", "Because now that the wind had stopped, something else was moving down the mountain. Something invisible. Volcanoes don't only breathe out fire and ash. They breathe out gas. Carbon dioxide. Heavier than air.", "slope", {"time": "day", "gas": True}),
    ("N", "It flows downhill like water, and pools in low places. Valleys. Hollows. Beaches. It has no smell and no color. You don't feel it coming. You just get sleepy. And then you don't wake up.", "card", {"lines": ["NO COLOR", "NO SMELL", "NO WARNING"]}),
    ("N", "Amara had a test that every volcanologist knows. She lit a candle, and put it down on the sand. The flame burned for a few seconds. Then it shrank. Turned blue. And went out, all by itself.", "candle", {"out": True}),
    ("AMARA", "Up. Now. Get up on the rocks. Don't run, just climb. Breathe slow.", "amara", {"mood": "scared", "time": "day"}),
    ("N", "They scrambled up onto a ridge of black rock, ten meters above the beach, dragging the tarp and the water behind them. Noah's head was pounding. His legs felt like they belonged to someone else.", "slope", {"time": "day", "noah": "climb", "amara": "climb", "low": True}),
    ("N", "Up on the ridge, the air was clean. Below them, the beach where they had been sleeping looked exactly the same as before. Peaceful. Sunny. Waves rolling in. A death trap you could not see.", "beach", {"time": "day", "high": True}),
    ("NOAH", "If you hadn't lit that candle...", "noah", {"mood": "shock", "time": "day"}),
    ("AMARA", "Then we would have had a very long sleep. Learn to read the breath, Noah. I told you.", "amara", {"mood": "tired", "time": "day", "seed": 4}),
)

# ------------------------------------------------------------- 07 RIVER OF FIRE
scene(
    ("N", "On the fifth night, the mountain split open. A crack tore down the side of the volcano, a kilometer long, and lava poured out of it like blood from a wound.", "island", {"time": "night", "plume": 1.0, "glow": 1.0, "cam": "close", "flow": True}),
    ("N", "It was the most beautiful and terrifying thing Noah had ever seen. A river of liquid rock, eleven hundred degrees hot, glowing orange and gold, sliding down the mountain toward the sea.", "lava", {"time": "night", "noah": "watch", "amara": "watch"}),
    ("N", "Lava doesn't move like water. It's thick, like honey. On a gentle slope, a person can walk faster than it flows. But it never stops. It doesn't go around things. It goes over them. Rocks. Trees. Houses. Anything.", "lava", {"time": "night", "cam": "close"}),
    ("AMARA", "It's coming toward the north beach. Our beach. We have maybe ten hours.", "amara", {"mood": "worried", "time": "glow"}),
    ("N", "There was only one other place on the whole island where they could wait. A small cove on the south side, three kilometers away, on the other side of the mountain. To get there, they would have to cross the old lava fields, in the dark.", "map", {"phase": "route"}),
    ("N", "They walked all night, by the red light of the eruption. The ground was still warm from old flows. In places, it cracked under their boots, and they could see orange light glowing underneath, like walking on the lid of an oven.", "slope", {"time": "glow", "noah": "walk", "amara": "walk", "cracks": True}),
    ("N", "Halfway across, Amara slipped on a ridge of sharp rock and fell. When Noah reached her, her hand was bleeding badly, cut to the bone by lava glass.", "amara", {"mood": "cry", "time": "glow"}),
    ("NOAH", "Give me your hand. Look at me. Not at the blood. At me. We're going to make it.", "noah", {"mood": "worried", "time": "glow"}),
    ("N", "He bandaged her hand with the first aid kit, and put her good arm over his shoulder, and they kept walking. Behind them, they heard the sound of the lava reaching the sea. A roar of steam, like the whole ocean was screaming.", "sea_lava", {"time": "night"}),
)

# ------------------------------------------------------------- 08 THE SIGNAL
scene(
    ("N", "At sunrise, they reached the south cove. A narrow strip of black sand between two cliffs, facing the open ocean. And from here, for the first time in days, they could see the horizon clearly.", "beach", {"time": "dawn", "cove": True, "noah": "stand", "amara": "sit"}),
    ("N", "Their water was gone. The solar still was gone, buried on the north beach. Amara had a fever from her hand. They had one tarp, a flare gun with two flares, and a tablet with nine percent battery.", "inventory", {"cove": True}),
    ("N", "Noah climbed the rocks above the cove, and laid out the orange tarp flat, weighed down with stones, in the shape of an arrow, pointing down at the beach. The brightest color on an island made of black.", "cove_top", {"noah": "work"}),
    ("N", "Then they waited. And watched the sky. Every hour, the wind pushed the ash cloud a little further west. Every hour, the sky got a little bluer. And then, in the middle of the afternoon, they heard it. An engine.", "beach", {"time": "day", "cove": True, "noah": "stand", "amara": "sit", "plane": True}),
    ("N", "A small plane, high above the island, flying a search pattern. Noah grabbed the flare gun, and fired. A red star shot up into the sky. And the plane kept flying. It didn't turn. It didn't see.", "sky", {"flare": True, "plane": True}),
    ("NOAH", "No. No, no, no. Come back. Come back!", "noah", {"mood": "cry", "time": "day"}),
    ("N", "One flare left. Amara took the tablet out of her bag. Nine percent battery. And she did something Noah didn't understand. She took off the screen protector, and turned the black glass toward the sun.", "amara", {"mood": "hope", "time": "day"}),
    ("AMARA", "A mirror can be seen from forty kilometers away. Better than any flare. Hold it steady. Aim through your fingers. Flash. Flash. Flash.", "amara", {"mood": "hope", "time": "day", "seed": 2}),
    ("N", "The plane came back the next morning. And this time, Noah was ready. He caught the sun in the glass, and sent it into the sky, over and over. Three flashes. Pause. Three flashes. The pilot dipped his wings. Twice. They had been seen.", "sky", {"mirror": True, "plane": True}),
)

# ------------------------------------------------------------- 09 THE NIGHT SEA
scene(
    ("N", "That evening, a voice crackled out of the tablet. The pilot had dropped a small radio on the beach, in a waterproof bag, with three bottles of water. And on the radio, there was a voice Noah recognized.", "beach", {"time": "dusk", "cove": True, "noah": "kneel", "amara": "sit", "bag": True}),
    ("MATEO", "Tavu, Tavu, this is Mateo. I am coming for you. Tonight. The navy says it's too dangerous. The navy can kiss my boat.", "mateo", {"mood": "smile", "time": "boat"}),
    ("N", "But Amara was watching the seismograph on the tablet. And she went very quiet. The green line was not jumping any more. It was shaking, constantly, a steady tremor that never stopped.", "seismo", {"state": "tremor"}),
    ("AMARA", "Harmonic tremor. The whole mountain is ringing like a bell. Something big is coming. Mateo, you have to hurry.", "amara", {"mood": "scared", "time": "dusk"}),
    ("N", "Mateo's boat appeared after midnight. A small white light on the black water, rocking on the waves, with the glow of the volcano reflected on its hull.", "boat", {"time": "night", "mateo": True, "cam": "cove", "spot": True}),
    ("N", "But the cove was full of rocks, hidden just under the surface, and the waves were too big. If Mateo came any closer, they would tear the bottom out of his boat.", "boat", {"time": "night", "mateo": True, "cam": "close", "spot": True}),
    ("MATEO", "I can't come in! The rocks! You have to swim to me! Two hundred meters! Can you swim?", "mateo", {"mood": "worried", "time": "boat"}),
    ("N", "Two hundred meters. At night. Through waves, in an ocean they couldn't see. Noah was a strong swimmer. But Amara had a bleeding hand, a fever, and she hadn't eaten in two days.", "amara", {"mood": "tired", "time": "night"}),
    ("AMARA", "Go. You go first. I'll follow you. I promise.", "amara", {"mood": "cry", "time": "night", "seed": 2}),
)

# ------------------------------------------------------------- 10 THE SWIM
scene(
    ("N", "Noah knew she was lying. He had heard the same words before, in a different place, from a different person, in the dark. He took the empty water bottles from the drop bag, closed them tight, and tied them to Amara's belt. Floats.", "noah", {"mood": "calm", "time": "night"}),
    ("NOAH", "We go together. Or we don't go. Lie on your back. Look at the stars. I'll do the swimming.", "noah", {"mood": "calm", "time": "night", "seed": 2}),
    ("N", "They walked into the black water. It was warm, almost hot, near the shore. Noah put his arm across Amara's chest, the way lifeguards do, and pushed off from the rocks, swimming on his side, kicking toward the little white light.", "sea", {"time": "night", "stage": "start"}),
    ("N", "The waves lifted them up, and dropped them down. Salt water burned in Noah's eyes. Every time they rose on a wave, he saw the boat. Every time they fell, it disappeared.", "sea", {"time": "night", "stage": "mid"}),
    ("N", "And then, behind them, the mountain exploded. A blast so loud it was like the sky had been torn in half. A column of fire shot up from the crater, higher than anything Noah had ever seen.", "island", {"time": "night", "plume": 1.0, "glow": 1.0, "cam": "sea", "blast": True}),
    ("N", "The explosion lit up the whole ocean, red and gold. And in that light, Mateo saw them. Two heads in the water, a hundred meters away. He turned his boat, and drove straight toward them, through the waves, ignoring the rocks.", "boat", {"time": "night", "mateo": True, "cam": "sea", "spot": True}),
    ("N", "A rope hit the water next to Noah's face. He grabbed it. And then there were hands, strong hands, pulling Amara up over the side. Then him. And they were lying on the deck, coughing, shaking, alive.", "deck", {"time": "night"}),
    ("MATEO", "I told you. Don't be heroes. Dios mío, look at you. Look at you two.", "mateo", {"mood": "cry", "time": "boat"}),
    ("N", "Mateo pushed the engine to full power, and the old boat ran north, away from the island, as burning stones splashed into the sea behind them. Noah sat in the back, and watched Tavu tear itself apart.", "island", {"time": "night", "plume": 1.0, "glow": 1.0, "cam": "boat"}),
)

# ------------------------------------------------------------- 11 NEW LAND
scene(
    ("N", "The eruption of Tavu lasted for forty-one more days. When it was over, and the scientists finally flew over the island, they couldn't believe what they saw.", "island", {"time": "day", "plume": 0.3, "cam": "far", "after": True}),
    ("N", "The south cove, where Noah and Amara had waited, was gone. Buried under twenty meters of new rock. And the island itself was bigger. The lava had pushed the coastline out into the sea. Tavu had grown by almost a square kilometer. Brand new land, that had not existed when they arrived.", "map", {"phase": "after"}),
    ("N", "Amara's hand healed, with a long white scar across the palm. She kept the tablet. The screen is cracked, and it doesn't turn on any more. But the data from her two surviving sensors became one of the most important records of a volcanic eruption ever made.", "amara", {"mood": "smile", "time": "day"}),
    ("N", "Scientists now use it to predict eruptions on other islands. Islands where people live. Thousands of them. Every one of them, a little bit safer, because a volcanologist refused to stop listening.", "seismo", {"state": "calm"}),
    ("N", "One year later, Amara went back to Tavu, with Mateo and his old boat. The new land was still warm under her feet. Black, and bare, and empty. But in a crack in the rock, near the shore, something tiny and green was growing.", "beach", {"time": "day", "noah": None, "amara": "kneel", "sprout": True}),
    ("N", "She planted a little wooden sign next to it. On it, she wrote a name for the new piece of the island. Not her name. Not the volcano's name. She called it Noah's Shore. The place where somebody chose not to swim alone.", "sign", {}),
    ("N", "Noah still has a small piece of black glass on his desk. Lava glass, from the night they crossed the lava fields. When he holds it up to the light, you can see the whole sky through it.", "noah", {"mood": "smile", "time": "dusk"}),
    ("N", "Because the Earth is still being made. Every day. And sometimes, the most dangerous place in the world is also the place where something new begins.", "island", {"time": "dusk", "plume": 0.1, "cam": "far", "after": True}),
    ("-", "", "endCard", {"dur": 5.0}),
    ("N", "If the boat couldn't reach you, and your friend couldn't swim... would you have swum into the dark ocean, or stayed on the burning island? Tell us in the comments.", "endCard", {"question": True, "q": QUESTION}),
    ("N", "And remember... when everything ends, the story begins.", "endCard", {"question": True, "q": QUESTION, "tail": 4.0}),
)
