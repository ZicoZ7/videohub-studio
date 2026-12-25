# Vox

Vox is an editorial explainer style. Start with the user's script, any timed recording, and the supplied references. Turn the script into a shot plan by identifying the evidence, action, or comparison the viewer needs at each beat. Apply the [reference-study procedure](VIDEOHUB_WORKFLOW.md#required-style-and-reference-preproduction) before building.

## Build a film

- Choose the visuals for the story. An interface can demonstrate a changing state, a diagram can expose a relationship, and geography can explain where things happen. Use a physical object, footage, or character when the script calls for it. Select or create the assets that fit the beat, and apply the [production detail standard](PRODUCTION_DETAIL.md) to each.
- Build the visible UI, interaction states, and motion for this film. Reuse neutral drawing, projection, clipping, timing, and typography helpers. Reuse appropriate user-supplied or licensed material when its subject and art treatment fit the shot.
- Match the reference through the materials and typography. In the supplied study, dense engraving, charcoal contours, warm gray stock, burnt-orange ink, compact serif notes, and slightly tilted date tiles do most of the visual work. Give layers distinct edges and shadows. Decide which of those treatments fit the supplied reference and the setting.
- Present evidence in a readable order. Let a mark, diagram, or interface change show cause and effect. A close-up reveals the evidence. A pullback can show its relationship to the larger picture. Hold finished text or graphics long enough to read.
- Tie sound to the marks, cuts, and actions in the film. Leave room for supplied voice-over.

### Review the sequence

For every visual device in the selected reference, record when it enters, what drives it, what stays registered through the camera move, and how it clears or resolves. Walk each comparable event in the live cut against the reference. Decide which devices fit the script and record that choice in the shot plan.

In *Why Greenwich?*, orange ink rises inside Great Britain’s coastline, drains during the pullback, returns along the meridian edge, and settles into the island outline. The route carries a moving document marker into a circled destination. The final east and west arrows lead into the letter-tile result. These are treatments for that story. For interface-driven stories, make the color follow the relevant control or measurement and verify those states the same way.

Open **Studio → Main Styles → Vox** to switch between the studies.

| Study | What its story needs |
| --- | --- |
| Two of Three | A transfer list, a file count, a byte diagram, and a purpose-built status readout |
| Why Greenwich? | Verified geography, competing starting lines, a shipping-chart comparison, and a conference note |
| The Spare Key · Pixel People | Two characters find and transfer a key. Close-ups of the log use a small pixel portrait that updates with the current holder. |

Choose Pixel People when a gesture, decision, exchange, or reaction helps explain the beat. Build the characters’ silhouettes, wardrobes, and poses for the film. When a sprite handles a prop, anchor the prop to its hand and show the exact contact or transfer. Cut to diagrams, documents, or graphics when they carry the next beat.

Scale each character to its role in the shot. A small sprite inside a card can identify the person named in a record, explain who is at a place on a map, or show who takes the next step. Keep it beside the relevant name, pin, or state. Check it at delivery size and give the larger frame to the character when the viewer needs to read their physical action. Use either scale wherever the story calls for it, including the other Vox studies.

Create a portrait starter with `node scripts/new-film.mjs <films-directory> <slug> shorts vox`. Use `vox-greenwich` for the geography study or `vox-people` for Pixel People. Replace the demo’s subjects, timing, UI, and cue sheet for the new film.

The geography study uses [Natural Earth 1:110m land](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/) and [1:50m land](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) for the Great Britain and Ireland coastlines. Both are [public domain](https://www.naturalearthdata.com/about/terms-of-use/). The storyboard draws from [Royal Museums Greenwich](https://www.rmg.co.uk/stories/time/what-prime-meridian-why-it-greenwich) and the [official conference report](https://www.govinfo.gov/content/pkg/SERIALSET-02263_00_00-025-0073-0000/pdf/SERIALSET-02263_00_00-025-0073-0000.pdf#page=1). City longitudes in the closing frame are rounded to whole degrees.

## Additional native studies

Studio includes six editable studies: Lighthouse Signals (collage), Paper That Remembers Light (cyanotype), Up the Hill (funicular), Two of Three (interface and data), Why Greenwich? (geography) and The Spare Key (pixel people).
