# Eight candidates for the first screen

2026-12-28. The owner found the pipe (`ring`) "fairly good" but "too AI generated" and asked for genuine photography that leans towards fine art. The owner chose `curtain` the same day ("perfect"). Its shadow was given a fuller beard, then four overlapping pieces were made again as a finer scan and joined on the original's own light: `docs/imagery/covers/alternatives/curtain.webp`. Made with `codex exec -m gpt-6.3-astra`, one process per scene.

Round one asked for believable photographs and got them, but as close portraits of one brooding man. Round two gave each scene one formal idea, moved the camera back and let the place lead. Each prompt named where the photographer stood, the lens, the plane of focus and one light source, and banned style words. The model shot four frames, judged them at 160 pixels and at full size, then remade the best one three times.

## The scenes, as directed

**curtain** (frame g)

> Formal idea: the reader is only a shadow. An old flat in summer, late afternoon, windows open. Between a dim room and a sunny balcony hangs one long, plain, unbleached linen curtain, creased, a little stained at the hem, moved by the air. On the balcony behind it a bearded man sits side-on on a kitchen chair reading, and the low sun throws his shadow on the cloth: forehead, nose, full beard, the bent neck, the hands, the thick open book, one page standing up as he turns it. The folds bend and break the shadow; where the cloth touches his shoulder the outline is sharp and it softens away from there. Below the hem we see, in full sun, the chair legs and his real bare feet in worn sandals. The room on our side is almost black-brown: bare floorboards with one long streak of light, an unlit wall that fills the left. 50 mm from the middle of the room, exposed for the curtain, which is warm cream and not white. The shadow obeys the sun exactly.

**steam** (frame d)

> Formal idea: a painting made by condensation. Outside a launderette in winter dusk, square on to its one big window, 80 mm lens, focus exactly on the glass. The whole pane is fogged, pearl and grey-green, darkening to blue-black on the left where the room behind is unlit, and streaked by long uneven runs of water, each run a thin clear line through which a sliver of the room is sharp in colour. Behind it a man sits side-on on the bench, reading: only soft blots, black coat, skin, the light rectangle of an open book. At the height of the book someone has wiped the glass with a hand, one curved swipe already misting over, and through it, almost clear, we see his fingers on the page and part of his beard. No machines, no strip light, no street furniture.

**carpet** (frame f)

> Formal idea: one slab of light on a field of colour. The hall of an ordinary mosque between two prayers, seen from the gallery rail six metres up, looking down at about 60 degrees with an 85 mm lens. No walls, no horizon: only a wide plain deep carpet, blackish green in the shade and moss green where a high window lays one hard, crooked, long parallelogram of winter sun. A man in a grey jumper and dark trousers sits cross-legged just inside its end, bent over the heavy book in his lap, seen mostly as the top of a head, shoulders, a pale open page. His shadow runs out long over the carpet. His shoes are not here; his dark coat lies where it fell, two steps away. The pile keeps the track of a vacuum cleaner and a few footprints.

**window** (frame d)

> Formal idea: black cloth against a pale wall, one window. A nearly empty kitchen of an old flat at first light, seen from the far end of the room, 50 mm, tripod, absolutely quiet. On the right a tall plain window gives cool clean daylight that washes a bare chalky wall, near white beside the window and falling slowly through pearl and dove grey to deep warm charcoal on the left, where the wall is empty but for one nail and the pale square where a picture hung. A woman stands at the window with her back three quarters to us, in a long black loosely falling hijab that covers hair, neck and shoulders completely and a long dark dress: one simple dark shape. She has stopped on the way to something: a tin pail or a folded cloth in one hand hangs forgotten at her side, the other hand holds down the page of the heavy old book that lies open on the deep sill. We see only the edge of her cheek.

**coats** (frame b)

> Formal idea: a dark wall of hanging cloth in which a person is one more coat. The passage of a small mosque on a wet winter afternoon. A long rail with thirty heavy coats crowded together fills the frame from edge to edge, near blacks that turn out to be navy, bottle green, brown and charcoal, damp at the shoulders; among them one small mustard child's coat. Low on the right, on a bench under them, a man leans back so far into the coats that they close round his shoulders and hide half his face; what we see is a knitted cap, a beard, two hands and the bright open pages of a heavy old book on his knees. One tall window just outside the right edge lights him and the nearest sleeves cleanly and dies along the row. Photographed square on from the opposite wall, 50 mm.

**mirror** (frame f)

