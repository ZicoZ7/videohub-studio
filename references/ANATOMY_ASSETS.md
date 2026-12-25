# Optional Anatomy Assets (Dec 25)

Use this shared library only when a particular story calls for anatomy: an internal eye or brain insert in a sleep explainer, an isolated bone or joint in an injury/mechanics story, or a muscle-specific explanation. It is **not a Main Style and not a replacement cast**. Explainer Pro, Diagram Motion, 3D Film, 3D Film Pro, PS2, Paper Systems and other styles retain their original art direction, normal person, wardrobe, set, narration and motion. Adapt framing, lighting, surface colors and transition to the chosen style. Do not add a body/anatomy shot just because it exists.

## Source selection

| Library | Best use | License and technical scope |
|---|---|---|
| Human Muscle Rig 1.1.1 | Gym Explainer 3D Pro: animated whole-body training, individual muscle targeting; male default and female selectable | [Official pinned release](https://github.com/robin38n/human-muscle-rig/releases/tag/v1.1.1). Model assets CC BY 4.0; repository code MIT. Native skeleton, palette, clips and body-specific setup data. |
| Écorché | Detailed named adult-male musculoskeletal parts, isolated skeleton, muscles or anatomical comparison | [Source](https://github.com/Charleeh/ecorche), CC BY-SA 4.0. Static model, not a pose rig. Retain attribution and ShareAlike for adapted asset data. |
| Open Anatomy 3D | Male/female organs, eyes, brain, bones, muscles and other named body systems | [Source](https://github.com/MervinR07/open-anatomy-3d), models CC BY 4.0; code MIT. Static model at anatomical rest pose, not a motion rig. |

Read the actual library-local pinned provenance and notices before copying assets into a film. Preserve credit and model version in film-local credits. Do not redistribute licensed model files without complying with attribution and any applicable ShareAlike terms; no vendor/demo footage required. The BodyParts3D source license was verified from the [official archive](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html).

## Rendering and edit rules

- Open Anatomy uses the official per-structure catalog colors by default (e.g. muted rose brain, deeper rose brainstem, ivory eyes), with matte non-metallic organ materials. Neutral isolation remains optional; this does not change the established Gym or PS2 muscle-highlight palette.

- For Gym Explainer 3D Pro, select real muscle groups/structures by ID, maintain white/gray anatomy with the existing saturated RED highlight range. Graded darker/brighter red is allowed; no yellow secondary-muscle scheme, full-body tint, red clothing, pale pink blobs or floating circles. Keep nearby muscles gray unless the current cue calls for them. The anatomical model is not an instruction to change existing PS2/Gym Basic casts.
- For a story cutaway, isolate actual named parts or systems, position the model as a true 3D insert near the existing character or prop, and use lighting/camera as appropriate. A static model may be rigidly rotated, camera-orbited, isolated, exploded for explanation or composited into Canvas2D; do not pretend it has a deformable muscle/eye animation rig or simulate a physiological effect unsupported by narration.
- For Diagram Motion, project or render the chosen 3D model to an offscreen image/canvas and composite it into the existing Vector/Canvas2D drawing, matching composition and tone rather than replacing the cartoon presenter.
- In PS2, 3D Film and 3D Film Pro, keep the style's native characters and locations. Anatomical detail can be a separate explanatory insert, anchored overlay or short camera transition based on the story. Restore the normal scene afterward.
- Use actual data for anatomical names, preserve occlusion and spatial relationships. Never substitute an unverified structure, use unreviewed clinical claims, or state that visualized muscle recruitment is a measurement. Highlight only what the narrative and reference support. For unfamiliar medical explanations, verify with authoritative anatomy sources.
- Match normal film timing, caption-safe lower 31%, and preview QA. Verify actual animation, contacts and camera rather than trusting source screenshots; different body proportions require body-specific motion and equipment. Existing films remain unchanged unless specifically revised.

## Studio
Gym Explainer opens 3D Pro by default, with 3D Basic and its previous five full studies still selectable. Open Explainer Pro or Diagram Motion and choose **Optional Anatomy Assets** in the study selector for the shared anatomy demonstrations. The anatomy asset directory and module are independent of those base styles and reusable from any film. Use the corresponding local API and actual catalog instead of guessing file or structure names.

## Local integration

- [Gym Pro API and motion/credit documentation](../templates/styles/gym-explainer/pro/README.md): createGymProRig, createGymProScene, eight original motion clips, sex-specific equipment and actual highlight groups.
- [Shared anatomical API and pinned model catalog](../templates/styles/anatomy-assets/SOURCES.md): createAnatomyAsset, createAnatomyRenderer, real named structures, Canvas2D and Three.js integration. Three.js and meshoptimizer license files are retained in the asset library.
