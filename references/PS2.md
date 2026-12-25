# PS2

Retro 3D cutscenes and location montages. Use an authorized reference clip when staging. This is a Main Style, not a grading filter, not a generic low-poly template, and not a mandate to remake any meme, character, or location.

## Pick a mode before blocking

- **Location montage:** start with a location the viewer recognizes by its silhouette and material detail; then enter it through back-follow, object/vehicle POV, public interior, and a reason to end on a person or a wide. Most source edits are about two seconds; budget roughly 1.5–2.5 s for clean single actions, until the viewer has seen the result. Follow travel direction across cuts and show street/vehicle/window parallax as separate layers.
- **Dialogue:** establish both performers and their handedness before shot/reverse. Keep cameras on the same side of the eyeline. Use 2–4 s holds when a reaction earns them. Directional eye movement, one supported shoulder gesture or a held prop, short blink, jaw closing before the reverse. Keep an intentional hold after a punch line, not a blanket motion-less wait. Reference 7 is 4:3; default to the requested delivery aspect and reframe, do not stretch the art.
- **Follow, POV and high-angle are not zoom presets.** Follow advances with the actor; POV has independent far, mid and near movement; a held reverse uses a fixed optical field with only a subtle translation if motivated. Average apparent frame motion in the references is small outside tracking. The study uses 42–49° vertical field of view as working values, not a claim about original lenses.

## Look build

- Start with proportionate human topology: about 7–8 head heights, visible cheek/jaw/nose contours, narrow eyes with shaded lids, aligned shoulder/elbow/wrist chains, length-preserving knee IK, weighted soles and consistent near/far handedness. Keep the far eye behind the nose in profile. Treat face and hair shape, skin shade, wardrobe cuts, and handheld items as independent character parts.
- Build separate rooms or streets around the script. Keep near framing, readable middle action and a distance silhouette. Seats, poles, handlebars, signs, wire bundles, wheel wells, tile seams and cushions need actual silhouette or height where the camera can see it. For materials use restrained painted variation; brick, cloth, painted metal and asphalt should not share the same noise pattern. Older texture filtering softens details, not geometry.
- Set an authored practical palette: warm kiosk lamps over saturated cool evening; low floor bounce and sliding street light in transit; warm sunset with softened violet-blue distance. Match local illumination to surfaces. Wetness has directional highlights and contact effects, not a full-screen glow. Distant haze is smaller and softer; no giant fake rays or lens dirt. No PS1 geometry wobble, CRT lines, modern 4K glossy plastic, chunky toon head, or hard pixel filter by default.
- Put narration on the user's recorded voice, never synthesize or lift voice/music from the examples. UI and motion graphics only when the story needs actual game UI; no book-like chapter numbers, extra headers or decorative separators. Captions off by default. No added opening slogan unless the user requests one.

## Wide-shot and exterior-light gate

- Distance changes which details read, not whether buildings have detail. Compose a supported foreground, a mid-distance block with reading-scale facade rhythms and streets, and a far silhouette with specific roof profiles and spaced landmarks. Use filtered age-appropriate facade textures for recesses and bands, with real sides, roof setbacks, and parallax. Remove micro-detail that shimmers, not window rhythm or the silhouette. Fading color and contrast should track distance; never replace the second row with blank cuboids and isolated glowing dots.
- Match the reference at the actual frame size. Ref 4 separates the distant built skyline from the waterfront through shape and atmospheric bands. Ref 8 ties the warm horizon to low directional light, ground shadows and the car. The sky and sun must share the scene's light direction, and the light must have a visible surface consequence (edge light, directional cast shadow, reflected color). A big flat solar circle or global orange wash does not pass. For dusk, prefer afterglow and local lamps over an exposed sun disk.
- Check the beginning, middle and end of every changed wide angle for ground support, depth, haze, shadow direction and texture flicker. Check the reverse angle and original aspect too; do not infer a wide look from one close-up or a tight crop.

- **No artificial sunset backlight.** Do not use a plain pink/orange gradient or a bright radial halo behind the cast as the shot's background. An environment can be warm, but use a visible horizon with meaningful depth layers, restrained off-axis light, and shadows and bounce that agree with the set. Do not center a sun disk behind the head to fake separation.
- **Vehicle interiors must be built, not implied with a hole in a box.** A seated shot requires a seat cushion and backrest, a complete cabin boundary with a real door aperture, and foot placement. Give the hips, thighs, elbows and doors clearance at every pose. Show enough of the seat, doorway and vehicle body to read the interaction; check front and side before choosing the final crop. Reject clipped bodywork or limbs that look stuck in the car.

## Reusable implementation

**Default character source: Microsoft Rocketbox.** Use the locally bundled MIT Rocketbox GLBs for both the leads and extras. Choose a ready-made wardrobe for the setting: coats and long sleeves for winter, casual or sport outdoors, suits only where they fit. Clothing, body, fingers and face come from the same approved asset; no 3D Film/Sam face swaps, scratch heads, or old trial body parts in production. The bundle pins the local GLB conversion and carries the publisher license and credits. Use Rocketbox's Low detail level for PS2, including close-ups; it keeps the face shapes and skeleton with a fit-for-era mesh. Do not switch 3D Film Pro to Low by changing the shared avatar source.

