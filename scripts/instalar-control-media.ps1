$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $PSScriptRoot
$existing = git -C $repo config --local --get core.hooksPath
if ($LASTEXITCODE -eq 1) { $existing = '' }
elseif ($LASTEXITCODE -ne 0) { throw 'No se pudo consultar la configuración de Git.' }
if ($existing -and $existing -ne '.githooks') { Write-Host 'Ya existe una ruta de hooks personalizada. No se ha modificado; usa npm run media:verificar.'; exit 0 }
$defaultHook = git -C $repo rev-parse --git-path hooks/pre-commit
if ($LASTEXITCODE -ne 0) { throw 'No se pudo consultar el hook actual.' }
if (![IO.Path]::IsPathRooted($defaultHook)) { $defaultHook = Join-Path $repo $defaultHook }
if (!$existing -and (Test-Path -LiteralPath $defaultHook)) { Write-Host 'Ya existe un pre-commit. No se ha sustituido; usa npm run media:verificar.'; exit 0 }
git -C $repo config --local core.hooksPath .githooks
if ($LASTEXITCODE -ne 0) { throw 'No se pudo activar la protección de este repositorio.' }
Write-Host 'Protección activada en este repositorio. Git comprobará las imágenes antes de cada commit.'
