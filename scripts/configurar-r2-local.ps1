$ErrorActionPreference = 'Stop'
$folder = Join-Path $env:USERPROFILE 'AppData\Local\Nebula'
$path = Join-Path $folder 'R2-Credencial.xml'
if (Test-Path -LiteralPath $path) {
    Write-Host 'Ya existe una credencial local. No se ha sobrescrito.'
    exit 0
}
New-Item -ItemType Directory -Path $folder -Force | Out-Null
Write-Host 'Usa el token R2 exclusivo de este ordenador, limitado a nebula-media.'
$id = Read-Host 'Access Key ID'
$secret = Read-Host 'Secret Access Key (oculto)' -AsSecureString
if ([string]::IsNullOrWhiteSpace($id) -or $secret.Length -eq 0) { throw 'Faltan datos; no se ha guardado la credencial.' }
$c = [System.Management.Automation.PSCredential]::new($id.Trim(), $secret)
$c | Export-Clixml -LiteralPath $path
Write-Host 'Credencial guardada en el perfil local de Windows, fuera de GitHub. La clave secreta queda protegida por Windows.'
