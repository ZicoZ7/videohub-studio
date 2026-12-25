# Gym Explainer 3D Pro

Independent from Gym Explainer 3D Basic. The sex-specific anatomical meshes, skeletons, motions and pull-up bar setup are original release assets from [human-muscle-rig v1.1.1](https://github.com/robin38n/human-muscle-rig/releases/tag/v1.1.1). Only the full GLBs, associated metadata and pull-up bar GLBs are retained. The original model files are not modified; VideoHub applies its grayscale/red palette and preview scene at runtime.

## Preview usage

```js
import { gymProStudies, createGymProScene } from './scene.mjs';
const preview = createGymProScene(canvas2d, { study:'chin-up', sex:'male' });
await preview.ready;
preview.drawFrame(42);
preview.dispose();
```

The scene supports male (default) and female bodies. Gallery studies: chin-up, squat, push-up and crunch. Two repetitions each, 30fps. Choose cream or blueprint background with `background:'blueprint'`. A separately managed WebGL canvas is composed into the passed 2D canvas.

For custom film integration, use `createGymProRig({sex:'male'})`; attach its `object` to a Three.js scene. `applyClip(name, seconds)` evaluates original skeletal tracks directly at the requested absolute time. Eight embedded clips: crunch, side_bend, jumping_jack, chin_up, push_up, handstand_push_up, pike_push_up, squat. `applyPose(name)` accepts the original metadata poses. `setHighlights({use:rig.clips.get(name).use})` recolors real muscle and applicable surface structures; alternatively provide `groups:[...]` or `structures:[...]`, by native metadata ID, or objects mapping IDs to strength. Gray/white unselected tissue, three red-only strengths. No circles, procedural muscles, or color blobs. No invented motions for unsupported exercises; validate authored motion with anatomical structure and support contacts.

`await rig.loadSetup(name)` returns the original setup mesh; only the sex-specific pull-up bar setup is packaged. `rig.anchor(id)`, `rig.contactProof(clip,seconds)` and `rig.bounds()` inspect authored contact data and actual deformed mesh bounds. `rig.dispose()` releases resources. The included preview's `inspect(time)` offers contact, bounds, highlight and layer summaries.

## Verification

Both source ZIP SHA-256 values were confirmed before extracting, and each retained asset matched its release SHA256SUMS. Eight body/study combinations and more than 70 actual browser-frame samples were verified. During sampled time phases, original chin-up bar palm-line deviation <0.3 mm, squat heel/ball plane deviation <0.03 mm, push-up pin movement <2.5 mm, and crunch body floor support within 0.01 mm. A minor source-native push-up mesh-floor overlap below 6 mm exists; animation is unmodified.

## Licensing

The release data is CC BY 4.0, upstream code MIT. See the retained sex-specific NOTICE files, original license texts, and SHA256SUMS. Three.js MIT license included. Appropriate attribution is exported as `gymProAttribution`. Changes from release presentation: grayscale/red muscle palette, preview camera, floor, lighting, equipment recoloring only. The upstream release and [integration guide](https://github.com/robin38n/human-muscle-rig/blob/v1.1.1/docs/INTEGRATION.md) remain canonical for model/motion semantics.

The local scene source uses installed Three.js and GLTFLoader. `scene.mjs` is its standalone browser bundle; rebuild via the existing remotion-film esbuild package rather than downloading another dependency copy.
