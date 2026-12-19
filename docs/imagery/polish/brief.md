# Polish pass: one set for the home page and its 12 excerpts

2026-12-19. Claude directed and critiqued, Codex generated: `codex exec -m gpt-6.3-astra`, built-in image tool, one process per scene, six at a time. A probe first showed the tool takes no size or quality setting: 16:9 comes back at 1672×941, 3:2 at 1536×1024 and 4:5 at 1122×1402, so the page's tiles are sized to show no photograph wider than its file.

The direction is `docs/imagery/natural/brief.md`'s, restated as one photographer's body of work so 18 scenes come back as one set. Every candidate was looked at whole and then cropped at full size over paper, skin, glass and cloth for lettering. One round was enough for 17 scenes; the loaf was run twice.

The published files are the tool's own output, resized and encoded by sharp (AVIF 62, WebP 84). Nothing was retouched.

## The screen in the first-screen photographs

Both were generated with the phone switched off. The capture `docs/specimens/app-captures/ios/02-tap-word.png` is laid on the glass with ImageMagick: its corners rounded as the display's are, warped by `-distort Perspective` onto the display's four measured corners, softened by 0.5px and given a trace of the photograph's grain, then added over the glass with Screen at 88%, the glass under it dimmed to 75% so its reflection stays. A first pass at 94% and 70% read as pasted on beside the soft hand. Nothing in the capture is redrawn.

| Photograph | Display corners, clockwise from top left |
|---|---|
| `hero-3` | 511,208 · 808,208.5 · 793.5,885 · 486,882 |
| `herowide-1` | 903.5,108.5 · 1170,124.5 · 1114,706 · 837.5,677 |

## What every prompt opens with

```
You are the photographer on a commission. Use your built-in image generation tool to make photographs and save them as PNG files in the current directory. Do not upscale, retouch or post-process a result with code: the file must be exactly what the image tool returned. Ask the tool for its highest native resolution and quality.

THE BODY OF WORK (the same for every picture): one photographer, colour negative film, medium format camera, a standard lens, available daylight from ONE real direction, northern Europe in late autumn. White balance left slightly cool in the shade. No colour grade. Real, fine film grain. Believable depth of field. Candid, imperfect, ordinary lived-in places and things, as found, never styled for the camera. Palette: limewashed grey, unbleached linen, oak, ink blue, one muted green.

REJECT ON SIGHT, and reshoot: any lettering, script, numerals, logos, calligraphy, or marks that could be read as writing, on anything (pages, spines, labels, walls, clothing, screens, packaging); a generated interface on any screen; a visible human face; women or children; mosque silhouettes, domes, minarets, crescents, lanterns, robes, turbans, prayer beads, crosses (including window bars that read as one); amber lamp against a blue window; teal and orange; wet reflective streets; glow, haze, visible beams of light, floating dust, lens flare; even vignettes; airbrushed walls; waxy skin; HDR; sharpness everywhere; symmetrical compositions; rows of matching objects; steam as decoration; anything a real person would not do or an object that would not really sit there.

HOW TO WORK: make the number of frames asked for, each a genuinely different photograph (a different vantage, distance or moment, not a variation). After each one, open the file and look at it critically at full size, as a picture editor who dislikes pictures that look generated. If it fails any rule above or looks generated, reshoot it (at most two reshoots per frame) and keep only the better file under the requested name. When done, print each file name with its pixel size, one honest line of critique, and which one you would publish.

THE PICTURE:
```

## Photographs

### First screen, upright

```
Three frames named hero-1.png, hero-2.png, hero-3.png. VERTICAL 4:5 portrait format.
A man reads from his phone on a northern European commuter train on a grey morning. The man: about 30, short dark brown hair, a full, natural, well-kept dark beard, ordinary modern Western clothes (textured navy wool pullover or dark wool coat). His face is NEVER visible: seen from behind or over the shoulder, only the back of the head, an ear, the line of the bearded jaw.
Seen close, from just behind and above his left shoulder. His out-of-focus dark wool shoulder fills the lower left corner. One hand holds a modern slim black smartphone upright in portrait orientation, naturally, fingers along its sides, the thumb resting on the edge of the frame and NOT over the glass. The phone is the subject: large, the WHOLE phone inside the frame with room around it, about 60% of the picture's height, centred slightly right, its glass facing the camera almost square-on with a slight natural tilt, in sharp focus. The screen is switched OFF: plain, empty, near-black glass with only a faint soft reflection of the window. No interface, no icons, nothing on the screen at all. Behind: faded deep green seat fabric out of focus, and at the right edge a strip of pale rain-speckled window. Daylight from the right. Natural skin with pores and small hairs, real knuckles, exactly five fingers.
```

Published: `hero-3`. The phone is square to the camera, whole, with a real diagonal reflection on the glass and a finger over nothing. `hero-1` is as good but its glass has no reflection to keep; `hero-2` tilts the phone and brings a trouser leg into the frame.

### First screen, wide (phones, and the base of the social card)

