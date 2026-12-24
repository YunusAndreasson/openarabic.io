# The library: one story in four photographs

2026-12-24. Replaces every photograph on the home page. The bar the owner set: as if the frames came from Blade Runner 2049 or Christopher Nolan's Batman films, and "ask yourself if Christopher Nolan would approve".

## What had failed

- **The purple night** ("too AI stereotypical"): one saturated hue over everything, rain, neon, a man posed from behind.
- **The film night with a man in it** ("typical AI slop"): better light, but he was only there to be small in fog.
- **The film night with nobody in it** ("doesn't make sense at all"): empty streets that said nothing about reading.

The fault was the same each time: the pictures were about looking like a film. None was about a reader. So this set starts from the sentence the home page is built on, Ibn al-Jawzī's: "When I saw a book I had not seen before, it was as if I had stumbled upon a treasure."

## The story

Some decades from now the classics stand in one public library as large as a dam. An ordinary man goes there.

| Original | Section | What happens |
|---|---|---|
| `wall` | First screen | He takes a book down at the foot of a wall of books, where the sun lands |
| `well` | Practise the words | He sits alone with it at a long table, galleries of books above him |
| `circle` | Listen | Nine men on a carpet; an old man reads aloud |
| `door` | The close | He walks out into the morning with the book under his arm, Kuala Lumpur in haze |

The page went from periwinkle on violet to white on black the same night, on the owner's thought that the purple fought the pictures. Now the photographs bring the only colour.

## How it was made

`codex exec -m gpt-6.3-astra -s workspace-write --skip-git-repo-check -C <dir> [-i reference.png] - < prompt.txt`, one process per scene, in parallel.

1. **Ten scenes, three frames each:** the wall, a nave of books, arriving outside, the well, reading desks, a study, the circle, one man listening, the door, a shop window. `docs/imagery/natural/bench-wide.png` went along as the measure of a believable photograph, never of a place. Four were kept because together they tell the story; outside, the desks and the window were good but said nothing new.
2. **Three edits and one new frame.** The man had to be the same man, so the picks went back as references. Every man in the circle got a beard of his own. The door was shot again, so that he leaves with the book.
3. **Resolution.** The tool returns 1672×941, and the owner's screen is 3840 across. Each pick was cut into four pieces of 900×506 that overlap by 128 and 71, enlarged, and made again by the tool as "the same piece in a proper high-resolution scan". The pieces were aligned to the original by optical flow (they had moved about one pixel), given its large-scale light back so no seam shows, and joined at 3106×1748. Three beards in the circle had gone red in this step and were toned back to dark brown.
4. **Retouch.** A `page-director` agent that knew nothing of the earlier rounds went through the four at full size. What it was right about was put right, by editing one 1672×940 cut of the joined picture and laying it back with soft edges: the reader at the table was twice too large for his chairs and had three books; a beam lay on the wall its own window is cut into; a foot on the carpet looked shod, and there were five pairs of shoes for nine men; the man, his bag, his book and his beard changed from picture to picture; his shadow at the shelves ran along them instead of towards them; the steel door glowed like a lamp. The bolt holes behind the closing words were filled by hand.
5. **Print.** `node scripts/photographs.mjs` prints the shade down to the page's black, takes a little colour out and lets the highlights spill, then cuts and encodes.

What made the difference, in order: a person with a reason to be there; a well-lit negative printed down afterwards instead of a dark picture asked for; one hard sun with an opening you can point at; and a real photograph as the measure of truth.

## The block that opened every first-round prompt

