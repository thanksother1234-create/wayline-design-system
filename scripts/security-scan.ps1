#Requires -Version 7.0
$ErrorActionPreference = 'Stop'
# Keep native exit codes available for classification in PowerShell 7 as well.
$PSNativeCommandUseErrorActionPreference = $false

$lockfiles = @()
try {
    $git = (Get-Command git -CommandType Application).Source
    $gitleaks = (Get-Command gitleaks -CommandType Application).Source
    if ($lockfiles.Count -gt 0) {
        $osv = (Get-Command osv-scanner -CommandType Application).Source
    }
} catch {
    Write-Warning $_.Exception.Message
    exit 2
}

Push-Location (Join-Path $PSScriptRoot '..')
try {
    $revision = & $git rev-parse --verify HEAD
    if ($LASTEXITCODE -ne 0) {
        Write-Warning 'Run this script in a Git checkout with at least one commit.'
        exit 2
    }
    Write-Host "Committed secret scan through $revision"

    & $gitleaks git --no-banner --no-color --redact=100 --exit-code 10 --log-opts=HEAD .
    $secretStatus = $LASTEXITCODE
    $hasFindings = $secretStatus -eq 10
    $hasScanError = $secretStatus -ne 0 -and $secretStatus -ne 10

    foreach ($lockfile in $lockfiles) {
        if (-not (Test-Path -LiteralPath $lockfile -PathType Leaf)) {
            Write-Warning "Expected lockfile is missing: $lockfile"
            $hasScanError = $true
            continue
        }
        Write-Host "Offline dependency scan for $lockfile"
        & $osv scan source --offline --no-resolve --lockfile $lockfile
        $dependencyStatus = $LASTEXITCODE
        $hasFindings = $hasFindings -or $dependencyStatus -eq 1
        $hasScanError = $hasScanError -or ($dependencyStatus -ne 0 -and $dependencyStatus -ne 1)
    }

    if ($hasScanError) { exit 2 }
    if ($hasFindings) { exit 1 }
    exit 0
} finally {
    Pop-Location
}
