$ErrorActionPreference='Stop'
$PSNativeCommandUseErrorActionPreference=$true
if(-not $IsWindows -or $env:RUNNER_OS -ne 'Windows' -or $env:GITHUB_ACTIONS -ne 'true'){throw 'Build only on the hosted Windows runner.'}
$root=Resolve-Path (Join-Path $PSScriptRoot '../../..')
$version=(git -C $root show HEAD:VIDEOHUB-RELEASE-VERSION.txt).Trim()
if($version -notmatch '^\d+\.\d+\.\d+$'){throw 'Invalid committed release version.'}
$build=Join-Path $env:RUNNER_TEMP 'videohub-windows'
if(Test-Path -LiteralPath $build){throw 'Expected a fresh hosted staging directory.'}
New-Item -ItemType Directory -Path $build | Out-Null
$stage=Join-Path $build 'stage'
New-Item -ItemType Directory -Path $stage | Out-Null
$tool=Get-Content (Join-Path $root 'Videohub-main/desktop/linux/toolchain.json') -Raw | ConvertFrom-Json
$nodeName="node-v$($tool.node)-win-x64"
$nodeURL="https://nodejs.org/dist/v$($tool.node)"
$archive=Join-Path $build "$nodeName.zip"
Invoke-WebRequest "$nodeURL/$nodeName.zip" -OutFile $archive
$sha=(Invoke-WebRequest "$nodeURL/SHASUMS256.txt").Content -split '\r?\n' | ForEach-Object {if($_ -match "^([a-f0-9]{64})\s+$([regex]::Escape($nodeName))\.zip$"){$Matches[1]}}
if(@($sha).Count -ne 1 -or (Get-FileHash $archive -Algorithm SHA256).Hash -ine $sha){throw 'Official Node distribution checksum mismatch.'}
Expand-Archive $archive -DestinationPath $build
$whisper=Join-Path $build 'whisper.cpp'
git init $whisper
git -C $whisper fetch --depth=1 $tool.whisper.source $tool.whisper.revision
git -C $whisper checkout --detach FETCH_HEAD
if((git -C $whisper rev-parse HEAD) -ne $tool.whisper.revision){throw 'Whisper revision mismatch.'}
$whisperBuild=Join-Path $build 'whisper-build'
cmake -S $whisper -B $whisperBuild -A x64 -DBUILD_SHARED_LIBS=OFF -DWHISPER_BUILD_EXAMPLES=ON -DWHISPER_BUILD_TESTS=OFF -DGGML_NATIVE=OFF
cmake --build $whisperBuild --config Release --target whisper-cli --parallel 3
$whisperCli=Get-ChildItem $whisperBuild -Filter whisper-cli.exe -Recurse -File | Select-Object -First 1 -ExpandProperty FullName
if(-not $whisperCli){throw 'No Whisper CLI built.'}
& $whisperCli --help
node (Join-Path $PSScriptRoot 'stage.mjs') $stage $version (Join-Path $build $nodeName) $whisperCli (Join-Path $whisper 'LICENSE')
$packager=Join-Path $root 'Videohub-main/desktop/linux'
npm ci --prefix $packager --no-audit --no-fund
$builder=Join-Path $packager 'node_modules/electron-builder/cli.js'
Push-Location (Join-Path $stage 'app')
try {
  $env:CSC_IDENTITY_AUTO_DISCOVERY='false'
  node $builder --win nsis --x64 --publish never --config (Join-Path $stage 'electron-builder.json')
} finally {Pop-Location}
$assetName="VideoHub-Studio-Setup-$version.exe"
$installer=Join-Path $build ('out/'+$assetName)
$hash=(Get-FileHash $installer -Algorithm SHA256).Hash.ToLowerInvariant()
"$hash  $assetName" | Set-Content "$installer.sha256" -Encoding ascii
