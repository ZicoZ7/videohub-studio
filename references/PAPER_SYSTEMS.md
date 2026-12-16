# Paper Systems

Printed board-game pieces that explain how a system changes. The 60-second **Market Loop** is the showcase. The style is about cause and effect, not the presenter or the topic of the reference. This original public showcase uses Canvas2D artwork, a single built-in sample subtitle track and synthesized Foley; it does not include private reference footage, recordings or sound mixes.

## Required camera and motion-graphics pass

**Make connected shots feel uncut.** When a camera move takes the viewer into the next scene, start the move in the old framing and land it in the new one. Carry the same visual anchor, screen position, direction, and speed through the handoff. Reveal the new artwork during the move, not after the camera stops. A hidden cut is fine; a reset, a separate decorative wipe, or a zoom out just to zoom back in is not. Use a visible cut when it intentionally marks a new place, time, or idea, or when matching a reference that calls for it.

Match the reference camera beat by beat. Before building, mark when each hold, cut, push-in, pullback, and angle change starts and lands, and what stays in frame. Recreate the timing, direction, and strength of each move in the paper scene. Track focus moves separately from the world camera. If the reference changes the visual treatment, remake that change: zoom into the specific object, dim or mask the surroundings, reveal detail in the lens or cutaway, switch to the split comparison or diagram, then return or pull back at the matching beat. A uniform scale on the whole frame, animated props alone, or a hard cut without the reference’s reveal does not count. If the video holds the background still and zooms a lens or one object, keep the background still too. Match the transition itself (mask, wipe, fold, cut, or match cut), not just the before and after frames. Compare the reference and preview at the start, peak, and end of each move. Keep the subject and key labels readable, with the single subtitle track outside the camera.

**Without a video reference:** Build the camera pass from the story beats. Ask what the viewer needs to notice next that the current composition cannot show. If it matters, choose the smallest move that reveals it: a local push into a detail, a pullback for context, or a transition into a cutaway, diagram, or split view. Start on the cue, land on the reveal, then hold long enough to read it. If nothing new needs revealing, hold the shot. Never add a zoom just because there is no reference.

**Comparisons and examples:** Use a focus move when it makes the difference easier to see. Start wide enough to show the common setup, then show the two cases in a split view, matched cut, or matched close-ups. Keep angle, scale, and timing equal unless one is the thing being compared. Change only the variable you mean to show and hold the result long enough to compare.

- **Wet hair vs. dried first:** Push into the damp spot while the room holds still, then open the frame into two equally sized pillow views and hold them together.

- **Near vs. far from a pivot:** Focus on the hook, then pull back to show both distances on the same scale. The longer lever arm should explain the difference, not a bigger zoom.

- **Rope vs. straight bar:** Cut to the same point in each rep at the same magnification. Let the viewer see the difference in wrist position without moving the camera again.

- Use warm oatmeal paper, slightly mottled ink, cream cards, rust, mustard and a restrained blue-gray. Carry fine grain through objects and lettering. Use small contact shadows, no glossy 3D.
- Make each role identifiable in a thumbnail. Workers have simple rust and pink tokens; the owner has different skin and a hat and jacket; the robot has a blue-gray body and lit eyes.
- Use stitched labels, ledgers, dashed matrices and filled or empty tokens to show real state. Never add a panel that repeats an action without clarifying it.
- Animate props into place in about seven frames at 30 fps. Stagger coin arrivals 52–66 ms, draw a path in about 0.29 s, and build a dense grid in about 0.57 s. Keep the motion short and let the final numbers hold.
- Use one subtitle track and keep it in screen space, outside the animated camera. No added page headers. Time camera moves to the source rather than adding a constant drift.
## Palette

Only Orange (default) and Sky Blue are selectable. Use the same oatmeal stock, cream cards, brown ink, character identities and grain. Keep the main awnings, tags and arrows in the primary color. In the closing order story, Orange uses muted olive on the label-shop worker, order slip, printer and cart and ochre on the crates. Sky Blue uses terracotta and soft mustard for those roles. These supporting colors are part of each palette, not separate presets. The preview accepts ?palette=sky-blue; Studio → Styles → Paper Systems has the same selector.

The story continues after 0:45: the owner orders labels, the neighboring shop packs and delivers, and the receipt tracks the three-coin sale. Keep prop movement tied to actions. Size captions for their full phrase before revealing words; preserve ledger value gutters and card padding.

## Reuse and review

The bundled Market Loop files expose a deterministic renderOut(seconds) entry point and scene markers. Use the paper drawing helpers for a new film, not the existing example story or captions. Build a fresh edit map from the user’s narration and any reference they provide. Keep the selected palette consistent across a connected move and check the real output at phone size with captions on.

Read the [shared camera and edit guide](CAMERA_AND_EDIT_DIRECTION.md) and the [production acceptance rules](PRODUCTION_DETAIL.md) before building.