> You are the director of photography on a serious large-format feature film. Use your built-in image generation tool to make still frames and save them as PNG files in the current directory, exactly as the tool returns them: no upscaling, no retouching, no code on the pictures, no other files.
>
> THE FILM. "When I saw a book I had not seen before, it was as if I had stumbled upon a treasure." (Ibn al-Jawzi, twelfth century.) Some decades from now, all the classics are kept in one immense public library, a building of cast concrete, worn stone, steel and old wood, large as a dam. One ordinary man goes there to read. The scale is monumental, the man is ordinary, and the place is used every day.
>
> IT MUST BE A PHOTOGRAPH. The attached picture is NOT a location or colour reference. It is there for one thing: that is how real light, cloth, skin, wear and lens behave. Every frame must be as believable as that one, only the place is enormous.
> - Shot on 65 mm colour negative film, natural light that really enters the building, tripod, real lens. EXPOSE IT PROPERLY: a full, rich negative with open mid-tones and real highlights, detail in the lit areas, true deep shade beside them. Strong contrast between lit and unlit areas, made by the building and the light, not by a vignette. I will grade it darker myself, so do not hand me a dim, foggy, low-contrast picture.
> - The light is low sun through dusty air outside, entering through openings you can point at. Its colour is pale straw to amber where it lands; the shade is neutral grey-brown. The far end of a big room is a little paler because of the air. No drawn beams or "god rays", no floating sparkles, no glow without a source.
> - Materials are specific and used: board-marked or plain cast concrete with joints and a few repairs, stone floors dulled along the path people walk, steel rails polished by hands, books of different heights and ages, some leaning, some lying, some gaps, trolleys, a coat on a chair. Never a repeating texture, never etched or embossed detail, never uniform rows of identical spines.
> - One clear formal idea per frame, seen from a camera position a person could reach. Not symmetrical unless the scene says so. Verticals stay vertical.
> - People are ordinary and unposed, caught in the middle of what they are doing, natural weight on the feet, correct proportions against the furniture, creased clothes. The man: about thirty, Malaysian, dark untidy hair, a full short dark beard, a plain dark navy wool coat, dark trousers, worn leather shoes, a small canvas bag. No hero pose, no gazing into the light.
>
> REFUSE ON SIGHT AND RESHOOT: anything that looks like concept art, a game, a 3D render or an illustration; fantasy libraries with spiral ladders, candles or globes; blue-against-orange; neon; wet mirrored floors; fog as decoration; a man seen from behind in the dead centre walking into light; ANY lettering, numerals, calligraphy, signs, logos, screens or phones; domes, arches with ornament, lanterns, robes, turbans; women; smiling.
>
> HOW TO PROMPT THE TOOL: 80 to 130 plain words, the way a camera assistant logs a shot: place, hour, camera position and height, focal length, what is in the frame and where, where the light comes in, what it lands on, the exposure. No praise words, never "cinematic", "epic", "moody", "stunning", "detailed", "8k". Do not name films, directors or photographers.
>
> HOW TO WORK: shoot the number of frames asked for, each from a genuinely different camera position or moment, not variations of one. Open each at full size and ask: would a picture editor believe this was photographed? Is the man a real person doing a real thing? Could it be built? If not, reshoot, at most twice per frame. At the end print one honest line per file on its weakness and say which one you would put in the film.
>
> FORMAT: every frame is wide 16:9 (landscape). The main subject sits in the upper two thirds of the picture, because words will lie over the lowest third, which should fall into plain, unlit floor or wall.

## The scenes that were kept

**wall**

> wall-1.png, wall-2.png, wall-3.png. THE WALL. From across a hall, camera square on: one immense wall of books, forty shelves high, fills the picture from edge to edge and out of the frame at the top. A single broad patch of low sun from a high opening behind the camera lies across part of it, at a slant, left of centre; the rest of the wall is in deep shade where books are only just seen. At the foot of the wall, inside the light and left of centre, the man stands side-on with an open book he has just taken down, small against it (about one sixth of the picture height). A steel gallery rail or a plain rolling ladder may give scale.

**well** (an edit of a first-round frame)

> The attached picture is a frame we like. EDIT it, keeping the place, camera, framing and light exactly as they are, with these changes only. The man at the table is the man of the second attached frame: dark untidy hair, a full short dark beard, navy wool coat; he sits naturally with his forearms on the table and reads. The near railing and the floor in the lowest third fall into deep shade. The shelves on the galleries are a little less uniform: some gaps, some books lying, a trolley on one gallery. Files: well-1.png, well-2.png.

**circle** (an edit of a first-round frame)

> The attached picture is a frame we like. EDIT it, keeping the place, camera, framing, light, carpet, shoes and poses exactly as they are, with these changes only. Every man in the circle has a full, natural, well-kept beard of his own: black, brown, greying or white, short or a hand long, clearly visible on every face or jaw that can be seen, also from the side and behind the cheek; nobody is clean-shaven and nobody has only a moustache. They stay different, ordinary men of different ages and origins in everyday clothes; two of them wear a plain knitted cap. Hands and feet are anatomically right. If the window shows a tree, make it plain hazy sky. Files: circleA-1.png, circleA-2.png, circleA-3.png, three separate attempts at the same edit.

**door**

