# VideoHub Studio

VideoHub is a local-first studio for building, previewing and reviewing videos made with code.

## Download the app

Open **Releases** and download the VideoHub Studio installer listed under **Assets**. The automatic GitHub **Source code (zip)** is for developers, not the Windows installer. Close Studio before upgrading. Follow the checksums and platform status in the release notes.

- **Windows x64:** [Download the stable release](https://github.com/ZicoZ7/videohub-studio/releases/latest).
- **Ubuntu 24.04 x64:** [Download the `.deb` preview or read the install steps](https://github.com/ZicoZ7/videohub-studio/releases/latest). Other Linux distributions aren’t verified.
- **macOS:** [Download the Apple silicon or Intel preview](https://github.com/ZicoZ7/videohub-studio/releases/latest). It is not notarized and macOS may block it. [Source setup](#set-up-from-source-with-an-ai-coding-agent) is a separate fallback.

## Set up from source with an AI coding agent

If you’d rather run VideoHub from source, paste this into Codex, Claude Code, or another coding agent that can run commands on your computer. The GitHub **Source code (zip)** is a source archive, not a desktop installer.

```text
Set up VideoHub Studio from https://github.com/ZicoZ7/videohub-studio on this computer. Use an empty folder for a clone, or use the copy I already downloaded. Detect my OS and architecture. Read README.md, CONTRIBUTING.md, and Videohub-main/docs/PLATFORMS.md before running commands.

Follow the documented source setup. Check Node.js, FFmpeg/FFprobe, and a supported native browser. Ask me before installing system packages, using admin access, or changing global settings. Keep security protections enabled and leave my existing projects and agent settings alone.

Start VideoHub locally and verify that the address it prints opens. Check whether transcription, live preview, and export are ready, and tell me what’s missing rather than calling an untested feature ready.

For video work, read SKILL.md and STYLE-DOCS.json, then follow the shared production guides and all the guides for the style I choose. Use the full guides for camera, motion, lighting, and editing. Review the live preview with me before rendering.
```

## Screenshots

**Live film review.** Play a video from code, leave notes on specific frames, and review scenes, captions, and sound on one timeline.

![VideoHub film review: live preview, timeline, and notes](docs/screenshots/film-review.png)

<details>
<summary>Animation Studio and 3D sets</summary>

**Animation Studio.** Transcribe recordings and turn speech into word-by-word timing.

![VideoHub Animation Studio with media upload and transcription tools](docs/screenshots/animation-studio.png)

**3D sets and sound.** Preview a location and lighting, and browse sound effects.

![VideoHub 3D location preview alongside the sound effects library](docs/screenshots/3d-sets-and-sound.png)

</details>

## Styles

**Main Styles.** Includes 16 built-in styles including Explainer Pro, 3D Film Pro, PS2, Paper Systems, Gym Explainer (3D Basic and Pro), and the optional arc LockIn Assets library. Anatomical models and synthetic health/fitness/UI previews are supplied locally with credits.

![VideoHub Main Styles showing earlier built-in styles](docs/screenshots/main-styles.png)

<details>
<summary>See the optional Alternative Styles catalog</summary>

The optional catalog is installed separately. Its guides and preview imagery remain subject to the original publishers' terms; the screenshot shows the catalog, not content bundled with this repository.

![VideoHub Alternative Styles catalog with search and category filters](docs/screenshots/alternative-styles.png)

</details>

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, tests, and pull requests. The hub listens on your own computer and does not publish footage or projects.

## Licenses

The VideoHub application code retains its [MIT license](LICENSE). Do not assume that every bundled asset is MIT; see [notices](THIRD-PARTY-NOTICES.md). Official promotional graphics are distributed separately.
