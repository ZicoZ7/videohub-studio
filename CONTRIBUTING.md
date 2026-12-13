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

## Release workflow

Pull requests run source checks on Windows, Ubuntu and macOS in GitHub-hosted runners, with a read-only token and synthetic test material. These checks do not build installers or deploy updates. Do not run unreviewed contributions against a private studio workspace. After a maintainer review, test only in a disposable local copy, with its own data directory and port.

Keep app changes in this repository. Keep film projects, footage, music and personal settings outside it. When preparing a release, record the exact source commit, target version and SHA-256 of the finished installer. The ZIP provided for manual GitHub downloads and the direct installer used by an update feed are different containers: verify that the installer inside the ZIP is the same installer bytes before promoting the update. Keep previews separate from the normal update channel until approved. Never update a live feed just because a test run passed.