```
Three frames named herowide-1.png, herowide-2.png, herowide-3.png. HORIZONTAL 16:9 format.
A man reads from his phone on a northern European commuter train on a grey morning. The man: about 30, short dark brown hair, a full, natural, well-kept dark beard, ordinary modern Western clothes (textured navy wool pullover or dark wool coat). His face is NEVER visible: seen from behind or over the shoulder, only the back of the head, an ear, the line of the bearded jaw.
Seen close, from just behind his left shoulder. The left 45% of the frame is his out-of-focus dark wool shoulder and the dark seat: quiet, dark, empty of detail. On the right, one hand holds a modern slim black smartphone upright in portrait orientation, naturally, fingers along its sides, thumb on the edge and NOT over the glass. The WHOLE phone is inside the frame, about 70% of the picture's height, its glass facing the camera almost square-on with a slight natural tilt, sharp. The screen is switched OFF: plain, empty, near-black glass with only a faint soft reflection of the window. No interface, nothing on the screen. Behind: faded deep green seat fabric, a strip of pale rain-speckled window at the far right. Daylight from the right. Natural skin, real knuckles, exactly five fingers.
```

Published: `herowide-1`. `herowide-2` has a wooden window frame that reads as an old carriage; `herowide-3` puts a platform roof outside the window and the phone at the frame's edge.

### Remember: answering aloud at the kitchen table

```
Three frames named remember-1.png, remember-2.png, remember-3.png. HORIZONTAL 3:2 format.
A weekday morning in a small, ordinary Swedish kitchen. A man sits at a small wooden kitchen table and answers a question aloud to his phone: he holds a slim black smartphone casually a little below his mouth, as people do when they dictate a voice message, the BACK of the phone toward the camera (plain black, no logo, an ordinary small camera bump). The man: about 30, short dark brown hair, a full, natural, well-kept dark beard, ordinary modern Western clothes (textured navy wool pullover or dark wool coat). His face is NEVER visible: seen from behind or over the shoulder, only the back of the head, an ear, the line of the bearded jaw.
Shot from behind his right shoulder at a natural distance, medium shot: his whole head and both shoulders are inside the frame with room above the hair. One elbow on the table. A plain stoneware cup on the table. Window daylight from the right falls across the table and his sleeve. The kitchen behind is real and slightly untidy: painted cupboard, a kettle, a tea towel. Nothing readable anywhere, no packaging labels.
```

Published: `remember-2`. The cup in his other hand and the crumbs make it a morning, not a pose. The phone shows its back, so no capture is laid on it. `remember-1` and `-3` are the same idea with less room.

### Listen: on a walk by the water

```
Three frames named listen-1.png, listen-2.png, listen-3.png. HORIZONTAL 3:2 format.
A cool morning walk on a gravel path beside a lake in Sweden. A man walks away from the camera, listening to something in one white wireless earbud, clearly visible in his ear. The man: about 30, short dark brown hair, a full, natural, well-kept dark beard, ordinary modern Western clothes (textured navy wool pullover or dark wool coat). His face is NEVER visible: seen from behind or over the shoulder, only the back of the head, an ear, the line of the bearded jaw. His dark navy wool coat has the collar turned up.
Seen from behind and slightly to his right, from about two metres: head, shoulders and upper back, his WHOLE head inside the frame with clear room above the hair, placed right of centre. The lake shows pale between bare birches and dark spruce; a few copper leaves remain. Soft overcast daylight with a little brightness from the right outlining hair and collar. No wires, no phone in view, no other people.
```

Published: `listen-2`. The whole head is in the frame, the earbud is small and real, the lake carries the picture. In `listen-1` and `-3` his back fills most of the frame and the water is a strip.

### Close, wide

```
Three frames named close-1.png, close-2.png, close-3.png. HORIZONTAL 16:9 format.
The reading place after he has left it. A late autumn morning in a lived-in Swedish flat. Seen obliquely from above: on the RIGHT half of a worn dark oak desk, in a soft patch of raking window light, lies a much-read closed clothbound hardback in dark sage green, completely unmarked (nothing on its cover or spine), with a frayed spine and ivory page edges and a narrow faded rust ribbon marker trailing from it. A modern slim black phone lies face down, half on the book. Just beyond, a plain off-white stoneware cup of tea, partly out of frame. The LEFT 45% of the frame is the far end of the desk falling into deep natural shadow, out of focus, dark and empty. No people. No clutter.
```

Published: `close-1`. The dark table on the left carries the words. The tea is in a stoneware cup, so it reads as tea. The phone lies face down, so no capture is laid on it.

### Close, upright

```
Two frames named closetall-1.png, closetall-2.png. VERTICAL 4:5 portrait format.
The reading place after he has left it. A late autumn morning in a lived-in Swedish flat. Seen obliquely from above: in the UPPER half of the frame, on a worn dark oak desk in a soft patch of raking window light, lies a much-read closed clothbound hardback in dark sage green, completely unmarked (nothing on its cover or spine), with a frayed spine, ivory page edges and a narrow faded rust ribbon marker trailing from it. A modern slim black phone lies face down, half on the book. Just beyond, a plain off-white stoneware cup of tea, partly out of frame. The LOWER 45% of the frame is the near end of the desk in deep natural shadow, out of focus, dark and empty. No people. No clutter.
```