> LEAVING, EARLY MORNING. A new photograph in the place of the first attached frame, with the man of the second and third attached frames. We are inside the dark entrance hall of the library: a vast plain concrete wall fills the left two thirds, in deep shade, with the first book stacks barely visible at the far left. Right of centre one colossal plain steel door, as high as the picture and more, stands open into the hall and leaves a tall, narrow opening full of pale, hazy early morning light. Outside: a worn stone terrace with a low wall, and far beyond it in the haze the flat grey shapes of a modern city with the Petronas Twin Towers of Kuala Lumpur, faint, small and correct in outline, standing free inside the opening. The man has just stepped over the threshold and is walking away from us and a little to the left, out into the morning, seen from behind at three quarters, his bearded cheek just visible, a closed dark red book held under his arm, the bag on his strap. He is about one quarter of the picture height. The low sun throws his long shadow and a long strip of light back over the stone floor towards the camera, to the left of the centre. The lowest third of the picture is that floor, dark except for the strip. The opening is between 62 and 80 per cent of the picture's width. Files: door-1.png, door-2.png, door-3.png, door-4.png: four frames with clearly different camera height or distance.

## The finer scan, as asked for the wall

> Use your built-in image generation tool in EDIT mode, once for each picture. The four attached pictures (in-1, in-2, in-3, in-4) are the top left, top right, bottom left and bottom right pieces of ONE photograph on 65 mm film, with a little overlap, enlarged from a low-resolution scan, which is why they are soft. For each piece make the SAME piece as it would look in a proper high-resolution scan of the same negative.
>
> Nothing may change except the sharpness of real detail: the same framing to the very edge, every object, joint, shadow, patch of light and person in exactly the same place, size, pose, colour and brightness. Do not add, remove, move, straighten, relight or restyle anything. The four pieces will be joined again, so they must still fit. No sharpening halos, no extra contrast, no etched or embossed texture, no invented scratches: only the quiet fine detail of the real materials and fine film grain. What lies in deep shade stays dark, soft and plain. No lettering anywhere.
>
> The photograph: an immense wall of books behind painted steel galleries, a slanting patch of low sun, a man reading at its foot, a worn stone floor. Book spines stay plain. The man keeps his full dark beard; face, hands and the page he turns are natural.
>
> Save the results in the current directory exactly as the tool returns them, no other files, no code on the pictures: out-1.png, out-2.png, out-3.png, out-4.png from in-1 to in-4, and one more attempt at the piece that shows the man most completely, named out-3-b.png. Compare each result with its original at full size; if anything has moved, been added or lost, make it again once.

## The retouches

Each edited one cut of the joined picture, three attempts, one kept.

**wall** (the third attempt)

> You are the retoucher on finished 65 mm film photographs. Use your built-in image generation tool in EDIT mode on the first attached picture. It is a piece cut out of a larger photograph and will be laid back into it, so everything you are not asked to change must stay exactly as it is, to the very edge of the frame: same framing, same place, size and shape of every object, same light, colour, brightness, sharpness and film grain. Do not restyle, relight, sharpen, smooth or straighten anything. No lettering anywhere. Nothing that looks drawn, etched, embossed or rendered.
>
> CHANGE ONLY THIS:
> The man's shadow on the floor. Today it runs straight to the right, level with the foot of the shelves, and a second, soft smear falls towards the camera below his shoes. The low sun comes from behind the camera, high on the left, and lands on the books, so his one shadow must run from his shoes to the right AND back, across the floor to the foot of the bookshelves, and climb a short way up the lowest shelf there, narrow and soft-edged, and there is no second shadow. The strip of floor where the old shadow was becomes evenly sunlit floor like the floor beside it. The man himself, his book, his bag, the shelves and the floor stay as they are.
>
> Save the results in the current directory exactly as the tool returns them, no code on the pictures, no other files: out-a.png, out-b.png and out-c.png, three separate attempts at the same edit. Compare each with the original at full size, region by region. If something else has moved or changed, or the change looks painted, make that attempt again, at most twice. End with one honest line per file on its weakness and say which is best.

**well** (the second attempt)

