#!/usr/bin/env pwsh
# Thin wrapper — all logic lives in scripts/ste.mjs (Node core, zero deps).
# Usage: pwsh -File scripts/ste-check.ps1 [root]
[CmdletBinding()]
param([string]$Root)

$ErrorActionPreference = 'Stop'
$core = Join-Path $PSScriptRoot 'ste.mjs'
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Output "STE check needs Node.js >= 18 (https://nodejs.org/). Install Node, then re-run."
  Write-Output "STE projects do not depend on Node at runtime; this is tooling only."
  exit 2
}
$ver = (& node --version) -replace '^v', ''
if ([int]($ver.Split('.')[0]) -lt 18) {
  Write-Output "STE check needs Node.js >= 18 (found v$ver). Install Node, then re-run."
  exit 2
}
if ($Root) { & node $core check $Root } else { & node $core check }
exit $LASTEXITCODE
