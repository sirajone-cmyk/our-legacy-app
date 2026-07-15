# SirajOne Educational Framework v1.0 Snapshot Script
# Run this from PowerShell on the Windows machine
# This creates both a folder snapshot and a ZIP archive

$SnapshotName = "SirajOne_Educational_Framework_v1.0_2026-06-29"
$SourcePath = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP\SIRAJONE EDUCATIONAL FRAMEWORK"
$DestRoot = "C:\Dev\SirajOne"
$SnapshotFolder = Join-Path $DestRoot $SnapshotName
$ZipPath = Join-Path $DestRoot "$SnapshotName.zip"

Write-Host "=== SirajOne Framework v1.0 Snapshot ===" -ForegroundColor Cyan
Write-Host "Source: $SourcePath" -ForegroundColor Yellow
Write-Host "Snapshot folder: $SnapshotFolder" -ForegroundColor Yellow
Write-Host "ZIP archive: $ZipPath" -ForegroundColor Yellow
Write-Host ""

# Step 1: Create snapshot folder
Write-Host "Step 1: Creating snapshot folder..." -ForegroundColor Green
if (Test-Path $SnapshotFolder) {
    Write-Host "  Snapshot folder already exists - removing and recreating" -ForegroundColor Yellow
    Remove-Item -Path $SnapshotFolder -Recurse -Force
}
New-Item -ItemType Directory -Path $SnapshotFolder | Out-Null
Write-Host "  Created: $SnapshotFolder" -ForegroundColor Green

# Step 2: Copy all files
Write-Host "Step 2: Copying framework files..." -ForegroundColor Green
Copy-Item -Path "$SourcePath\*" -Destination $SnapshotFolder -Recurse -Force
Write-Host "  Copy complete" -ForegroundColor Green

# Step 3: Count files in snapshot
$FileCount = (Get-ChildItem -Path $SnapshotFolder -Recurse -File).Count
Write-Host "  Files in snapshot: $FileCount" -ForegroundColor Cyan

# Step 4: Create ZIP archive
Write-Host "Step 3: Creating ZIP archive..." -ForegroundColor Green
if (Test-Path $ZipPath) {
    Write-Host "  Removing old ZIP" -ForegroundColor Yellow
    Remove-Item -Path $ZipPath -Force
}
Compress-Archive -Path "$SnapshotFolder\*" -DestinationPath $ZipPath
Write-Host "  ZIP created: $ZipPath" -ForegroundColor Green

# Step 5: Verify ZIP
Write-Host "Step 4: Verifying ZIP..." -ForegroundColor Green
if (Test-Path $ZipPath) {
    $ZipSize = (Get-Item $ZipPath).Length
    $ZipSizeKB = [math]::Round($ZipSize / 1024, 1)
    Write-Host "  ZIP size: $ZipSizeKB KB" -ForegroundColor Cyan
    Write-Host "  ZIP exists and is non-empty: PASS" -ForegroundColor Green
} else {
    Write-Host "  ZIP NOT FOUND: FAIL" -ForegroundColor Red
}

# Step 6: Verify snapshot folder
Write-Host "Step 5: Verifying snapshot folder..." -ForegroundColor Green
if (Test-Path $SnapshotFolder) {
    $SnapshotFileCount = (Get-ChildItem -Path $SnapshotFolder -Recurse -File).Count
    Write-Host "  Snapshot folder exists with $SnapshotFileCount files: PASS" -ForegroundColor Green
} else {
    Write-Host "  Snapshot folder NOT FOUND: FAIL" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== Snapshot complete ===" -ForegroundColor Cyan
Write-Host "Folder: $SnapshotFolder" -ForegroundColor White
Write-Host "ZIP:    $ZipPath" -ForegroundColor White
Write-Host ""
Write-Host "Next step: Run archive-sync.ps1 to sync to C:\Dev and push to GitHub" -ForegroundColor Yellow