> You are the retoucher on finished 65 mm film photographs. Use your built-in image generation tool in EDIT mode on the first attached picture. It is a piece cut out of a larger photograph and will be laid back into it, so everything you are not asked to change must stay exactly as it is, to the very edge of the frame: same framing, same place, size and shape of every object, same light, colour, brightness, sharpness and film grain. Do not restyle, relight, sharpen, smooth or straighten anything. No lettering anywhere. Nothing that looks drawn, etched, embossed or rendered.
>
> CHANGE ONLY THIS:
> 1. The man at the table is far too large for the furniture. Make him about half his present size, so that he fits the chairs: sitting on a chair like the others, his shoulders a little wider than its back, his head smaller than the chair back is wide. He sits at the same place on the far side of the table, leaning over ONE open book of ordinary size, forearms on the table. Dark untidy hair, a full short dark beard, navy wool coat. His small tan canvas bag lies on the table beside him. The two other open books are gone; the table there is plain wood.
> 2. The chairs stand as people leave them: one is pulled well out and turned, one is missing from its place, none touch each other. They keep their size and make.
> 3. The table is worn: a few pale rubbed patches and rings on the wood. The floor has a dulled path where people walk.
>
> Save the results in the current directory exactly as the tool returns them, no code on the pictures, no other files: out-a.png, out-b.png and out-c.png, three separate attempts at the same edit. Compare each with the original at full size, region by region. If something else has moved or changed, or the change looks painted, make that attempt again, at most twice. End with one honest line per file on its weakness and say which is best.

**circle** (the third attempt)

> You are the retoucher on finished 65 mm film photographs. Use your built-in image generation tool in EDIT mode on the first attached picture. It is a piece cut out of a larger photograph and will be laid back into it, so everything you are not asked to change must stay exactly as it is, to the very edge of the frame: same framing, same place, size and shape of every object, same light, colour, brightness, sharpness and film grain. Do not restyle, relight, sharpen, smooth or straighten anything. No lettering anywhere. Nothing that looks drawn, etched, embossed or rendered.
>
> CHANGE ONLY THIS:
> 1. The slanting beam of light on the concrete wall above the men is false, because the window is cut into that same wall. Take it away completely. The whole wall between the window and the pillar is in even, quiet shade of warm grey concrete, only slightly lighter low down behind the men, where the sunlit carpet throws light back. The bright inner side of the window opening on the left stays, and so does the sun on the men, the carpet and the floor.
> 2. Nobody wears shoes on the carpet. Every foot that can be seen on it is in a plain dark or grey sock or bare, clearly without a sole. This matters most for the man in the navy sweater on the right and the men beside him.
> 3. Shoes stand on the stone floor beside the carpet, not in a neat row: four more ordinary worn pairs along its near and left edge, in the same size and light as the pairs that are there.
> 4. The man in the navy sweater on the right, reading along in his own book, is the man of the second attached picture: the same thick, dark, curly, untidy hair and full short dark beard. The bag beside him is that man's bag: worn tan-brown canvas and leather. His pose, book, clothes and size stay as they are.
> All the other men keep their faces, beards, clothes and poses exactly.
>
> Save the results in the current directory exactly as the tool returns them, no code on the pictures, no other files: out-a.png, out-b.png and out-c.png, three separate attempts at the same edit. Compare each with the original at full size, region by region. If something else has moved or changed, or the change looks painted, make that attempt again, at most twice. End with one honest line per file on its weakness and say which is best.

**door** (the third attempt)

> You are the retoucher on finished 65 mm film photographs. Use your built-in image generation tool in EDIT mode on the first attached picture. It is a piece cut out of a larger photograph and will be laid back into it, so everything you are not asked to change must stay exactly as it is, to the very edge of the frame: same framing, same place, size and shape of every object, same light, colour, brightness, sharpness and film grain. Do not restyle, relight, sharpen, smooth or straighten anything. No lettering anywhere. Nothing that looks drawn, etched, embossed or rendered.
>
> CHANGE ONLY THIS:
> 1. The man walking out is the man of the second attached picture, a moment later. Give him that man's things: the same worn tan-brown canvas and leather bag on the same strap, black trousers, dark brown leather shoes. His beard is full and dark and clearly seen from behind his cheek down to below his jaw. The book under his arm is a large old volume bound in worn tan leather, the size of the book in the second picture. His size, place, stride, coat and hair stay as they are.
> 2. The steel door on the right: take away the glowing spots on the steel, at the top and lower down. It is dull, dark, brushed steel with only a faint, even sheen near its left edge. The bright white line of light under the door is gone: there is only a dark gap and floor.
> 3. His shadow on the floor is one simple long shape, two legs that join into one body, with no hook or barb branching off near his feet.
>
> Save the results in the current directory exactly as the tool returns them, no code on the pictures, no other files: out-a.png, out-b.png and out-c.png, three separate attempts at the same edit. Compare each with the original at full size, region by region. If something else has moved or changed, or the change looks painted, make that attempt again, at most twice. End with one honest line per file on its weakness and say which is best.

