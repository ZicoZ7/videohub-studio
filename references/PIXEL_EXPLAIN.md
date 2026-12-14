# Pixel Explain

Portrait explainers built from warm paper, colored ink, dimensional cards, and occasional pixel characters. Choose the visible subject for each beat. A person can demonstrate a choice or wait. A diagram, product insert, device screen, or printed result can carry the next shot on its own.

## Build a film

- Draw the visible interface and its states for the story. Lantern Market uses a printed order ticket, wooden service windows, and a pickup signal. Reuse geometry, interpolation, clipping, texture, and sprite drawing techniques across films. Draw the next film's own cast, objects, and interface.
- Keep the paper nearly neutral. Use one dominant accent for the current action. Reserve another hue for the change in state. Use a strong ink edge and modest warm cast shadow to separate stacked pieces.
- Put the detail where it belongs. Paper gets small fibers, edge wear, and a lighter cut face. Wood gets joints, grain, and a deeper recess. Sprites get lit and shaded pixel clusters, a recognizable hairstyle or garment, and a contact shadow at their feet.
- Lead a reveal with one action. A card can land, then be stamped, then cause something else to move. Hold the result while it is being read. Use short staggered reveals for several arrivals. For the walking poses, keep leg changes on the pixel grid.
- Tie sound to visible contacts. Use different sounds for paper movement, footsteps, a stamp, and a ready bell. Leave space for the user's narration when a film has a supplied recording.

## Study library

| Study | Use it for | Visual sequence |
| --- | --- | --- |
| Lantern Market · Character-led | A line, a choice, or an outcome shaped by people | Ticket stack → customer queue → numbered handoff → pickup windows → comparison → one closing figure |
| Stall Layout · Props & Diagrams | An input turning into something a viewer can inspect | Upload panel → traced plan → raised model → phone preview |

Switch between studies in **Studio → Main Styles → Pixel Explain**. Use screenshots, spec cards, diagram inserts, physical models, and short proof shots where they tell the story. Let inserts carry an entire stretch when they make the result easier to understand. The internal timing study is not a required input; if the user supplies a reference, mark how long each insert carries the explanation, what it proves, and when the edit returns to the cast. Bring pixel characters in when they make a beat clearer.

For a new portrait starter, run `node scripts/new-film.mjs <films-directory> <slug> shorts pixel-explain` or use `pixel-explain-layout` for Props & Diagrams. Replace the starter's story, art, timings, and cue sheet in the new film. Check the full move, including the hold after it lands, in the live preview.
