$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$extensionPath = Join-Path $root "extension"
$outputPath = Join-Path $root "release"
$zipPath = Join-Path $outputPath "lion-gatekeeper-extension.zip"

if (-not (Test-Path $extensionPath)) {
  throw "Extension folder not found: $extensionPath"
}

New-Item -ItemType Directory -Force -Path $outputPath | Out-Null

if (Test-Path $zipPath) {
  Remove-Item -LiteralPath $zipPath -Force
}

Compress-Archive -Path (Join-Path $extensionPath "*") -DestinationPath $zipPath -CompressionLevel Optimal
Write-Host "Created $zipPath"
