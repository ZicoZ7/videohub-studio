# Gym Explainer

Gym Explainer is a 720 × 1280, 30 fps WebGL production style for exercise comparisons. Use a warm cream field (#eee1c6), paper (#fff2d8), matte grayscale athletes, graphite primary equipment, and gray support structures. Ink (#26323b) and slate (#56636c) carry instructional labels. Trace the primary movement in rust (#b74d2f), then use ochre (#d29a3b) only for a distinct second comparison.

## Motion, framing, and contact

Start with a wide shot that explains the setup. Then cut to the grip, support surface, or moving load that explains why the motion changes. Lock the camera during an individual rep. Observe both endpoints and the movement between them. The hands and the bar must stay attached; the pull-up bar, bench, feet, and machine frames must not drift. Keep labels anchored to their mechanism and clear of the face or moving weights. At 720 pixels wide, target 26-pixel or larger text and 5-8-pixel guides. Do not add a second subtitle layer to explain the same action.

## Bodies, clothing, and hair

Keep the neck, shoulders, wrists, hips, and knees continuous through the exercise. Distinguish the broad pectoral plane, abdominal wall, waist taper, and silhouettes without separating muscle masses into floating forms. Preserve the narrower female waist and fitted waistband together rather than thinning just the body; verify seated, rear, and side views. Dark elastic is the default. Male shorts may use black, blue, orange, red, or dark green. The female athletic top and shorts share those colors and also support pink. The cast is bald by default. Pass `hair: true` when dressing the actor or use the gallery selector for a short male crop or a swept female bun.

Use [OpenStax anatomy](https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs) and [CT measurements of cylindrical grips](https://pubmed.ncbi.nlm.nih.gov/30723529/) for general structure. Keep model poses and timeline readouts faithful to the scene, not borrowed claims.

## Build and review

Start with the [reusable WebGL study gallery](../templates/styles/gym-explainer/webgl/README.md). It ships with five independent, locally playable exercise studies, model data, rigs, and equipment code. Review the preview live; only start a full render when the user asks. Keep third-party examples, narration, footage, wordmarks, and watermarks out of generated projects unless you have authorization to use them. This visual style is not a fitness instruction or safety guide.
