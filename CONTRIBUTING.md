# Contributing to VideoHub

1. Fork the repository and create a branch.
2. Install Node.js 22+. Install native Chrome/Chromium and FFmpeg/FFprobe to test rendering.
3. From the repository root, run:
   ```sh
   npm --prefix Videohub-main ci
   npm --prefix Videohub-main run check
   npm --prefix Videohub-main test
   npm --prefix Videohub-main start
   ```
4. Open the local address printed by the app. Test the exact workflow you changed. Open a pull request with what changed, how you tested it, and any platform limits.

Use synthetic or redistribution-cleared fixtures. Do not add API keys, recordings, personal paths, local config, build outputs or third-party reference clips. Keep dependency and asset notices intact. For bugs, include OS, app version and steps to reproduce; remove private data from logs and screenshots.
