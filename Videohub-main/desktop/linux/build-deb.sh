#!/usr/bin/env bash
# Build locally from reviewed Git blobs only. Never publishes or installs a package.
set -euo pipefail
export LC_ALL=C
src="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
base="$(git -C "$src" rev-parse --show-toplevel)"
[[ $# -eq 2 ]] || { echo "Usage: $0 X.Y.Z|--qa <output-directory>" >&2; exit 2; }
version="$1"
[[ "$version" == --qa || "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "Version must be X.Y.Z or --qa" >&2; exit 2; }
mkdir -p -- "$2"
output="$(cd -- "$2" && pwd)"
manifest() { node -p "require(process.argv[1]).$1" "$src/toolchain.json"; }
# Only package for the documented and tested apt library versions.
. /etc/os-release
[[ "$ID" == ubuntu && "$VERSION_ID" == "$(manifest ubuntu)" && "$(node -p 'process.arch')" == "$(manifest arch)" ]] ||
  { echo 'Build on Ubuntu 24.04 x86-64' >&2; exit 2; }
[[ "$(node -p 'process.versions.node')" == "$(manifest node)" ]] ||
  { echo "Install Node $(manifest node) before packaging." >&2; exit 2; }
# The package reads the other source directly from HEAD; only these build inputs are read from disk.
git -C "$base" diff --quiet HEAD -- Videohub-main/desktop/linux/ ||
  { echo 'Commit the reviewed DEB recipe and its inputs before building.' >&2; exit 2; }
stage="$(mktemp -d -t videohub-ubuntu.XXXXXXXX)"
trap 'rm -rf -- "$stage"' EXIT
export SOURCE_DATE_EPOCH="$(git -C "$base" show -s --format=%ct HEAD)"
export CSC_IDENTITY_AUTO_DISCOVERY=false

node "$src/stage-deb.mjs" "$stage" "$version"
pin="$(manifest whisper.revision)"
whisper="$stage/whisper-source"
git init --quiet "$whisper"
git -C "$whisper" fetch --depth 1 "$(manifest whisper.source)" "$pin"
git -C "$whisper" checkout --detach FETCH_HEAD
[[ "$(git -C "$whisper" rev-parse HEAD)" == "$pin" ]]
cmake -S "$whisper" -B "$whisper/build" -DCMAKE_BUILD_TYPE=Release -DGGML_NATIVE=OFF -DBUILD_SHARED_LIBS=OFF -DWHISPER_BUILD_TESTS=OFF -DWHISPER_BUILD_EXAMPLES=ON
cmake --build "$whisper/build" --target whisper-cli --parallel 3
install -D -m 0755 "$whisper/build/bin/whisper-cli" "$stage/runtime/whisper/whisper-cli"
install -m 0644 "$whisper/LICENSE" "$stage/runtime/whisper/LICENSE"
printf 'whisper.cpp %s (%s)\n' "$(manifest whisper.version)" "$pin" > "$stage/runtime/whisper/VERSION"
mkdir -p "$stage/packager"
cp -- "$src/package.json" "$src/package-lock.json" "$stage/packager/"
npm ci --prefix "$stage/packager" --no-audit --no-fund --ignore-scripts
(cd "$stage/app" && node "$stage/packager/node_modules/electron-builder/cli.js" --config ../electron-builder.json --x64 --publish never)

shopt -s nullglob
builds=("$stage/out/"*.deb)
[[ ${#builds[@]} -eq 1 ]]
deb="${builds[0]}"
[[ "$(dpkg-deb --field "$deb" Architecture)" == amd64 ]]
dpkg-deb --field "$deb" Depends | grep -w ffmpeg
name="${deb##*/}"
[[ ! -e "$output/$name" && ! -e "$output/$name.sha256" ]] ||
  { echo "Refusing to overwrite existing output: $output/$name" >&2; exit 1; }
cp -- "$deb" "$output/$name"
(cd "$output" && sha256sum "$name" > "$name.sha256")
printf 'Built %s\nSource %s\n' "$output/$name" "$(git -C "$base" rev-parse HEAD)"
