$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$projectDir = Split-Path -Parent $scriptDir
$workspaceDir = Split-Path -Parent $projectDir

$env:CI = "true"
$env:NODE_EXTRA_CA_CERTS = Join-Path $workspaceDir "_norton-ca.pem"
Set-Location $projectDir
.\node_modules\.bin\next.cmd dev --hostname 127.0.0.1 --port 3010
