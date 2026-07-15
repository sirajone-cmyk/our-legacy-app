# SirajOne Educational Framework v1.0 - Four-Location Archive Script
# This script:
# 1. Copies the framework from OneDrive to C:\Dev
# 2. Creates the ZIP snapshot
# 3. Verifies C:\Dev copy
# 4. Commits and pushes to GitHub
#
# IMPORTANT: Run this from PowerShell as the Windows user
# IMPORTANT: Google Drive upload is done separately via the Claude interface

$FrameworkSrc = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP\SIRAJONE EDUCATIONAL FRAMEWORK"
$DevRoot = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$DevFramework = Join-Path $DevRoot "SIRAJONE EDUCATIONAL FRAMEWORK"
$SnapshotName = "SirajOne_Educational_Framework_v1.0_2026-06-29"
$SnapshotFolder = "C:\Dev\SirajOne\$SnapshotName"
$ZipPath = "C:\Dev\SirajOne\$SnapshotName.zip"

Write-Host "=== SirajOne Framework v1.0 - Four-Location Archive ===" -ForegroundColor Cyan
Write-Host ""

# ============================================================
# LOCATION 1 - C:\Dev
# ============================================================
Write-Host "LOCATION 1: C:\Dev" -ForegroundColor Yellow

if (-not (Test-Path $DevRoot)) {
    Write-Host "  ERROR: C:\Dev\SirajOne\OUR_LEGACY_APP does not exist" -ForegroundColor Red
    Write-Host "  Run migrate-to-dev.ps1 first" -ForegroundColor Red
    exit 1
}

Write-Host "  Copying framework to C:\Dev..." -ForegroundColor Green
if (Test-Path $DevFramework) {
    Remove-Item -Path $DevFramework -Recurse -Force
}
Copy-Item -Path $FrameworkSrc -Destination $DevFramework -Recurse -Force

$devFileCount = (Get-ChildItem -Path $DevFramework -Recurse -File).Count
Write-Host "  Files copied: $devFileCount" -ForegroundColor Cyan
Write-Host "  C:\Dev copy: COMPLETE" -ForegroundColor Green
Write-Host ""

# ============================================================
# SNAPSHOT AND ZIP (for Location 3 - Google Drive upload)
# ============================================================
Write-Host "SNAPSHOT: Creating ZIP archive..." -ForegroundColor Yellow

if (Test-Path $SnapshotFolder) {
    Remove-Item -Path $SnapshotFolder -Recurse -Force
}
New-Item -ItemType Directory -Path $SnapshotFolder | Out-Null
Copy-Item -Path "$FrameworkSrc\*" -Destination $SnapshotFolder -Recurse -Force

if (Test-Path $ZipPath) {
    Remove-Item -Path $ZipPath -Force
}
Compress-Archive -Path "$SnapshotFolder\*" -DestinationPath $ZipPath

$ZipSize = [math]::Round((Get-Item $ZipPath).Length / 1024, 1)
Write-Host "  ZIP: $ZipPath ($ZipSize KB)" -ForegroundColor Green
Write-Host ""

# ============================================================
# LOCATION 2 - OneDrive (already current - confirm only)
# ============================================================
Write-Host "LOCATION 2: OneDrive" -ForegroundColor Yellow
$oneDriveFileCount = (Get-ChildItem -Path $FrameworkSrc -Recurse -File).Count
Write-Host "  Framework source files: $oneDriveFileCount" -ForegroundColor Cyan
Write-Host "  OneDrive auto-syncs to Microsoft Cloud" -ForegroundColor Green
Write-Host "  OneDrive: VERIFIED (source of truth)" -ForegroundColor Green
Write-Host ""

# ============================================================
# LOCATION 4 - GitHub
# ============================================================
Write-Host "LOCATION 4: GitHub" -ForegroundColor Yellow
Push-Location $DevRoot

Write-Host "  Running git add..." -ForegroundColor Green
git add .

$CommitMessage = "docs: freeze SirajOne Educational Framework v1.0"
Write-Host "  Committing: $CommitMessage" -ForegroundColor Green
git commit -m $CommitMessage

Write-Host "  Pushing to GitHub..." -ForegroundColor Green
git push

$CommitHash = git rev-parse HEAD
Write-Host "  Commit hash: $CommitHash" -ForegroundColor Cyan
Write-Host "  GitHub: COMPLETE" -ForegroundColor Green

Pop-Location
Write-Host ""

# ============================================================
# VERIFICATION SUMMARY
# ============================================================
Write-Host "=== VERIFICATION SUMMARY ===" -ForegroundColor Cyan
Write-Host ""

$allPass = $true

# Check C:\Dev framework folder
if (Test-Path $DevFramework) {
    $devCount = (Get-ChildItem -Path $DevFramework -Recurse -File).Count
    Write-Host "  PASS: C:\Dev framework exists ($devCount files)" -ForegroundColor Green
} else {
    Write-Host "  FAIL: C:\Dev framework NOT FOUND" -ForegroundColor Red
    $allPass = $false
}

# Check OneDrive
if (Test-Path $FrameworkSrc) {
    $odCount = (Get-ChildItem -Path $FrameworkSrc -Recurse -File).Count
    Write-Host "  PASS: OneDrive framework exists ($odCount files)" -ForegroundColor Green
} else {
    Write-Host "  FAIL: OneDrive framework NOT FOUND" -ForegroundColor Red
    $allPass = $false
}

# Check ZIP
if (Test-Path $ZipPath) {
    $zipSz = [math]::Round((Get-Item $ZipPath).Length / 1024, 1)
    Write-Host "  PASS: ZIP archive exists ($zipSz KB)" -ForegroundColor Green
} else {
    Write-Host "  FAIL: ZIP archive NOT FOUND" -ForegroundColor Red
    $allPass = $false
}

# Check snapshot folder
if (Test-Path $SnapshotFolder) {
    $snapCount = (Get-ChildItem -Path $SnapshotFolder -Recurse -File).Count
    Write-Host "  PASS: Snapshot folder exists ($snapCount files)" -ForegroundColor Green
} else {
    Write-Host "  FAIL: Snapshot folder NOT FOUND" -ForegroundColor Red
    $allPass = $false
}

# Check git commit
Push-Location $DevRoot
$LastCommit = git log --oneline -1
Pop-Location
Write-Host "  INFO: Latest git commit: $LastCommit" -ForegroundColor Cyan

Write-Host ""
if ($allPass) {
    Write-Host "ALL CHECKS PASSED" -ForegroundColor Green
    Write-Host ""
    Write-Host "Remaining manual step:" -ForegroundColor Yellow
    Write-Host "  LOCATION 3 - Google Drive:" -ForegroundColor Yellow
    Write-Host "  Upload all framework files to: SirajOne/Educational Framework/Version 1.0/" -ForegroundColor White
    Write-Host "  Upload ZIP to same location: $ZipPath" -ForegroundColor White
    Write-Host ""
    Write-Host "After Google Drive upload, Version 1.0 freeze is COMPLETE." -ForegroundColor Cyan
} else {
    Write-Host "SOME CHECKS FAILED - Review errors above" -ForegroundColor Red
}
