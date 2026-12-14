# Glass Edit

Glass Edit is the Main Style for product launches, software walkthroughs and tech explainers on YouTube and X. Build the edit around a visible input, an intentional action and a result the viewer can verify. Use original product art, layouts, type and transitions.

| Beat | Starting target | Picture |
| --- | --- | --- |
| Hook | 0.8–2.5 s | Show the benefit or problem with a short headline, one hero and a quiet stage. |
| Setup and action | 2–5 s per interaction | Establish the starting state, frame the relevant control, show the click or decision and let the new state settle. |
| Proof | 1.5–4 s per result | Keep comparable states on a common scale. Use a populated UI, a before/after pair, a chart or real product footage. |
| End | 1.5–3.5 s | Clear the stage and hold one mark or action the viewer can read. |

Repeat action and proof where the story needs them. Time voiced work to the supplied script and recording and prioritize speech clarity. Start with captions and music off. Use short claims and functional interface labels. Spot a click or a soft panel sound where it clarifies a change.

## Art direction

- **Color.** Start with warm white, charcoal, and one restrained accent. Use the accent for the active control, selected state, or result. Keep skin, paper, metal, and photography in their natural material colors.
- **Materials.** Use clean fills for diagrams and UI. Put texture on the surface that creates it, such as brushed metal, printed packaging, or paper. Use a faint rim and contact shadow for an optical surface, with a stronger opaque backing wherever copy needs contrast.
- **Type.** Use one sharp sans-serif with a clear hierarchy and consistent weights. Keep titles to one or two balanced lines. Align UI text and avoid visually compensating for long copy with tiny type.
- **Framing.** Give the viewer one primary object and reserve a consistent title area. Use a flat UI or diagram for workflow. Use perspective where seeing the physical product or a real change of viewpoint helps the viewer. Keep the full device silhouette readable and size it against the copy at the delivery aspect.
- **UI.** Design the visible interface and the motion logic around this film’s product, story and visual language. For a new film, author its own UI. Reuse only neutral helpers such as paths, clipping, typography, interpolation and camera projection.
- **Finish-only revisions.** Keep the established shot order, timing, UI states, copy, layout, and framing. Make the requested material, color, light, and surface changes on those same shots.
- **Display lettering.** Keep one ink color per word, with texture and lighting clipped to the glyphs. Use a clean entrance and a sharp hold. In control shots, leave clearance between the label and the moving control at every frame, and show the control changing state before the result appears.

## Motion

Make the action and its result the most visible motion. Use short, eased entrances and keep text still while it is being read. Preserve a shared edge or alignment across cuts. Let one visual event carry a transition, such as a cursor activating a control or a row becoming selected. Review the frame where the move starts, the frame where it lands, and the full hold at delivery size.

Give each move a speed profile that fits its job. Decelerate quickly when text or cards enter. Accelerate a departing element toward its exit. Ease both ends of a camera or layout move that the viewer needs to follow. A wipe should move one edge across the canvas and cover the frame by the cut. Time control feedback to the click and let its result follow. Use shot-local times so scrubbing and export show the same motion. See [Apple's Motion guidance](https://developer.apple.com/design/human-interface-guidelines/motion) and [Adobe's keyframe speed guidance](https://helpx.adobe.com/after-effects/desktop/animate-in-after-effects/speed-between-keyframes/speed.html).

| Format | Use |
| --- | --- |
| Clean launch | Full-bleed product animation with restrained copy and a deliberate end card. |
| Workflow explainer | A prompt, control or file starts the visual sequence. Show the work and a visible result. |
| Social proof wrapper | Open on a presenter or physical device, cut in for legible proof and return to the presenter for the close. |
| Sketch-to-result | Pair a simple sketch with the equivalent moving state. Align each pair to the same beat. |

## In Studio

Open **Styles → Main Styles → Glass Edit** to switch between the two synchronized motion studies.

| Study | Frames at 30 fps | Picture and sound |
| --- | ---: | --- |
| Daymark launch | 1,339 | Kinetic color opening, handset reveal, layered campaign artwork, a cycling dashboard, and a reach chart. |
| Draftline workflow | 1,248 | Coral and lavender scenes, a glass prompt and keyboard, a rising response, and the timed drafting and source-check workflow. |

Both samples use code-built assets, their own interface artwork, and original sound cues. The finish uses lower saturation, lighter grain, neutral contact shadows, and detail placed on the glass, metal, and printed surfaces.

Start a new landscape project with `scripts/new-film.mjs "<films>" <slug> youtube glass-edit`. Use `shorts glass-edit-workflow` for the portrait study. The starter writes the original sample mix to `public/audio/mix.wav` for review and export. Replace its product material and soundtrack when adapting it to a new film. In a voiced deliverable use the user’s timing and recording and mix the cues underneath.

For a new film, use the public timing, framing, motion, and audio rules above and the bundled editable motion studies. The internal study of private reference videos is not a required input. If the user supplies a reference, compare timing, color, motion, and audio at matching timecodes, including the half-second intervals leading into and out of each cut.
