param([string]$TargetRoot = (Join-Path $env:USERPROFILE '.codex\skills'))
$ErrorActionPreference = 'Stop'
$OutputEncoding = [Text.UTF8Encoding]::new($false)
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
$repoRoot = Split-Path $PSScriptRoot -Parent
$destination = [IO.Path]::GetFullPath((Join-Path $TargetRoot 'fuxing-ho-video-studio'))
if (Test-Path -LiteralPath $destination) { throw "Preserving existing skill: $destination" }
$files = & git -C $repoRoot -c core.quotepath=false ls-files
if ($LASTEXITCODE -ne 0 -or -not $files) { throw 'Install from the committed repository checkout.' }
New-Item -ItemType Directory -Path $destination -Force | Out-Null
foreach ($file in $files) {
  $target = [IO.Path]::GetFullPath((Join-Path $destination $file))
  if (-not $target.StartsWith($destination + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) { throw 'Path escapes skill folder.' }
  New-Item -ItemType Directory -Path (Split-Path $target -Parent) -Force | Out-Null
  Copy-Item -LiteralPath (Join-Path $repoRoot $file) -Destination $target
}
Write-Output "Installed: $destination"
