$ErrorActionPreference='Stop'
$PSNativeCommandUseErrorActionPreference=$true
if(-not $IsWindows -or $env:RUNNER_OS -ne 'Windows' -or $env:GITHUB_ACTIONS -ne 'true'){throw 'Run installer smoke only on the hosted Windows runner.'}
$root=Resolve-Path (Join-Path $PSScriptRoot '../../..')
$version=(git -C $root show HEAD:VIDEOHUB-RELEASE-VERSION.txt).Trim()
if($version -notmatch '^\d+\.\d+\.\d+$'){throw 'Invalid committed release version.'}
$build=Join-Path $env:RUNNER_TEMP 'videohub-windows'
$installer=Join-Path $build ("out/VideoHub-Studio-Setup-$version.exe")
$expected=(Get-Content "$installer.sha256" -Raw).Trim().Split(' ')[0]
if((Get-FileHash $installer -Algorithm SHA256).Hash -ine $expected){throw 'Candidate checksum mismatch.'}
if((Get-AuthenticodeSignature $installer).Status -ne 'NotSigned'){throw 'Expected unsigned candidate.'}
$oldName='VideoHub-Studio-Setup-0.1.13.exe'
$release=Invoke-RestMethod 'https://api.github.com/repos/ZicoZ7/videohub-studio/releases/tags/v0.1.13'
$oldAsset=@($release.assets | Where-Object {$_.name -eq $oldName})
if($oldAsset.Count -ne 1 -or $oldAsset[0].digest -ne 'sha256:dc4c99aea04950c3452ae95880a4c1c1912f6f46f7bd0e97e51c0d23fd9ca1ad' -or [Int64]$oldAsset[0].size -ne 334296649){throw 'Missing previous official artifact checksum.'}
$previous=Join-Path $build $oldName
Invoke-WebRequest "https://github.com/ZicoZ7/videohub-studio/releases/download/v0.1.13/$oldName" -OutFile $previous
if((Get-FileHash $previous -Algorithm SHA256).Hash -ine $oldAsset[0].digest.Substring(7)){throw 'Previous official artifact checksum mismatch.'}
$install=Join-Path $env:LOCALAPPDATA 'Programs/VideoHub Studio'
function Install-Exact($file){
  $r=Start-Process -FilePath $file -ArgumentList '/S' -WindowStyle Hidden -PassThru -Wait
  if($r.ExitCode -ne 0){throw "Installer exit: $($r.ExitCode)"}
  if(-not (Test-Path (Join-Path $install 'VideoHub Studio.exe'))){throw "Expected default per-user installed app path: $install"}
}
Install-Exact $previous
$profile=Join-Path $env:APPDATA 'VideoHub Studio'
$sample=Join-Path $profile 'qa-private-project'
New-Item -ItemType Directory -Path $sample | Out-Null
$sentinel=Join-Path $sample 'keep.txt'
'0.1.13 upgrade preservation fixture' | Set-Content $sentinel -Encoding ascii
$keep=(Get-FileHash $sentinel -Algorithm SHA256).Hash
Install-Exact $installer
if((Get-FileHash $sentinel -Algorithm SHA256).Hash -ne $keep){throw 'Existing project fixture changed during upgrade.'}
$studio=Join-Path $install 'resources/studio'
if((Get-Content (Join-Path $studio 'VIDEOHUB-RELEASE-VERSION.txt') -Raw).Trim() -ne $version){throw 'Wrong installed version.'}
$docs=Get-Content (Join-Path $studio 'STYLE-DOCS.json') -Raw | ConvertFrom-Json
foreach($f in $docs.files){
 if((Get-FileHash (Join-Path $studio $f.path) -Algorithm SHA256).Hash -ine $f.sha256){throw "Installed guide hash mismatch: $($f.path)"}
}
$node=Join-Path $install 'resources/runtime/node/node.exe'
$whisper=Join-Path $install 'resources/runtime/whisper/whisper-cli.exe'
& $node --version
& $whisper --help
$env:VIDEOHUB_PORT='7796'
$app=Start-Process (Join-Path $install 'VideoHub Studio.exe') -WindowStyle Hidden -PassThru
try {
  $info=$null
  for($i=0;$i -lt 45;$i++){
    if($app.HasExited){throw "App exited early: $($app.ExitCode)"}
    try{$info=Invoke-RestMethod 'http://127.0.0.1:7796/api/app-update' -TimeoutSec 2;break}catch{Start-Sleep -Seconds 1}
  }
  if($info.current -ne $version){throw "Installed updater did not report version $version."}
  if((Invoke-WebRequest 'http://127.0.0.1:7796/studio.html').StatusCode -ne 200){throw 'Installed Studio did not answer.'}
  if((Get-FileHash $installer -Algorithm SHA256).Hash -ine $expected){throw 'Candidate changed after testing.'}
  node Videohub-main/scripts/smoke-caption-exports.mjs http://127.0.0.1:7796
  Write-Output "Exact unsigned $version installer upgraded 0.1.13 and the installed Studio started: $expected"
} finally {
  if(-not $app.HasExited){Stop-Process -Id $app.Id}
}