- rocketbox-ps2.mjs: named actor profiles, native body clips, face shapes, and deterministic sampling. Scene-specific cup or cue targets use the existing Rocketbox joints: aim the forearm and wrist separately and verify palm and prop contact across the action.
- world.mjs: original wet street with walk-up kiosk, articulated tram interior, hillside stop, sedan, layered skyline and atmosphere. Preserve the PS2 materials and locations when changing the cast.
- scene.mjs and location-studies.mjs: original shot grammar and blocking, deterministic rendering into one VideoHub canvas. Await preparePS2Cast at entry before calling the synchronous frame renderer.
- sound.mjs: original rain, steps, rail and outside ambience; no dialogue or music.

Studio studies: **Last Tram** (9:16, 18.6 s) and **At the Terminus** (4:3, 12 s). The latter demonstrates silent conversation coverage: hold the eye line and a prop through the reverses. Both are working studies, not imposed story templates. Use the same scene output contract for future films: replace the study's blocking/cuts with the timed user story, retain the style primitives, and do not export until the owner requests a render.

Run `node scripts/build-ps2.mjs` from the workspace to rebuild the browser bundle and guide after source edits. The script uses the workspace Remotion install's esbuild and Three.js; playback itself needs no CDN or additional install. The original footage remains outside the distributable files.

Before handoff: compare real foreground actions, aligned front/profile closeups, wheels in three-quarter view, and near/mid/far set layers directly against the references at comparable scale. Occupancy, lighting and prop placement must add up to a place people actually use, not decorative clutter. Verify every cut's two adjacent frames, foot-ground and prop contacts, absence of a second eye in profile, camera visibility at both ends, and that looking again at the same time draws the same picture. Compare state changes to reference evidence and record adjustments. If the content discusses health or product claims, its script and actual feature rules still apply.

## Extended location studies (9:16)

- **Winter Crossing (34.4 s)**: refs 2 and 5. Original snow-covered river crossing with clock tower and ironwork, warm bridge kiosk, and tiled vaulted station with a moving carriage. The bridge lights, tower silhouette, snow, platform lamps and carriage pass are staged separately; the city and architecture are fictional.
- **Coast After Hours (34.1 s)**: refs 4 and 6. Original clifftop road with continuous contour, wheel follow and opposing traffic; a low billiards POV and physical cue/ball movement; a warm terrace above a blue-hour waterfront with a moving skiff, wake, and lit buildings.
- Local side-by-side stills label each supplied reference number/time and its matching recreation. The reference clips and sampled images stay local, outside the shipped style. Neither study contains reference footage, dialogue, music or added chapter text.
- Rebuild these standalone Live previews with `node scripts/build-ps2.mjs` then `node scripts/build-ps2-location-films.mjs`. Keep the original Last Tram and At the Terminus studies available in Studio.
### Blocking and performance checks

- Build banks, piers and support surfaces as actual geometry before placing waterfront buildings or pedestrians. Author a clearance strip between circulation and fixed props, not just a clean-looking middle frame. Reject trees in walk lanes and camera paths.
- Keep the native hand mesh and finger hierarchy. Drive the forearm, palm roll, finger pose, and prop anchor separately. When both hands warm the cup, reference the same socket. Verify both wrists in front and side views at rest, mid-stride, and during grip changes.
- Use speed-based stance/swing timing, paired feet, waist/garment overlap, and long continuous sleeves. Blend a walk into a halt, then choose a driven pose and expression. Gaze changes, shoulder leads, gestures, weight shifts, and blinks are separate controls. For a supported action like billiards, set wrist targets in world space and inspect them beside the prop and the camera path.
- For both extended studies, run scripts/qa-ps2-performance.cjs and read its five samples per shot in order. Every frame is evaluated for playback and exposure, but visual contact and clipping require review of the frame samples and nearby motion. An error-free player or a good-looking midpoint is not enough.
## Archived character tests
Early custom/Sam-based character tests are not part of the default style. Use the approved Rocketbox cast instead.

## Reference-matched staging

When asked to rebuild a source clip, matching timing alone does not count as matching a shot. At equivalent source and recreation frames, line up eye height and head size, body crop, horizon or floor, eyeline, and the main prop's position. Compare a few frames through the move: foreground parallax separates a tracking move from a zoom, and silhouette changes expose a bad camera angle. Set lens and camera height before moving props to compensate. Build the visible set landmarks that explain where the action takes place, then check pelvis, feet, shoulders, wrist, and prop contact again from the actual final view. Keep a same-time source comparison for each cut.

## Close prop and face checks

- Low detail is for the whole shot, not a pass for unfinished foreground props. Give featured vehicles readable fenders and wheel wells, inset glass, meaningful panel breaks and contact shadows. Match the period silhouette and filtered painted surfaces to the reference and surrounding set.
- Decide exactly what supports each handheld item before animating: fingers on the handle, palm under a bowl, or a visible resting surface. Keyframe the hand and object together at pickup, hold and release. Reject a gap or penetration from either the audience view or a profile check; an anchor near the wrist is not contact.
- Inspect the full expression range at the shot's actual crop. Hair must not read as eyewear or occlude both eyes unless the reference calls for it. When eyewear is needed, fit it at the bridge and temples and keep it attached to the head through turns. Review in motion and compare matched source frames before delivery.

## Optional anatomical inserts

Use [Anatomy Assets](ANATOMY_ASSETS.md) only when the scene needs authentic body structures: the static Open Anatomy male/female models and Écorché model support named selection and color overlays; do not replace a character or animated workout rig. Preserve license and credit requirements.
