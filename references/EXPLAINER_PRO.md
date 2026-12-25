# Explainer Pro

A 9:16, object-led explainer Main Style. Open **Studio → Styles → Main Styles → Explainer Pro** and use the study selector to compare thirteen original live previews. They use authored art and Foley, not embedded reference clips.

| Study | Length | What it tests |
| --- | ---: | --- |
| **Inside a Vacuum Flask** | 44.67 s | Physical cutaway and documented comparison |
| **How a Zipper Locks** | 27.40 s | Fabric and metal detail, moving parts, and reversal |
| **The Coin That Reappears** | 31.23 s | Locked viewpoint, physical demonstration, ray diagram and side-by-side proof |
| **The Draft Under the Door** | 19.80 s | Character-led investigation, practical test and a physical cutaway |
| **One Clap, Two Sounds** | 21.97 s | Character reaction, acoustic foley and matching waveform traces |
| **The Backpack That Pulls Back** | 20.17 s | Body acting, changing leverage and a matched-distance comparison |
| **Two Pendulums** | 27.00 s | Clockwork macro, controlled motion and a timing chart |
| **The Shadow That Grows** | 27.00 s | Practical shadow theater and geometry-driven proof |
| **Where the Checkout Belt Goes** | 20.90 s | Checkout lane, overhead groceries and a moving underside cutaway |
| **Where the Splash Goes** | 23.10 s | Kitchen sink, side impact and a counter-level contact test |
| **The Phone That Goes Dark** | 24.60 s | Lamp-lit desk, rotating lens and a matched-view test |
| **Why the Nightstand Buzzes** | 23.10 s | Nighttime bedroom, physical phone contact and a motor cutaway |
| **What a Lower Bike Gear Changes** | 23.60 s | Tracking cycling scene, drivetrain macro and matched distance |

Start a film with:

```
node scripts/new-film.mjs "<films folder>" my-film shorts explainer-pro
```

The starter is a reusable example, not finished footage for another script. Replace its story, beats, drawings and sound cues with the film's own. The study uses authored explanatory text. On a voiced film, use the user's recording and timed words, not a generated narration. Turn off the study text and use standard VideoHub captions only when requested.

## Reference-backed direction

- **Open on the physical action.** Start with a recognizable action and the actual causal object. Introduce the person or room only where it changes how the viewer reads the object. Progress through setup, contact, result and proof. An animated overlay cannot substitute for a missing action.
- **Keep the world's scale consistent.** Establish the prop in a location, cut or match into the part that changed, follow it inside, and return to the original object in its changed state. Macro views must keep a recognizably related silhouette, material or detail. Use an overhead, profile or reverse when it reveals new information. No blind close crops.
- **Light the object, not the whole frame.** Use a dark, independent background and soft localized key. Separate material highlights from actual emission. Use seams, rim thickness, threads, brushed grain, contact shadow and worn edges only where the shot can resolve them. Keep full-frame backgrounds charcoal or softly lit dark. Physical paper or a display may appear as a prop; do not switch to a pale blank background for a comparison. Keep characters anatomically sound, hands attached with readable contact, and the outfit consistent within the same action.
- **Animate mechanisms and consequences.** Map the pull, lift, twist, contact, panel state, flow, or feedback to named frames. Hold for the result. Use eased reframes to point, physical match cuts to follow the same thing, and hard cuts to change scale or viewpoint. Don't run an idle push, floating particles, or the same gesture under every sentence.
- **Keep effects anchored.** A field follows its source, a ripple starts at contact, a diagram opens at the real part, a graph dot agrees with the physical scene. Match texture and color to the specific object. Reserve glow and motion blur for a justified reveal.
- **Make information legible on a phone.** In a study, keep brief phrases near the upper fifth; a single blue focus mark may emphasize the changing fact, not become a screen full of boxes. Build proof as a physical scale, clean inline measurement, split view or true scene interface. Show no app UI unless the story needs it. Use one inset only when it adds independent information.
- **Time Foley against the picture.** Layer a light room bed with clearly motivated transients and distinct material sounds. Spot a cup, a thread, a gasket, a switch, or a camera transition where it happens. Do not carpet the edit in clicks or whooshes. Give any user-supplied narration priority and keep music off initially.

## Study and production

