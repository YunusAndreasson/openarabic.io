# The covers' world: four people, one book, three phones

2026-12-27. Replaces the library story of 24 December on the home page. The owner had just approved some three hundred new article covers in the app and wanted the site to have that quality.

| Original | Section | What we see |
|---|---|---|
| `ring` | First screen | A man reads a heavy book in the mouth of an old concrete pipe |
| `ferry` | Practise the words | A man on a ferry says a word he has just practised on his phone |
| `court` | Listen | A man on the step of a mosque courtyard listens with one earbud |
| `quay` | The close until 2026-12-29 | A man reads on his phone by the sea |
| `pier` | The close | The first screen's pier after the lesson: one man still reads there |

`alternatives/` holds finished pictures that were not chosen.

## What was refused, in the owner's words

1. Article covers used as they were, and phones laid into pictures: they had no reader, and "the shots of the phone didnt match".
2. Books held in ways nobody holds a book. Fifty-seven retakes of the hands followed.
3. An old man with a book in a crane cab: "very strange". A class among dead machines: "looks to weird and makes you wounder too much what that is". A reader under radio dishes: "too ai obvious".
4. Everyday places, still with books: "we are showing a book when we talk abotu using the app!"
5. A father and son on the floor by a window: "not relasitic at all and looks too dirty and not very inpisring". The courtyard took its place.
6. The first `ring`, after it was live: "it looks like he is resting his back against somehting but he is not". His back was behind his hips with nothing under it. Only the man was made again. **Check every seated figure with a plumb line:** the middle of the chest falls between seat and feet, or the back presses into something you can see.

## How it was made

`codex exec -m gpt-6.3-astra`, one process per scene in parallel, three to five takes each. Each prompt had the model work out the pose joint by joint, then judge its own take as a hostile photo editor and correct the worst fault. The chosen frame was cut into overlapping pieces, each made again as a finer scan of itself, and joined with OpenCV on the original's own light. One piece of `quay` came back with its horizon 43 pixels off and was replaced, so look at every horizon after a join. `node scripts/photographs.mjs` grades and encodes.

## The scenes, as prompted

**ring**, first the place, then the pose:

> A new picture in the world of the attached reference. A wall of an old dam, seen square on, with one colossal round sluice opening, thirty metres across, its rusted steel ring studded with bolts. In the bottom curve of the ring, small and whole, a bearded man in a white cap and long charcoal coat sits with his legs stretched along the curve, reading. Low sun comes from the left and lands on him and the lower ring; behind him the dry pipe runs back into shade. The ring's centre is 34% in from the left, and his seat is 70% down the frame. Below him only plain concrete in shade. The right third is only the plain stained wall.

> He sits cross-legged on the lowest point of the curve, turned three quarters towards the left. Both shins lie on the concrete. His trunk leans clearly FORWARD from the hips over his legs, upper back softly rounded, head bent. Both forearms rest their full weight on his thighs; the open book lies in the hollow of his lap between them, one hand flat on a page, the other under the far cover.

**ferry**, an edit of an earlier frame with a book:

> He is practising words by voice. The arm on the window ledge stays as it is. His other forearm rests along his thigh and that hand holds the phone low over his lap, tilted back towards his face. He has heard a word, has just glanced up from the screen to the water and, lips slightly parted, says its meaning quietly. The closed book is gone.

**quay**, the same way:

> He reads on his phone. The elbow of the holding arm rests against his side and the forearm on his raised thigh; the phone sits low in one hand, tilted back to his bent face, his thumb resting beside the screen, about to scroll. The other hand is in his coat pocket. The book is gone.

**court:**

> The shaded arcade of a clean, simple stone mosque courtyard early in the morning. A bearded man of about thirty-five, white cap, long plain off-white shirt under a dark wool coat, sits on the smooth stone step with his back against a pale column. A small dark wireless earbud is in the ear we see. The phone lies loosely in his hand on his thigh; he has lifted his eyes from it towards the bright courtyard and listens, face open and calm. Plain arches, no ornament, no lettering.

**The hand and the phone,** in every prompt after the fourth refusal:

> An ordinary phone, 7 by 15 centimetres, in a plain, slightly scuffed matte black case, about as long as the hand from wrist to fingertip. The lower half lies in the hand; four fingers wrap loosely round the far edge at slightly different heights, the little finger under the bottom corner, the near edge pressed into the base of the thumb. The wrist is a little bent and the arm always rests on something. The phone leans back 30 to 50 degrees, 30 to 35 centimetres from eyes that point at the glass. The screen faces him: never a readable or glowing screen, icons or letters.

## The close, made again on 2026-12-29

The owner on 2026-12-30: "better but the way the man sits is unrealistic". His back stood upright beside the pier with nothing behind it, the fault of refusal 6 again. Only the man was made again: cross-legged, leaning forward over his own legs, touching no stone. `quay` was the one blue picture among warm stone, and it had no tie to the others. Three greyer retakes of it were made, and they matched but said nothing new. `pier` closes the circle instead: the page opens on a lesson and ends with one of its listeners reading on his own.

Six frames. The first two were too close. Two more had his eyes passing over the phone. The sixth was kept: a bent head, the back on the stone, the black phone against the pale pier. Its stone had small curly marks from repeated edits, so the four finer scans were told to replace them with plain limestone. When joining, each piece got one affine fit: a free optical flow bent the wall's joints and rippled the plain carpet.

> The same place as lesson.png, hours later. In lesson.png an old scholar teaches a circle of men at the foot of a huge stone pier. Now the lesson is over and everyone has gone home. The same enormous round pier of worn pale blocks, the same dark plain wall cutting in from the left, the same dark carpet, the same arches far behind, photographed from the same height and direction but a few steps closer. One man has stayed. He sits on the carpet with his back pressed against the foot of the pier, knees up, and goes on reading alone, on his phone, held low against his raised thigh. The two or three closed old books of the lesson still lie on the carpet an arm's length from him. The light is later and lower than in the lesson. The formal idea: one small dark figure against one immense pale curve, where there was a circle before.

The man's pose, in the last edit:

> He sits cross-legged on the carpet a little in front of the pier, turned three quarters towards the camera and slightly to the left. He does not lean on the pier at all: his trunk leans clearly forward from the hips, upper back softly rounded, head bent, so the middle of his chest falls over his crossed shins. Both knees are low and wide, near the carpet, each foot tucked under the opposite shin. His right forearm rests its full weight on his right thigh and that hand holds the phone low over his lap; the other hand lies loosely over his other shin.
