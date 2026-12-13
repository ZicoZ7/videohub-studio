# Production workflow

1. Choose a style, audience, aspect ratio and length. Pick 16:9 landscape for YouTube video or 9:16 portrait for Shorts and Reels unless the project specifies a different ratio.
2. Use the user’s timed script and recorded voice for narrated work. If matching a supplied reference, inspect the opening, every elapsed second, the end, and extra frames at cuts and quick movements. Record duration, size, fps, measurements and gaps in `REFERENCE_ANALYSIS.md`.
3. Read the matching house guide. In the selected workspace, make a new project using the installed `scripts/new-film.mjs` and private Node; run the project’s own dependency installation before previewing. Use an installed, trusted FFmpeg build to export or transcribe.
4. Keep source code and shot-specific files in the writable project. Represent moves and cues by frame, not by real clock time. Group reusable style choices and tools in an owned workspace library.
5. Run the preview and open the film with `hub_live`. Review crops, contact points, materials, timing, and continuity with the user. Work through timestamped notes before exporting. Do not render until the user asks.