Read the [production detail standard](PRODUCTION_DETAIL.md), and [VideoHub workflow](VIDEOHUB_WORKFLOW.md). For each new brief, log each whole-second reference sample and the final visible frame; inspect motion around cuts at finer intervals. Compare framing, materials, pace, convincing contact, readable overlays and sound cue onsets against the intended references at the target aspect. Review the start, midpoint and payoff of each staged action, play the neighboring cuts at speed, revise failures, then replay the same ranges. Never call a look exact merely because the grade and type are similar.

The starter is a procedural 2.5D illustrative study. It demonstrates objects, wall sections, a grip and comparative proof. It is not a tested full-character rig. For a new character-driven film, build and validate the original cast and every contact pose at the actual shot angle.

## Reference timing pass

Using the frame logs, flagged transitions in source 01 at approximately 3.03 and 6.57 s (wide checkout context to the object), source 02 at 2.70 and 4.63 s (close into impact and out to the kitchen), source 04 at 1.50 and 2.27 s (lamp-lit protagonist to object/detail), source 07 at 0.80 and 8.83–9.33 s (screen-to-room and remote insert), and source 10 at 7.80–9.00 s (reaction/detail switches). Source 11 has substantially more sustained side tracking inside its opening, followed by larger state/shot changes around 14.83–15.83 s. Pixel-variance peaks are candidate cut or rapid-move windows, not measured camera velocity. Use them to find the action frame before comparing the visual change.

For the corrected character studies, character-study durations dropped from 26.10/27.40/25.20 s to 19.80/21.97/20.17 s, with the existing action changes preserved and time-dependent Foley remapped. Caption words now use absolute second offsets so a longer explanatory beat does not slow the entrance. The new source-inspired studies use seven beats each, with an opening change around 2.27–2.80 s. Use a hard scale or angle change when the object causes new action; retain tracking when motion itself is the explanation.

### Frame-level motion checks

I checked four stills around selected change points (±2 and ±6 frames) and ran sparse optical flow on the video pixels with a fitted scale/translation. These are **visible feature rates**, not physical camera velocity. Motion blur, props and a changed image can weaken a fit.

| Source passage | Accepted adjacent frame pairs | Median tracked image movement | Result in the new study |
| --- | ---: | ---: | --- |
| 01 store, 2.867–3.000 s | 4/4 | 57 px/frame | Brief push into the checkout detail, then hard changes to overhead and roller views |
| 02 sink, 4.567–4.900 s | 2/10 | Sparse fit; not used as a speed target | Cut around actual spoon impact rather than running a generic camera push |
| 07 bedroom, 0.600–1.033 s | 10/13 | 19.5 px/frame; median local scale factor 0.887 per accepted step | Phone-centered pullback in the first 0.43 s of the move, then a quiet room hold |
| 11 cycle/explainer, 15.633–15.933 s | 7/9 | 0.7 px/frame median, 35.7 px/frame at the 90th percentile | Patient tracking while the rider pedals, then fast reframe to identify the mechanism |

At the source 04 kitchen-to-profile transition only one adjacent pair fit above the threshold, so the exact zoom speed is not claimed. Its visible structure still informs the staged prop close-up and matched return at the desk.

## Character, setting, and camera checks

Follow the [production-detail standard](PRODUCTION_DETAIL.md) and the staged performance approach in [Wojak Pro](WOJAK_PRO.md) and [Vice City Pro](VICE_CITY_PRO.md), adapted to this renderer. Write a gaze target, pose, planted foot or surface contact, and an expression that matches what the character knows **at that point**. Treat blink separately. On these side-profile silhouettes the far eye and eyebrow are fully occluded at every pose. Draw a separate head silhouette for a true three-quarter or front view. Keep the visible eye, lid, eyebrow, and pupil projected together. Do not let a fixed standing silhouette substitute for listening, crouching, bracing, reaching or resting. Match the cuff and full arm to any close-up grip, and move a prop only when it is physically held or mounted.

Use a different action window for each beat. For example, the clap gathers in roughly 0.20 s, lands on the sound, then releases; the head turn to listen lands separately and is held. The polarizer demonstrates one compatible display with a short physical rotation and a stable hold on the result. The bike shot has background overscan for the full yaw/roll range. Inspect the edge at movement extremes, not just the centered still.

