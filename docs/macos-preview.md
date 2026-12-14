# VideoHub Studio 0.1.12 macOS preview

Use the **arm64** DMG on Apple silicon or the **x64** DMG on Intel. This is an experimental build for macOS 15. Compare the DMG against the matching SHA-256 file before installing. The app has an ad-hoc integrity seal only. It is **not publisher-signed or notarized**. macOS may warn or block it. Keep Gatekeeper enabled; if this preview will not open, use a supported build or see the [source setup guide](../Videohub-main/docs/PLATFORMS.md).

Open the DMG and drag VideoHub Studio into Applications. FFmpeg and FFprobe are required for media work (both are available in the Homebrew ffmpeg formula). For export, install a supported native Chromium browser such as Google Chrome. The preview bundles the Whisper executable and downloads its checksum-verified speech model on first transcription. Films, media and transcripts stay local.

The release-candidate workflow mounts and copies each exact DMG, checks architecture and ad-hoc integrity, launches as a regular runner user, transcribes an original fixture, exports and decodes an MP4, reopens the project and checks the packaged guide index. Its Gatekeeper report is informational. The test on a hosted runner does not establish that Gatekeeper will accept a browser download on a fresh Mac. The workflow uploads artifacts only.
