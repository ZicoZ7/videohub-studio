# Anatomy asset library

This optional source anatomy library is shared across Explainer Pro, Diagram Motion, 3D Film, 3D Film Pro, PS2 and other styles for **story-specific anatomical inserts** only. It does not replace any established character or exercise rig. Both sources are static reference meshes; rotating the camera, material highlight and selective visibility are supported, but the assets are not articulated human rigs and must not be represented as such. Use for comparative educational illustration, not diagnosis, medical decision-making, or patient-specific anatomy.

## Verified sources, unchanged GLBs

| Local file | Pinned upstream | Meshes | SHA-256 |
|---|---|---:|---|
| ecorche-male.glb | [Charleeh/ecorche model/ecorche.meshopt.glb](https://github.com/Charleeh/ecorche/blob/320805e06aee51e2e6f6b22533eb2a59d43f2d4d/model/ecorche.meshopt.glb) | 634 | cc43a8b4f218bee5da78d6c1746bd21470d1d93c6878e33b4ccdbcfc7a72b98e |
| anatomy-male.glb | [MervinR07/open-anatomy-3d](https://github.com/MervinR07/open-anatomy-3d/blob/c050aa7b1bc56ceed668199b01ea017341928d7b/packages/open-anatomy-3d/models/anatomy-male.glb) | 128 | 25248bef02f0ca43eedbd25231f8b6f9681865a57016f9d5e352d407407336c7 |
| anatomy-female.glb | [MervinR07/open-anatomy-3d](https://github.com/MervinR07/open-anatomy-3d/blob/c050aa7b1bc56ceed668199b01ea017341928d7b/packages/open-anatomy-3d/models/anatomy-female.glb) | 133 | 2eee011f8cb7a189af0757f5e287754e84276dd084faeb2daca45572942f4ce2 |
| anatomy-catalog.json | [same Open Anatomy pinned revision](https://github.com/MervinR07/open-anatomy-3d/blob/c050aa7b1bc56ceed668199b01ea017341928d7b/packages/open-anatomy-3d/catalog.json) | catalog | 485cbdca2d5bdb19fc233151672780996394e956da75442a50f79cd593d03657 |

These are original meshopt assets. No remote code or pipeline was executed. Source assets were not modified. The adapter bundles the locally installed Three.js 0.187.0, its GLTFLoader, and MeshoptDecoder using existing esbuild. Original model attribution files are included adjacent to the files. Credit the source and upstream contributors in exports/descriptions; disclose selective display/recoloring as local presentation alterations. If distributing an adaptation of Écorché meshes, keep the adaptation under CC BY-SA 4.0 and include attribution. Never present these as proprietary meshes or patient records.

Credit lines:
* Écorché (github.com/Charleeh/ecorche), CC BY-SA 4.0. Based on BodyParts3D, © The Database Center for Life Science, CC BY 4.0, and Z-Anatomy by Gauthier Kervyn, CC BY-SA 4.0. See ecorche-ATTRIBUTION.md, ecorche-LICENSE.md and ecorche-CC-BY-SA-4.0.txt.
* Anatomy: BodyParts3D © The Database Center for Life Science (CC BY 4.0); female organs: Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0); female body: MakeHuman (CC0). Modified by open-anatomy-3d (https://github.com/MervinR07/open-anatomy-3d), CC BY 4.0. See open-anatomy-ATTRIBUTION.md and open-anatomy-LICENSE-MODELS.md.
* Licenses: https://creativecommons.org/licenses/by-sa/4.0/ and https://creativecommons.org/licenses/by/4.0/.

## API

Open Anatomy source GLBs omit materials, so the adapter uses the official catalog per-structure color, with matte non-metallic surfaces and balanced lighting. The `neutral:true` setting is still available, and selected highlights take precedence. Original asset geometry and Gym Pro/Basic are unchanged.

The server exposes flat files at the anatomy-assets style route; scene.mjs resolves GLBs by relative URL.

Import createAnatomyAsset from scene.mjs. For a head cutaway:
    const anatomy = await createAnatomyAsset({source:'open',sex:'female',ids:['brain','brainstem','eye_l','eye_r']});
    hostScene.add(anatomy.group);
    // Position/scale group in the host scene. Source model is static.
    anatomy.nodes // actual stable IDs, labels, source, system, layer, available FMA/side
    anatomy.bounds() // world bounds of visible meshes
    anatomy.project('eye_l',hostCamera,w,h) // projected pixel coords, z, inside
    anatomy.setSelection({ids:['brain','brainstem'],neutral:true});
    anatomy.dispose(); // remove only this instance and dispose its cloned materials

Écorché supports male only. Its stable IDs are exact upstream names e.g. Left patella, Left rectus femoris. Open source supports male and female, with source-specific structures. Both have exact named selection; bad IDs and unsupported sex throw instead of silently fabricating a part. Use "systems" or "ids", "hide", "highlight", "highlightColor", "neutral" for selective visibility/red focal highlight. For deep vs superficial Écorché use layer values or explicit IDs; do not equate every source part with a cleanly segmented muscle.

A Canvas2D host can use createAnatomyRenderer(offscreenCanvas,{transparent:true}), then drawToCanvas(ctx,anatomy,{viewAngle,focus,zoom},{x,y,width,height}). It composites the actual Three.js model on a transparent layer (caller provides story's background), not a screenshot or image approximation, and returns projected structure points for callouts. Dispose the renderer when finished. Use only anatomically relevant content and avoid layers obscuring the focus.

createAnatomyScene(canvas,{study,sex,presentation:'explainer'|'diagram'}) exposes ready, drawFrame, dispose. anatomyStudies includes six-second eye-brain (both sexes) and quadriceps-knee (male) reference demonstrations. Use real named structures as story demands; neither is a fixed story template. Each canvas leaves the bottom 31% clear for subtitles.
