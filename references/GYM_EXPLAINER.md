# Gym Explainer

Use Studio → Styles → Gym Explainer, or open the [standalone WebGL gallery instructions](../templates/styles/gym-explainer/webgl/README.md). The five original studies cover cable ratios and attachments, bench comparison, seated curl versus Nordic, pull-up range, and seated versus standing dumbbell press.

## Look and movement

Use a 720 × 1280 portrait canvas at 30 fps: warm cream stage, matte grayscale athletic figures, near-black weights, graphite and gray supports. Black wardrobe is the default; blue, orange, red and dark green are available, with pink also available for women. Keep the exercise anatomy, approved clothing shape, moving equipment and contact points readable. Use the optional Bald / Hair selector for a short crop or bun. No logos, wordmarks, promotional CTA, decorative chapter overlays, or baked-in subtitle strips.

Use a stable view through the rep. A closer angle should explain the contact point or the mechanical path, not just vary the shot. Keep grip, soles, bench and pad contact coherent while the load moves. Check the bottom, middle and top of the rep; compare both ends before approving a live preview. Don't infer equipment or performance facts from an illustrative animation.

## Paper Systems graphics

Use the shared `paper-motion.mjs` where practical. Cards settle in about seven frames at 30 fps; reveal rows, meaningful tokens and readouts in the order the motion explains them. Let the completed state hold. Use paper stock, a fine inset stitch, subtle offset shade, painted tabs and distinct measured rows. A dark or rust-filled tag keeps its light text. Avoid generic wipes and decorative movement.

Track a leader to the actual bar, grip, joint or hardware point in scene space. Draw outward over roughly 0.29 seconds and let the label land. Compare like rep phases; any tracked muscle highlight belongs on its visible skinned surface and must respect occlusion. Preserve contrast and phone readability. Keep route labels away from the hand, face and machine contact; leave frame edges clear of any added subtitle UI. Machine views and workout-log inserts are illustrative, not product claims.

## Source and acceptance

The bundled character inputs are described in the [asset provenance](../templates/styles/gym-explainer/webgl/ASSET-PROVENANCE.md). Keep those licenses and attribution intact. The figures, wardrobes, equipment and previews use local files; no Blender installation or network asset download is required. Reference clips, reference voice/music and private proof sheets are not part of this release.

Check the exact gallery or VideoHub live preview before rendering. Spot-check the start, the final timestamp, a contact pose mid-rep, and the fade and settled state of the main comparison graphics. A playable study is not proof of a reference match.

## 3D Pro and 3D Basic
Keep the existing articulated Basic exercise demos. The optional/default 3D Pro library contains both male and female anatomical rigs, with dedicated exercise studies, actual named muscle meshes, gray-neutral bodies and a red-range activation palette. Highlight only the relevant muscle geometry, not floating circles. Selective highlights, equipment, motion, and camera should serve the actual exercise. Do not present a demonstration as measured activation or diagnosis.
Read [3D Pro library and license](../templates/styles/gym-explainer/pro/README.md) for setup, animation, credits and upstream pin. Use optional [Anatomy Assets](ANATOMY_ASSETS.md) for static anatomy inserts when helpful.
