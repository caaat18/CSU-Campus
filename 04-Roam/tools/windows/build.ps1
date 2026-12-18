[CmdletBinding()]
param([switch]$Trial)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

$folder = [IO.Path]::GetFullPath($PSScriptRoot)
$project = [IO.Path]::GetFullPath([IO.Path]::Combine($folder,'..','..'))
$web = Join-Path $project 'web'
$csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path -LiteralPath $csc -PathType Leaf)) { throw 'Use Windows x64 with .NET Framework 4.8.' }
$exeName = [string][char]0x6E58 + [char]0x884C + '.exe'
$final = Join-Path $project $exeName
if (-not $Trial -and (Test-Path -LiteralPath $final)) {
    throw 'The release already exists. Rename it before creating another release, or use -Trial.'
}
foreach ($name in @('index.html','roam.js','ui.css')) {
    $f = Join-Path $web $name
    if (-not (Test-Path -LiteralPath $f -PathType Leaf)) { throw "Missing web/$name" }
    if (-not $Trial -and (Get-Item -LiteralPath $f).Length -eq 0) { throw "Empty web/$name" }
}
foreach ($name in @('yuelu','lunan','kaifu','xiaoxiang','xinglin','tianxin')) {
    foreach ($ext in @('js','png')) {
        $f = Join-Path $web "data/$name.$ext"
        if (-not (Test-Path -LiteralPath $f -PathType Leaf) -or (Get-Item -LiteralPath $f).Length -eq 0) {
            throw "Missing or empty campus data: $name.$ext"
        }
    }
}

$work = Join-Path $project 'work'
$tests = Join-Path $work 'wintest'
foreach ($place in @($work, $tests)) {
    $null = [IO.Directory]::CreateDirectory($place)
    if ((Get-Item -LiteralPath $place -Force).Attributes -band [IO.FileAttributes]::ReparsePoint) {
        throw "Build paths must be local folders: $place"
    }
}
$stage = Join-Path $tests ('job-' + [Guid]::NewGuid().ToString('N').Substring(0,12))
if (Test-Path -LiteralPath $stage) { throw 'Temporary directory exists.' }
$null = [IO.Directory]::CreateDirectory($stage)
$probe = Join-Path $stage ('test ' + [char]0x6821 + [char]0x56ED)
$bundle = Join-Path $stage $exeName
$pack = Join-Path $stage 'Pack.exe'
$paint = Join-Path $stage 'Badge.exe'
$common = @('/nologo','/utf8output','/platform:x64','/codepage:65001','/warn:4','/optimize+','/debug-','/r:System.dll','/r:System.Core.dll')
$core = Join-Path $folder 'Files.cs'
$archive = Join-Path $stage 'World.zip'
$source = Join-Path $stage 'Site.cs'
$manifest = Join-Path $folder 'app.manifest'
$icon = Join-Path $stage 'roam.ico'

& $csc @common /target:exe /r:System.Drawing.dll "/out:$paint" (Join-Path $folder 'Badge.cs')
if ($LASTEXITCODE -ne 0) { throw 'Icon compiler error' }
& $paint $stage
if ($LASTEXITCODE -ne 0) { throw 'Icon renderer error' }
& $csc @common /target:exe /r:System.IO.Compression.dll "/out:$pack" $core (Join-Path $folder 'Pack.cs')
if ($LASTEXITCODE -ne 0) { throw 'Bundle compiler error' }
& $pack $web $stage
if ($LASTEXITCODE -ne 0) { throw 'Archive error' }
& $csc @common /target:winexe /r:System.IO.Compression.dll /r:System.Windows.Forms.dll "/win32icon:$icon" "/win32manifest:$manifest" "/out:$bundle" "/resource:$archive,roam.world,private" $source $core (Join-Path $folder 'Launcher.cs')
if ($LASTEXITCODE -ne 0) { throw 'Launcher compiler error' }

foreach ($round in @(1,2)) {
    $q = Start-Process -FilePath $bundle -ArgumentList @('--verify', ('"{0}"' -f $probe)) -WorkingDirectory $stage -WindowStyle Hidden -Wait -PassThru
    if ($q.ExitCode -ne 0) { throw "Verification pass $round failed with exit code $($q.ExitCode)" }
    $files = @(Get-ChildItem -LiteralPath (Join-Path $probe 'RoamCSU') -File -Filter 'verified-*.txt')
    if ($files.Count -ne $round) { throw 'Verifier did not produce its receipt.' }
    $last = $files | Sort-Object LastWriteTimeUtc -Descending | Select-Object -First 1
    $receipt = Get-Content -LiteralPath $last.FullName -Encoding UTF8
    $hit = ($round -eq 2)
    if ($receipt -notcontains "Reused=$hit") { throw "Cache check failed on pass $round" }
    if ($round -eq 1) {
        $fileCount = 0
        $entry = ($receipt | Where-Object { $_.StartsWith('Entry=') }).Substring(6)
        $dir = [IO.Path]::GetDirectoryName($entry)
        foreach ($file in Get-ChildItem -LiteralPath $web -Recurse -File -Force) {
            $name = $file.FullName.Substring($web.Length+1)
            $copy = Join-Path $dir $name
            if ((Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash -ne (Get-FileHash -LiteralPath $copy -Algorithm SHA256).Hash) {
                throw "Source changed during the build or verification error: $name"
            }
            $fileCount++
        }
        if ($receipt -notcontains "Count=$fileCount") { throw 'File count mismatch.' }
    }
}
Write-Host 'Verified fresh extraction, all input bytes and cached launch.'
Write-Host ('Test directory: ' + $probe)
if (-not $Trial) {
    if (-not $bundle.StartsWith($tests + '\',[StringComparison]::OrdinalIgnoreCase) -or [IO.Path]::GetDirectoryName($final) -ne $project) {
        throw 'Release path is outside the project.'
    }
    # Same-volume, no-overwrite handoff of the single file just built.
    [IO.File]::Move($bundle,$final)
    $bundle=$final
}
Write-Host ('Program: ' + $bundle)
Write-Host ('Size: ' + (Get-Item -LiteralPath $bundle).Length)
Write-Host ('SHA-256: ' + (Get-FileHash -LiteralPath $bundle -Algorithm SHA256).Hash.ToLowerInvariant())
