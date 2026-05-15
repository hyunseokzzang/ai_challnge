#Requires -Version 5.1
<#
  harness.layout.json을 읽어 루트·공유·(선택) 클라이언트 프로젝트 폴더를 생성한다.
  사용: 하네스 저장소 루트에서 실행하거나, -RepoRoot로 경로 지정.
#>
param(
  [string]$RepoRoot = "",
  [string]$Client = "",
  [switch]$WhatIf
)

$ErrorActionPreference = "Stop"
if (-not $RepoRoot) {
  $RepoRoot = Split-Path -Parent $PSScriptRoot
}

$layoutPath = Join-Path $RepoRoot "harness.layout.json"
if (-not (Test-Path -LiteralPath $layoutPath)) {
  Write-Error "harness.layout.json not found: $layoutPath"
  exit 1
}

$json = Get-Content -LiteralPath $layoutPath -Raw -Encoding UTF8 | ConvertFrom-Json

function Ensure-Dir([string]$Path) {
  if (-not (Test-Path -LiteralPath $Path)) {
    if ($WhatIf) { Write-Host "[WhatIf] mkdir $Path" }
    else { New-Item -ItemType Directory -Path $Path -Force | Out-Null }
  }
}

$projects = Join-Path $RepoRoot $json.roots.projects
$shared = Join-Path $RepoRoot $json.roots.shared

Ensure-Dir $projects
Ensure-Dir $shared

foreach ($sub in $json.shared_subdirs) {
  Ensure-Dir (Join-Path $shared $sub)
}

if ($Client) {
  if ($Client -notmatch $json.project_template.client_slug_pattern) {
    Write-Error "Client slug '$Client' does not match pattern $($json.project_template.client_slug_pattern)"
    exit 1
  }
  $base = Join-Path $projects $Client
  foreach ($rel in $json.project_template.directories) {
    Ensure-Dir (Join-Path $base $rel)
  }
}

Write-Host "OK: layout ensured under $RepoRoot$(if ($Client) { " (project: $Client)" })"