Stage location detail in depth: reading lamp/books/water at a nightstand, fitted lock and tape at the draft, a working service door and sill in the hall, benches and marked lockers where a carrier changes a strap. Include practical hardware and contact shadows before adding extra decoration.

### Pick the explanatory treatment per beat

The echo shot earns a matched comparison; it is not a reusable layout. For every other story, first identify the physical before, change and consequence. Follow a mark through a loop, compress a gasket at its real contact point, return a ray from the actual coating, show a depth change from a fixed viewpoint, or let a physical dial keep a shared timebase. Give hands or characters a role only if their action is evidence or moves the story. Avoid duplicated subjects when a single setup, held viewpoint, wipe or active material state makes the point. A measurable scale is appropriate when the question is quantitative. Don't reuse build colors, timing, typography or projection just because a previous shot succeeded.

**Using Explainer Pro inside another Main Style?** Follow the [hybrid rules](HYBRID_EXPLAINER_PRO.md). The story style owns the setting and performance; use short inserts for what it cannot show.


## Cinematic lighting and motion design gate

Apply to every new or revised Explainer Pro film, not only medical stories. The story owns the edit: use the selected reference's measured beats, the actual narration, and the physical action to choose the camera and animation speeds.

- **Cinematic exposure:** use directional soft key light, shaped shadow, local contact shadows, believable highlights, darker surroundings and a restrained soft edge/top falloff (vignette). The subject stays legible in the light pool; shadow and depth should follow the actual light/geometry. Grade the world before compositing captions, labels or Arc overlays. Do not simply add a uniform black filter, over-darken the proof, create a separate background under transparent Arc cards or tint the entire film indiscriminately.
- **Camera choreography:** establish scale, track laterally or make a motivated orbit / three-quarter reframe, push to the detail, then pull back or change viewpoint to show the consequence. Match each move to an actual point of attention, contact or mechanism. For illustrated layered scenes use coherent depth-aware parallax / reprojection, not distorted eyes or duplicated silhouettes; if a true side or reverse view is needed, build that geometry. Use short resolved camera moves and readable proof holds; never repeat a static frontal composition with an idle zoom as a substitute for new information.
- **Animation speed and action:** measure important beats in the reference and check against the supplied narration. For a quick scale handoff, a 0.24–0.40 s motivated cutaway or optical transition is a useful starting range, not a fixed preset. Ease a micro reveal or physical contact over its own brief window (often 0.3–0.75 s), then let the answer register. Longer actions can keep moving while the narration explains them. Vary timing, not merely opacity; retain the existing five-second effective-hold gate. Inspect the exact transition midpoint and both adjacent scenes, not just selected stills.
- **Mechanism animation:** show the material or object changing in place. Examples: track fluid or particles along the actual authored vessel/path without implying measured physiology; show real localized traction and deformation, fabric motion, eyelids/blink or a moving light with the corresponding soft shadow. Build an appropriate origin, contact and result for each beat. Avoid arbitrary floating particles, fake anatomical structures or looping effects disconnected from the explanation.
- **Motion graphics / proof UI:** reveal compact labels at the moment their evidence becomes visible; connect callouts to the actual object, preserve readability and safe caption lanes. Use a restrained reveal, scale or optical match where appropriate, not repeated giant cards, a generic template or animation for its own sake. Keep motion graphics secondary to the subject and native Arc bubble/chart rules unchanged; ordinary captions must not duplicate Arc's spoken bubble.
- **Acceptance:** compare the complete sequence against its reference and script. Verify lighting continuity, actual moving geometry, attachment/contact, animation and camera speeds, dark-to-light contrast, transition boundaries, readable mobile text and original sound timing in the live preview. A static or attractive single frame is not sufficient. Do not change other styles or previously approved films without request.

## Reel editing gate

Apply the [five-second pacing and spoken CTA gate](VIDEOHUB_WORKFLOW.md#short-form-pacing-and-spoken-cta-gate). A repeated gut cross-section or title change is one hold: cut to the actual food, transporter macro, or result in context when the script moves.

## Optional anatomical inserts

Use [Anatomy Assets](ANATOMY_ASSETS.md) only when the scene needs authentic body structures: the static Open Anatomy male/female models and Écorché model support named selection and color overlays; do not replace a character or animated workout rig. Preserve license and credit requirements.
