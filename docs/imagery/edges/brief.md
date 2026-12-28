# Edges of the day: the landscapes behind the home page

2026-12-20. The owner rejected the photographs of a man holding a phone ("the way the man holds the phone always looks awkward", "what is even the purpose of showing a man holding a phone") and how pictures sat in boxes. This set replaces them. It shows no person. Each picture is scenery behind a section, from edge to edge of the window, fading into the page.

## How it was run

`codex exec -m gpt-6.3-astra -s workspace-write --skip-git-repo-check -C <dir> - < prompt.txt`, one process per scene, in parallel. The built-in image tool returned 1672×941 for 16:9 and 1122×1402 for 4:5, whatever size was asked for. 22 frames in one round; every frame was looked at on a contact sheet and each pick at full size.

## The opening block of every prompt

> You are a landscape photographer on a commission. Use your built-in image generation tool to make photographs and save them as PNG files in the current directory. Do not upscale, retouch or post-process a result with code: the file must be exactly what the image tool returned. Ask the tool for its highest native resolution and quality.
>
> THE BODY OF WORK (the same for every picture): one photographer, colour negative film, a medium format camera on a tripod, available light only. Every picture is made at an edge of the day or at night, when light is low, strong and comes from one real direction. Deep, true shadows that are allowed to fall to near black; highlights held, never blown. Colour is rich but real: no colour grade, no teal and orange, no HDR, no glow, no haze, no visible beams of light, no lens flare, no bloom. Real film grain, visible in the shadows. These are real places as found: nothing arranged, nothing fantastical, no impossible geology, no oversized moon, no exaggerated Milky Way. They must stand beside the best editorial landscape photography in a magazine: a strong, simple composition, one idea per picture, and large quiet areas.
>
> NO people, no animals, no buildings, no roads, no vehicles, no boats, no footprints. NO lettering, signs, numerals or marks of any kind. No mosque silhouettes, domes, minarets, crescents, lanterns, crosses.
>
> REJECT ON SIGHT, and reshoot: anything that looks generated or painted; waxy or smeared surfaces; repeating textures; a horizon that is not level; symmetrical compositions; any damaged, half-formed or illogical shape, especially in the corners and along the edges of the frame.
>
> HOW TO WORK: make the number of frames asked for, each a genuinely different photograph of a different place. After each one, open the file and look at it critically at full size, as a picture editor who dislikes pictures that look generated; then look closely at all four corners. If it fails any rule above, reshoot it (at most two reshoots per frame) and keep only the better file under the requested name. When done, print each file name with its pixel size, one honest line of critique, and which one you would publish.

## The scenes

Each prompt then says where the words and the phone will stand, so the picture is composed for its slot.

| Scene | Shape | Composition asked for | Picked |
|---|---|---|---|
| `landwide` | 16:9 | Left half dark and quiet for the words, light in the right half, bottom fifth near black. Dunes before sunrise, a mountain lake before sunrise, a desert valley with palms, the sea at dusk | `dawn.png` (frame 2, dunes) for the first screen and the social card; `lake.png` (frame 3) for Listen |
| `landtall` | 4:5 | Light in the upper 55%, the lower 40% near black. The same places | `dawn-tall.png` (frame 2) for the first screen on a narrow window |
| `nightwide` | 16:9 | The upper 65% a quiet night sky with small real stars, land as a low dark band | `night.png` (frame 1, dunes) for the close |
| `nighttall` | 4:5 | Land in the upper middle, the lower 45% near black | `night-tall.png` (frame 1) for the close on a narrow window |

## What was looked for

Level horizons, no repeating texture in sand or water, believable star counts, no shape in a corner that the eye cannot explain, and no lettering. The dunes were chosen over the palms and the sea because the first screen begins the day and the close ends it in the same place.

A first round on 2026-12-20, 34 frames of a bearded man reading by a window, at a kitchen table, walking and in an armchair, was rejected by the owner and is not kept.
