#Requires -Version 5.1
<#
  harness.layout.json 기준으로 필수 디렉터리 존재 여부를 검사한다. 누락 시 exit 1.
#>
param(
  [string]$RepoRoot = "",
  [string]$Client = ""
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
$failed = [System.Collections.Generic.List[string]]::new()

$projects = Join-Path $RepoRoot $json.roots.projects
$shared = Join-Path $RepoRoot $json.roots.shared

foreach ($p in @($projects, $shared)) {
  if (-not (Test-Path -LiteralPath $p)) { [void]$failed.Add($p) }
}

foreach ($sub in $json.shared_subdirs) {
  $full = Join-Path $shared $sub
  if (-not (Test-Path -LiteralPath $full)) { [void]$failed.Add($full) }
}

if ($Client) {
  if ($Client -notmatch $json.project_template.client_slug_pattern) {
    Write-Error "Client slug '$Client' does not match pattern $($json.project_template.client_slug_pattern)"
    exit 1
  }
  $base = Join-Path $projects $Client
  foreach ($rel in $json.project_template.directories) {
    $full = Join-Path $base $rel
    if (-not (Test-Path -LiteralPath $full)) { [void]$failed.Add($full) }
  }
}

if ($failed.Count -gt 0) {
  Write-Host "Missing paths:"
  foreach ($f in $failed) { Write-Host "  - $f" }
  exit 1
}

Write-Host "OK: layout verified under $RepoRoot$(if ($Client) { " (project: $Client)" })"
