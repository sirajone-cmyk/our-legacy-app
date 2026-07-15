# OUR LEGACY - Phase 4 Deploy Script
# Run: .\deploy-phase4.ps1

$ErrorActionPreference = "Stop"
$projectRoot = $PSScriptRoot
$webRoot = Join-Path $projectRoot "apps\web"

Write-Host ""
Write-Host "=== OUR LEGACY - Phase 4 Deploy ===" -ForegroundColor Cyan

# 1. Clear dist
Write-Host "[1/3] Clearing dist..." -ForegroundColor Yellow
$distPath = Join-Path $webRoot "dist"
if (Test-Path $distPath) {
    Remove-Item -Recurse -Force $distPath
}
Write-Host "      Done." -ForegroundColor Green

# 2. Build
Write-Host "[2/3] Building..." -ForegroundColor Yellow
Set-Location $webRoot
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed." -ForegroundColor Red
    exit 1
}
Write-Host "      Build complete." -ForegroundColor Green

# 3. Deploy
Write-Host "[3/3] Deploying to Firebase..." -ForegroundColor Yellow
Set-Location $projectRoot
firebase deploy --only hosting
if ($LASTEXITCODE -ne 0) {
    Write-Host "Deploy failed." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "DONE - https://sirajone-786.web.app" -ForegroundColor Green
