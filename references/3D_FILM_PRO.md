# 3D Film Pro

3D Film's location builds, physical props, color, shadows, depth of field, blocking and camera grammar; Microsoft Rocketbox is the only character provider. The original 3D Film remains separately selectable and unchanged. Start with the [3D Film guide](3D_FILM.md) for framing and environment design.

## Start a film

`node scripts/new-film.mjs .video-workspace/films <film-slug> youtube 3d-film-pro`

Change `youtube` to `reels` or `shorts` for 9:16. Stage the provided live study as a scaffold; replace it with your timed shots and recorded voiceover. Match every beat to the script. Never insert chapter headings. Animate a real object in the shot when that tells the story more clearly than a cutaway.

## Cast and wardrobe

Choose the Rocketbox model for the outfit and anatomy. The supplied meshes already carry the outfit, hands, face and proportions needed by that skeleton. No legacy 3D Film body, clothing, poses, cast defaults or motion fallback. Outfit, body and face are authored as a matching set; don't swap limbs or use an unrelated wardrobe overlay.

| Cast IDs | Wardrobe |
|---|---|
| Business_Male_02, Business_Male_03, Business_Male_06 | Suit and office options |
| Business_Female_01, Business_Female_03 | Business options |
| Male_Adult_01, Male_Adult_09, Male_Adult_17, Female_Adult_07 | Everyday options |
| Sports_Male_04, Sports_Female_01 | Sportswear |

The local study bundles these 11 cast entries and both native motion banks. Use another Rocketbox model only after adding its matching asset, bank and metadata to the style and checking it on camera. Outfit swaps between models are not yet supported. The upstream Microsoft Rocketbox assets and native clips are MIT licensed; asset copies include the Microsoft notice and conversion credits.

## Action and expression

- Walk/idle: `idle`, `idle_breathe`, `idle_look_around`, `yawn`, `walk`, `stroll`, `walk_start`, `walk_stop`, `turn_left_90`, `turn_right_90`.
- Acting: `talk`, `listen`, `wave`, `phone_talk`, `phone_text`, `drink`, `newspaper`, `knock_door`, `work_table`.
- Seating: `sit_down_chair`, `sit_chair_idle`, `stand_up_chair`, `sit_down_table`, `sit_table_idle`, `stand_up_table`.
- Face: `expression` selects `calm`, `attentive`, `concerned`, `surprised`, `pleased`, or `skeptical`. `face` may target named native shapes, such as `BrowInnerUp`, `MouthSmileLeft`, or `JawOpen`. Facial dialogue timing is not generated from audio automatically.

Pick a native action and use `position` and `facing` to place the actor in the set. The default retains native root travel; set `rootMotion:false` for tight blocking; with a walk/stroll, add `speed` in units/sec only when you can verify planted feet. Place furniture and props against the clip's real hand/seat contacts; choosing a clip does not attach a prop. Check walk silhouette, hand orientation from the front and profile, wrist-to-sleeve contact, shoe contact, face in medium/close shots, and occlusion through the full range. Reframe or choose a compatible native action rather than substituting a legacy rig.

```js
{name:'Two colleagues pause',set:'conferenceRoom',camera:'track',frames:114,actors:[
  {actor:'Business_Female_01',action:'talk',expression:'attentive',position:[-.52,0,1.39],facing:.49,rootMotion:false},
  {actor:'Business_Male_02',action:'listen',expression:'calm',position:[.72,0,1.18],facing:-.52,rootMotion:false}
]}
```

## Optional anatomical inserts

Use [Anatomy Assets](ANATOMY_ASSETS.md) only when the scene needs authentic body structures: the static Open Anatomy male/female models and Écorché model support named selection and color overlays; do not replace a character or animated workout rig. Preserve license and credit requirements.
