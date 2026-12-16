# Camera and edit direction for every VideoHub style

Apply this to every Main/Alternative Style and any mix of styles. Read the selected style's guide and references as well. This does not change the camera or edit of an existing film unless that film is being revised.

## Shot choice

Start the shot list with what the audience must see happen. Then choose the smallest change in viewpoint, timing or framing that makes it clear. Default to **no automatic movement**. Never repeat a push/pull because a shot needs energy. Zoom is one tool: use it to isolate a reveal or redirect attention, not as idle motion between narration cues. A dolly changes perspective and parallax; a zoom does not. They aren't interchangeable.

- **Establish place or distance:** open wide, or use a sideways move past one real foreground object to reveal the space. Keep foreground, character, and background on distinct depth planes.
- **Follow travel:** match character speed and screen direction with lateral or rear tracking. Follow a prop vertically with tilt/pedestal only when the prop actually rises or drops. Start and stop when the action starts and stops.
- **Reveal a relationship:** pan from a gaze to its target, walk an arc to show the opposite side of an object, or use motivated over-the-shoulder and reverse angles. Keep screen direction or deliberately re-establish it before crossing the action axis.
- **Make contact legible:** lock a tabletop overhead, use a low profile on the contact plane, isolate the object in a cut-in, or stay locked for acting/reaction. Preserve stance, fingers, prop continuity, and room orientation. Don't crop out the part that causes the change.
- **Direct attention inside a frame:** move the actor, object, light or focus instead of the camera. Rack focus only when the viewer has a clear foreground and background subject. Keep the subject sharp at contact.
- **Adjust the sense of time:** play the move normally, hold the result, or use a short replay for a real missed detail. Use a time jump, matched before/after, or established sound bridge when the narration skips time. Do not loop gestures to fill time.

## Cuts and effects

Choose the edit that best tells this beat. A plain cut is often the clearest choice, especially for a new thought, place, time, punchline, or comparison. A normal motivated transition is fine when it communicates a change more clearly. Do not make every handoff look uncut, and do not force a quota of any transition.

**When connected scenes should feel uncut:** Let the camera or motion-graphics move itself take the viewer to the next composition. Carry the same object, point of contact, or direction of attention through the handoff. Match its screen position and the move's direction and speed. Reveal the next artwork while the move is still happening, then settle on what the viewer should read. A hidden cut is fine; a stop, reset, or separate decorative wipe is not. For reference-led work match the reference's editorial choice; for original work choose by the story beat.

Pick from these techniques based on what is actually on screen:

| Need | Editor's choice | What it must preserve |
|---|---|---|
| Keep one action going | Cut on action, match hand/prop position and direction | Same action, speed, and side of frame at the splice |
| Move from story to mechanism | Match a shape, direction, contact point, highlight, or material | Recognizable link into a readable mechanism; a scale change alone is not a reveal |
| Change space or angle invisibly | Let a real doorway, person, sheet, cabinet, or other foreground edge pass in front of the lens | The occluder belongs in the set and has believable motion |
| Connect by feeling or time | Short optical dissolve, light/texture carry, or sound lead/lag | A meaningful tie between outgoing and incoming images; preserve voice timing |
| Emphasize a real impact | Short contact-timed movement, shadow, recoil, or restrained motion trail | Visible cause and result; no screen-wide flash for ordinary actions |

Do not add the same wipe, zoom, shake, or strobe to every cut. Make effects follow the real light, surface, object or impact. The viewer should read the shot even if the effect is muted. Retain the chosen style's look; a cinematic external effect does not excuse off-style art or arbitrary animation. For mixed films, also follow [Hybrid Explainer Pro](HYBRID_EXPLAINER_PRO.md).


## Caption-safe graphics (every style, every shot)

Reserve the **bottom 31% of the actual film picture** for VideoHub CC and its breathing room, even with CC toggled off. This is the picture area, not the player or letterboxing. Keep text, cards, UI, counters, arrows and decorative graphics above that lane. Count the whole graphic, including shadow, strokes, and how far it travels on entry and exit. The set and action can fill the frame; compose in-world screens and other must-read detail above the lane too. Never move, shrink, or turn off captions just to fit a graphic. If an anchored arrow or label would need to cross the lane, reframe the shot, move the graphic, or drop the annotation.

Use the shared `Videohub-main/templates/new-film/caption-safe.mjs` layout helper in new animated films. Before review, play **every shot** with VideoHub CC on at the delivery aspect ratio, not just the reported frame. Check longer or wrapped phrases and the full path of each graphic during entrances, holds, camera moves and exits. A still without captions is not a pass.

## Review in motion

Log each shot's purpose, framing, move or lock, visible change, and reason for the cut. Check adjacent shots at normal playback speed before inspecting stills. If an edit is meant to feel uncut, look for the visual anchor on both sides and check for a jump, stall, or change in speed. If a clean cut reads better, use it. Step through transition starts, midpoint, end, and both neighboring frames. During travel or arc moves, verify feet and props at both ends and in the middle; during overheads verify contact and monitor cropping. Review the whole run for duplicate moves and any effect that lands before or after its cause. Replace repetitive camera moves with a more informative angle, blocking, or a locked hold.
