# Wojak Pro

Use the authored procedural 3D wardrobe, character rigs, animals, poses, props, and sets. The Community template is editable source; it needs no screenshot-backed textures or original reference art.

- **Start:** From the packaged creator folder, run `node scripts/new-film.mjs "<films folder>" my-film youtube wojak-pro` with VideoHub's private Node runtime. Choose `reels` or `shorts` for portrait. Inside the generated film, run `npm ci` and `npm run preview`.
- **Cast:** In Studio, open **Cast & poses → Wojak Pro**. Pick an expression, outfit, view and pose. Walk and run are distinct motions; check ground contact, forearm space and held objects for the selected camera. Use close-up for the emotion and exertion controls. Emotion intensity and exertion are separate in both the UI and shot settings.
- **Sets:** Under **3D sets & sound → Wojak Pro**, browse the native 3D Study, weather and lighting examples. Use `set: "study3d"` to start with the room, `backgroundMode: "room"` for a physical background, or `backgroundMode: "bold"` for a clean explainer. Use `background` to choose a solid color. Place physical props where their use and support surface can be checked.
- **Shot controls:** Set each actor's `yaw` in radians. Use timestamped `emotionCues` / `exertionCues` with `{at, value}` to vary values between 0 and 1. Keep voice and scene-specific cues in the writable film project. Use user-supplied voice instead of synthesizing or borrowing recordings.
- **Review:** Check silhouette, hand and foot contacts, occlusion, browser and delivery aspect before exporting. Study any reference the user is allowed to supply at one-second intervals and record the measurements; use them to guide the work, not to copy an image or a shot.

Continue with [Wojak Basic](WOJAK.md) for general staging, [the production workflow](VIDEOHUB_WORKFLOW.md) and [the shot detail standard](PRODUCTION_DETAIL.md).