Published: `closetall-1`, for the same reasons; `closetall-2` pushes the book to the corner.

## Excerpts

One subject per text, chosen from what the text is about, with no person in any of them. The number is the article's id; the picture is `src/assets/story/articles/<id>.*` on the home page and `public/excerpts/<id>-*` on the article's own page.

### 432: First light over a lake

```
Two frames named 432-1.png and 432-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
First light over a still northern lake, seen low through a few bare reeds at the water's edge. A band of pale cold light on the horizon under a heavy grey sky, the far shore a dark line of spruce. Quiet, ordinary, not spectacular: no dramatic sunrise colours, no mist effects.
```

Published: `432-2`, the reeds give it a near edge; `432-1` is mostly sky.

### 276: A birch-wood path turning to light

```
Two frames named 276-1.png and 276-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
An empty footpath through a birch wood in late autumn that bends and turns back toward open pale light between the trunks. Fallen yellow leaves on damp earth. Overcast. The path is the subject; nobody on it.
```

Published: `276-1`, the path turns, as the text does.

### 520: A chair by a bed, a glass of water

```
Two frames named 520-1.png and 520-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
A sickroom's quiet corner: a plain wooden chair beside a bed serves as a bedside table, with a glass of water on its seat and a folded grey wool blanket over its back. A corner of unbleached linen bedding at the edge of the frame. Soft window daylight from the left. No medicine packaging, no labels.
```

Published: `520-1`, read closely for marks on the glass: none.

### 345: Shoes left at a doorway

```
Two frames named 345-1.png and 345-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
Several pairs of ordinary men's shoes and boots, different sizes and wear, left side by side on a worn doormat and stone floor just inside an open front door, daylight coming in. Unbranded, no logos, no lettering. Left as people really leave them: not lined up neatly, not matching.
```

Published: `345-1`, worn, unmatched pairs; `345-2` has trainers that date it.

### 311: A plain green wool mat

```
Two frames named 311-1.png and 311-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
An almost empty room with a wooden floor. A plain, single-colour, undecorated woven wool mat in muted green lies on the floor in a patch of window daylight, slightly askew. A white limewashed wall behind. Nothing else. The mat has NO pattern, no fringe ornament, no motif.
```

Published: `311-2`, `311-1` is too small in an empty room.

### 444: Date palm fronds with dates

```
Two frames named 444-1.png and 444-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
Close view up into the fronds of a date palm against a pale, even morning sky, a cluster of ripening dates hanging among them. Soft light, natural greens and ochres, no blue-sky postcard look, no sun in frame.
```

Published: `444-2`, the cluster close with little sky. `444-1`, one cluster against a wide overcast sky, read as a palm under a northern sky.

### 412: Rain on a ploughed field

```
Two frames named 412-1.png and 412-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
Rain falling on a bare ploughed field in late autumn, the dark furrows running away toward a low horizon where the cloud is beginning to lift and lighten. Seen from the field's edge. Real rain, visible only as soft streaking and on the wet earth. No rainbow, no light beams.
```

Published: `412-1`, the horizon keeps it a place; `412-2` is mud.

### 523: A made linen bed by a window at dusk

```
Two frames named 523-1.png and 523-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
A simply made bed with unbleached linen bedding and one pillow beside a window, in the last blue-grey daylight of evening. No lamp is lit. A plain glass of water on the windowsill. Calm and ordinary. Bare limewashed wall.
```

Published: `523-1`, the door edge gives a vantage.

### 325: A dewy web across a rock hollow

```
Two frames named 325-1.png and 325-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
A spider's web, beaded with dew, stretched across the dark mouth of a small hollow between weathered grey rocks at dawn. A dry branch crosses the opening. The web in sharp focus, the darkness of the hollow behind it. Natural stone, sparse dry grass. No spider needed.
```

Published: `325-1`, the whole web, in a real crack; `325-2` is a torn sheet of web.

### 468: A lone bare tree in snow

```
Two frames named 468-1.png and 468-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
A single small bare tree standing in a snow-covered field under a heavy overcast sky, wind-bent, far from a dark line of forest. Flat winter light, low contrast, true whites slightly grey. Plenty of empty field.
```

Published: `468-2`, the tree is large enough to read at card size.

### 541: A torn barley loaf on a board

```
Two frames named 541-1.png and 541-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
A round, rustic, dark barley loaf on a worn wooden board on a kitchen table, one piece torn off by hand and lying beside it, crumbs and a little flour. Soft window daylight from the side. A folded linen cloth. Nothing else. No knife, no decoration.
```

Published: `541-1`, second run: the first saved no file inside 25 minutes.

### 409: Clear water over stones

```
Two frames named 409-1.png and 409-2.png. HORIZONTAL 3:2 format. No people at all, no hands. One subject, one idea, seen as a patient photographer found it.
Clear cold water running shallow over rounded stones in a small woodland stream, seen close from the bank. The stones are sharp through the water; a single fallen leaf is caught against one. Overcast daylight, no sparkle highlights, no long-exposure silk effect.
```

Published: `409-2`, a leaf against a stone gives it a subject; `409-1` is pattern only.
