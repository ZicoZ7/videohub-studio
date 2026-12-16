# Gym Explainer

Gym Explainer is a portrait WebGL style for short exercise comparisons. It combines matte, skinned athletes with black primary weights, gray support structures, a warm cream background, and direct labels on the moving parts.

## Run the five studies

Use Studio if the gallery is installed. For a standalone copy, serve the webgl directory over local HTTP with any static file server. If Python is available, from the repository root:

```sh
python -m http.server 8712 --bind 127.0.0.1 --directory templates/styles/gym-explainer/webgl
```

Open <http://127.0.0.1:8712/>. Choose a study, play or scrub it, and select Bald or Hair. The renderer and models are local; the preview does not download a library, require Blender, sign in, or play narration. Do not double-click the HTML under file:// because browser rules can block module and model loads. A WebGL2-capable browser is required.

| Entry | Study |
| --- | --- |
| bench.html | Bench press comparison |
| cable.html | Cable ratios and attachments |
| nordic.html | Seated curl vs. Nordic |
| pull-up.html | Pull-up range comparison |
| dumbbell-study.html | Seated vs. standing dumbbell press |

Individual HTML pages expose `window.READY`, `window.renderOut(timeInSeconds)`, and a `window.VH_SCENES` array of `{name,t0,t1}`. Use the gallery for playback controls outside VideoHub. The optional `?hair=on` query adds a short crop or swept bun without changing poses. For custom animation, use the head, trunk, and paired limb anchors in the rig modules. Keep joint and prop contacts in scene space. Check the bottom, middle, and top of every rep.

## Anatomy asset sources

The derived JSON files and pinned core MakeHuman inputs are described in [ASSET-PROVENANCE.md](ASSET-PROVENANCE.md). To regenerate the JSON files, run `node templates/styles/gym-explainer/webgl/build-athlete-assets.mjs` from the repo root. Add `--verify` to compare the generated data without changing either file. This uses vendored Three.js and local inputs only. The figures' clothes, hair, shoes, hands, equipment, and scenes use procedural VideoHub code. No MakeHuman application code is bundled.

These are animation studies, not clinical instruction, medical advice, or a workout prescription.

## Paper Systems motion graphics

The exercise videos retain their warm cream sets, existing camera paths and unbranded equipment. Shared helpers in `paper-motion.mjs` animate sewn-inset paper cards, meaningful readouts and tracked mechanical leaders. Leave subtitle space clean; comparison labels stay attached to the object or rep they explain. The reader and phone sequences are illustrations, not claims about a product.

The five durations are approximately 88 seconds (bench), 69 (cable), 74 (Nordic), 55 (pull-up), and 51 (dumbbell). Use the actual gallery timeline; open the study and scrub to check grip/contact, comparison labels, and the settled and final frames.