> Formal idea: a small bright picture inside a large dark one. The narrow hall of an old flat in the morning, unlit. We look straight at a wall of old dark paint, deep brown-green, slightly glossy, with rubbed patches at shoulder height and the ghost of an old repair. Right of the middle hangs an ordinary bevelled mirror in a thin worn wooden frame, a little crooked, about a third of the frame's height, its silver spotted at one corner. In it, and only there, we see a bright room behind us: a man with a beard, in a rolled-sleeved white shirt, at a table by a window, side-on, bent over a heavy old open book with his temple on his fist, washed in clean daylight, and an empty chair. Two coat hooks beside the mirror carry a dark scarf and a set of keys. The dim light on the wall comes from that same room and falls off to the left. The photographer has stepped aside and is not in the mirror. 85 mm, focus on the reflection, so the frame of the mirror is a touch soft.

**ferry** (frame c)

> Formal idea: a white plane against a black sea. The stern deck of an old car ferry in November wind, from fifteen metres away with a 135 mm lens. The left two thirds is nothing but dark sea, black-green, rough, torn by a few white tops and slightly smeared by a slow shutter, with a thin band of pale sky high up, not level. From the right a big flat wall of white painted steel cuts in, sunless and luminous, with one rust stain. In its lee a man in a long black overcoat sits on a low deck locker, back pressed against the steel, knees drawn up a little, collar up, seen side-on: a small black shape on white. The wind has the skirt of the coat and lifts the pages of the heavy book, a pale blur; one forearm lies across them to hold them down.

**glasshouse** (frame e)

> Formal idea: a reader broken up by a grid of old glass. A long wooden greenhouse in an allotment in February, early, seen from outside and square on, 70 mm. Every pane is different: one furred with green algae, one fogged, one nearly clear, one replaced with a cloudy sheet, one cracked. Behind them, low sun from the right and behind turns everything inside to soft silhouettes and pale gold: the ghost of dry vines, stacked pots. A man in a work jacket and knitted cap sits inside on an upturned crate, side-on, a heavy old book on his knee; he is spread over four panes and every one shows him differently, sharp hands here, a melted shoulder there. Towards the left the panes stand against a black yew hedge and go dark, deep bottle green, each with its own dim bloom.

## The rules every prompt carried

