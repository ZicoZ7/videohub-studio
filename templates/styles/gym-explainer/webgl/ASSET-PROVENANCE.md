# Gym Explainer asset provenance

## MakeHuman core asset data

Upstream: [MakeHuman Community MakeHuman](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482), commit a8bc2d54ff0ac92e78ff71431b1023eda42bf482. The [pinned license guide](https://github.com/makehumancommunity/makehuman/blob/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/LICENSE.md) distinguishes its AGPL application from the bundled core data under CC0 1.0 Universal. No MakeHuman program code is included. The unmodified CC0 text is in [athlete-source/LICENSE.ASSETS.md](athlete-source/LICENSE.ASSETS.md). The files below were matched against the upstream Git blob IDs.

| Source path | Upstream Git blob SHA-1 |
| --- | --- |
| makehuman/data/3dobjs/base.obj | d26635e9326e3cca30778fd7b9c00062b03cce09 |
| makehuman/data/rigs/default.mhskel | b02cbecae00143856410d7561adf006d83bf9b3e |
| makehuman/data/rigs/default_weights.mhw | 66185806afacf87749be8e5cf6dbf66496b2a6b0 |
| makehuman/data/targets/macrodetails/caucasian-female-young.target | 9d1f0cbeedc9a6a51abe33f1ebb5fa7c5a7edbf1 |
| makehuman/data/targets/macrodetails/caucasian-male-young.target | c3b82f92c5ced85599199cd184b0faf3b3fc6881 |
| makehuman/data/targets/macrodetails/universal-female-young-maxmuscle-averageweight.target | 91ca14d335389e4e4a964132fc6580ada688cb64 |
| makehuman/data/targets/macrodetails/universal-male-young-maxmuscle-averageweight.target | b7c039c7f463fe1f1721b9ab269c7248d9c4f2f7 |
| LICENSE.ASSETS.md | f3ede1fc3318f8d794e2cb51924186c62f02f71a |

The included athlete-female.json and athlete-male.json are derived from that data with the local build-athlete-assets.mjs converter. VideoHub's geometry shaping, procedural clothing, hair, hands, shoes, equipment and animation are separate from the upstream assets.

## Three.js

The bundled ECMAScript modules are from [Three.js 0.187.0 (r187)](https://github.com/mrdoob/three.js/tree/r187) under MIT. Their original notice is [vendor/LICENSE-three.txt](vendor/LICENSE-three.txt). The browser modules and the notice match the installed Three.js distribution byte-for-byte. The study does not fetch anything from a CDN.