After pasting, the rest of the beam in `circle` and the glow on the steel in `door` were darkened to their surroundings by script, with the surface detail kept.

## The second retouch

A second, fresh review of the finished four found one plain fault, seven pairs of one shoe, and seven smaller ones. Two were edited, four attempts each, and only the changed places were laid back in.

**circle** (the fourth attempt)

> You are the retoucher on finished 65 mm film photographs. Use your built-in image generation tool in EDIT mode on the attached picture. It is a piece cut out of a larger photograph and will be laid back into it, so everything you are not asked to change must stay exactly as it is, to the very edge of the frame: same framing, same place, size and shape of every object, same light, colour, brightness, sharpness and film grain. Do not restyle, relight, sharpen, smooth or straighten anything. No lettering anywhere. Nothing that looks drawn, etched, embossed or rendered.
>
> CHANGE ONLY THIS:
> 1. The seven pairs of shoes on the stone floor at the left, beside the near and left edge of the carpet, look like seven copies of one shoe, all pointing right and evenly spaced. They belong to different men who stepped out of them without thinking. Keep the same number of pairs in roughly the same area, but make them clearly different: one pair of plain brown leather sandals with the straps open; one pair of worn off-white canvas trainers with laces; one pair of black slip-on shoes with the backs trodden down; one pair of heavy dark boots, one of them fallen on its side; the others may stay as they are. They point in different directions, some with toes away from the carpet, one shoe a little apart from its partner, two pairs close together and one pair further off. Same scale, same low sun from the left, same soft shadows on the stone. No brand marks.
> 2. The white-bearded man reading aloud wears an ordinary modern overcoat, not a robe. Its hem ends at his knee and falls open on the carpet, so that below it his dark wool trouser leg and grey sock are clearly seen. His face, hair, beard, hands, book, shoulders and pose stay exactly as they are.
> Every other man, the carpet, the bag, the wall and the window stay exactly as they are.
>
> Save the results in the current directory exactly as the tool returns them, no code on the pictures, no other files: out-a.png, out-b.png, out-c.png and out-d.png, four separate attempts at the same edit. Compare each with the original at full size, region by region. If something else has moved or changed, or the change looks painted, make that attempt again, at most twice. End with one honest line per file on its weakness and say which is best.

**wall** (the fourth attempt)

> You are the retoucher on finished 65 mm film photographs. Use your built-in image generation tool in EDIT mode on the attached picture. It is a piece cut out of a larger photograph and will be laid back into it, so everything you are not asked to change must stay exactly as it is, to the very edge of the frame: same framing, same place, size and shape of every object, same light, colour, brightness, sharpness and film grain. Do not restyle, relight, sharpen, smooth or straighten anything. No lettering anywhere. Nothing that looks drawn, etched, embossed or rendered.
>
> CHANGE ONLY THIS:
> The man standing at the shelves holds an open book in his left hand and is turning a page with his right. That right hand is raised to his brow and covers his face, so he seems to be shading his eyes. Lower the right arm: the elbow is relaxed against his side, the forearm is bent, and the fingertips rest lightly on the top edge of the open page, at the height of his chest, below his chin. His whole profile, curly hair, brow, nose and full dark beard, is now clear and unobstructed against the sunlit books behind him, his head bent a little down towards the page, reading. The book stays in the same place, open, at the same size, both pages catching the sun. His face is natural and calm, with ordinary human proportions at this small size.
> His coat, bag, trousers, shoes, stance, height and shadow, the shelves, every book on them and the floor stay exactly as they are.
>
> Save the results in the current directory exactly as the tool returns them, no code on the pictures, no other files: out-a.png, out-b.png, out-c.png and out-d.png, four separate attempts at the same edit. Compare each with the original at full size, region by region. If something else has moved or changed, or the change looks painted, make that attempt again, at most twice. End with one honest line per file on its weakness and say which is best.

The rest was light, corrected by script on the pictures as they were: in `door`, sun on the terrace it crosses, one hue over the steel and the last bolt holes filled; in `well`, the window's bars carried over the tabletop, taken from another attempt at the same frame; in `wall`, shade on the floor behind the edge of the beam.