> You are a documentary photographer whose prints hang in museums, and afterwards your own hostile picture editor. Use your built-in image generation tool. Work only in the current directory.
>
> THE JOB. One landscape photograph, 16:9, largest size the tool gives, to open a website on reading classical Arabic books. It must be believed as a real photograph that someone waited for, and be good enough to hang alone on a wall. The last attempt failed because it "feels AI generated": a tiny reader in a colossal, perfectly round, evenly textured industrial ring. It was too symmetrical, too epic, too clean, equally sharp everywhere, and nobody would ever sit there.
>
> WHAT MAKES A PICTURE GENUINE. Build your image prompts from these, as facts of the scene and never as style words:
> - A photographer stood somewhere real, for a reason, with something in the way. State where the feet are, eye height, distance, focal length, aperture, shutter, and what the plane of focus lies on. Things off that plane are truly soft.
> - One light, with a source you can name and a direction, falling off by distance. Shadows agree with it. Highlights roll off; shadows keep faint detail.
> - The world was there before the photographer: a few specific, slightly inconvenient things that follow from how the place is used. Not decoration, not evenly spread dirt.
> - The frame is a decision made fast: something is cut by an edge, the horizon or a line is off by a degree, the subject is off centre and unaware.
> - An unrepeatable instant: a page half turned, a breath, a hand on its way.
> - Texture varies: skin has pores and uneven colour, cloth has weight, pills and creases where the body bends, big areas are plain. No all-over crispness, no HDR, no glow, no haze added for mood, no orange-and-teal.
> - Colour negative film, medium format, normally exposed, scanned flat, printed quietly. Restrained natural palette: blacks, browns, greys, off-whites, and at most one real colour.
> - Give the image tool plain, concrete prose of 150 to 300 words. No "cinematic", "masterpiece", "8k", "stunning", "award-winning", "hyperrealistic", no artist names.
>
> THE READER. A practising Muslim in ordinary present-day Western clothes, slim or average build. A man has a full, natural, dark beard; he may wear a plain knitted cap. No robe, no costume, not a sage, not a model: an ordinary, particular face. The book is an old, heavy, cloth or leather bound volume of plausible size, held by its weight: arms rest on something, fingers wrap unevenly, five on each hand, eyes on the page. His body is really supported. Pages show only soft grey texture, never letters. No lettering, signs, numbers or logos anywhere in the frame. No phone. No lanterns, arches, prayer beads, tea glasses, candles or beams of dust.
>
> THE FRAME. It lies behind words on a near-black page. The reader is in the right half, head and book in the upper 60 percent, and SMALL: the whole figure takes 30 to 50 percent of the frame's height, read by outline and gesture, not by the face. The left 45 percent is quiet and dark-to-middle toned but belongs truly to the place (a wall, a coat, a shelf's back, dark glass, shade). The bottom quarter falls into plain shade. Get this from the scene, not from a vignette. Don't make the whole picture dark: the light falls on the reader with full, clean exposure.
>
> WHAT A FIRST ROUND GOT WRONG, all of it to avoid:
> - Too close. It became portraits of a handsome, brooding, unsmiling man in his thirties, the same man every time, presenting an open book to us. Step back by three times the distance. The place and the light are the picture; the reader is found in it. His face is mostly turned away, cut, dissolved or in half shade. He is plain and a little tired, absorbed, not melancholy.
> - The dark left side was a lazy black blur of a doorpost. It must be a surface worth looking at: colour in the dark, a slow gradient, one or two marks of use.
> - Murky, grey-violet, underexposed overall. The lit part must be truly lit: clean bright values, whites near paper white, beside deep but coloured shadow. One strong tonal shape readable at the size of a stamp.
> - Illustrated everything in the brief. Leave things out. Three elements are enough.
>
> THE LEVEL. A picture that a museum buys: ONE formal idea carried through completely, so that squinting at it you see an almost abstract arrangement of three or four large shapes; then, a second later, an ordinary human being reading. Quiet, exact, a little strange, and entirely plausible.
>
> HOW TO WORK.
> 1. Say the formal idea in one sentence. Decide the three or four big shapes, their tone from 0 to 10 and their colour. Then write the image prompt as plain physical facts that must produce those shapes.
> 2. Make four frames, really different in distance and geometry. Save as a.png to d.png exactly as the tool returns them.
> 3. Look at each twice: once shrunk to 160 pixels wide (does the arrangement hold?), once at full size as a hostile editor (hands, finger count, weight, anatomy, light direction, fake writing, repeated or melted objects, "rendered" smoothness, "stock picture").
> 4. Take the strongest and make it again three times as e.png, f.png and g.png, each time curing its worst fault with a more particular prompt. You may pass the chosen frame back to the tool as reference for composition, but ask for a new photograph and not a retouch.
> 5. Write notes.md: the exact prompt behind every file, one honest line on each one's weakness, and your ranking. No other files.

## The hold, 2026-12-28

The owner: "the way the man hold the papers book would be more realistic". The book floated before his knees with a page standing up and one hand missing. Twenty attempts, two poses. Chosen: a thick hardback open in his lap, the near forearm along the thigh with the hand at the spine, the far hand's fingertips showing behind the cover. Only the forearms, hands and book were laid into the original; the cloth, head and light are the old picture's.

## The hold again, the same day

The owner on the version above: "the guy is holding the book wrong looks completely fake". They were right: the open V faced the camera, so the lines ran sideways to his eyes. A reader's book opens to his left and right. From his side one sees only the outside of the near cover, a slim rectangle leaning away from him, the spine on the far edge and the pages turned to his face.

What worked: measure first. The book's place was worked out from his eye (30 cm to the page) and his lap, drawn over the photograph as a flat guide, and given to the model beside it, with the wrong shape named and forbidden. Twenty attempts, all with the right turn. Chosen for the grip: four fingers across the cover, the thumb over the page.

## The replacement, the same day: the lesson

The curtain lasted a few hours. The man's hold on his open book looked wrong, eight new poses "all look very strange", and its gold never matched the ferry, the courtyard and the quay. The owner asked for a fresh concept that needs no book in the hand and belongs with the site. Five were offered, each made with those three photographs as references for film, light and people: a lesson, a man asking with raised hands, a wall of old books, a stair by the sea, and a teacher walking with his student. The owner chose the lesson.

> THE LESSON. How these books have always been read: a teacher and those around him. In a large, worn, plain stone and concrete mosque, on an ordinary weekday, an old scholar sits on the floor with his back against a massive pier, and seven or eight men in dark winter coats and a teenage boy sit close round him in an uneven half circle, leaning in, some with chin on hand or arms round their knees. We look from far off and a little above, so they are one small dark knot of attention at the foot of something enormous. A few closed old books lie on the carpet between them. One cool window lights them from the side. Nobody performs; one is looking out of the window.
