# framework-v1.1-sync.ps1
# SIRAJONE EDUCATIONAL FRAMEWORK v1.1 SYNC SCRIPT
# Purpose: Sync framework from OneDrive -> C:\Dev, commit + push to GitHub
# Date: 2026-07-04
#
# IMPORTANT: Copy this script to C:\Dev\SirajOne\OUR_LEGACY_APP before running.
# Do NOT run from OneDrive. Per Master Principle 8: scripts run from C:\Dev only.
#
# Run from C:\Dev\SirajOne\OUR_LEGACY_APP:
#   Set-Location "C:\Dev\SirajOne\OUR_LEGACY_APP"
#   .\framework-v1.1-sync.ps1

$ErrorActionPreference = "Stop"

$DEV     = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$ONDRIVE = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"

Write-Host "================================================"
Write-Host " SIRAJONE FRAMEWORK v1.1 SYNC"
Write-Host " OneDrive -> C:\Dev -> GitHub"
Write-Host "================================================"
Write-Host ""

# --- SAFETY CHECK ---
$currentPath = (Get-Location).Path
if ($currentPath -notlike "*Dev*") {
    Write-Host "ERROR: Run from C:\Dev\SirajOne\OUR_LEGACY_APP"
    Write-Host "Current: $currentPath"
    exit 1
}
Write-Host "Location check: OK ($currentPath)"
Write-Host ""

# --- STEP 1: Sync SIRAJONE EDUCATIONAL FRAMEWORK folder ---
Write-Host "STEP 1: Syncing SIRAJONE EDUCATIONAL FRAMEWORK from OneDrive to Dev..."
$FW_FROM = "$ONDRIVE\SIRAJONE EDUCATIONAL FRAMEWORK"
$FW_TO   = "$DEV\SIRAJONE EDUCATIONAL FRAMEWORK"
robocopy "$FW_FROM" "$FW_TO" /E /NFL /NDL /NJH /NJS
if ($LASTEXITCODE -gt 8) {
    Write-Host "ERROR: robocopy failed (exit $LASTEXITCODE)"
    exit 1
}
Write-Host "Framework sync complete."
Write-Host ""

# --- STEP 2: Verify folder 22 Reference Vault exists ---
Write-Host "STEP 2: Verifying Reference Vault (folder 22) is present..."
$vaultPath = "$DEV\SIRAJONE EDUCATIONAL FRAMEWORK\22 Reference Vault\REFERENCE VAULT.md"
if (-not (Test-Path $vaultPath)) {
    Write-Host "ERROR: REFERENCE VAULT.md not found at expected path."
    Write-Host "Expected: $vaultPath"
    exit 1
}
Write-Host "Verified: REFERENCE VAULT.md present."
Write-Host ""

# --- STEP 3: Verify ED-013 is in EDITORIAL DECISIONS LOG ---
Write-Host "STEP 3: Verifying ED-013 is in EDITORIAL DECISIONS LOG..."
$edLogPath = "$DEV\SIRAJONE EDUCATIONAL FRAMEWORK\09 Editorial Decisions\EDITORIAL DECISIONS LOG.md"
$edContent = Get-Content $edLogPath -Raw
if ($edContent -notlike "*ED-013*") {
    Write-Host "ERROR: ED-013 not found in EDITORIAL DECISIONS LOG."
    exit 1
}
Write-Host "Verified: ED-013 present in EDITORIAL DECISIONS LOG."
Write-Host ""

# --- STEP 4: Verify MASTER HANDBOOK is v1.1 ---
Write-Host "STEP 4: Verifying MASTER HANDBOOK version is 1.1..."
$hbPath = "$DEV\SIRAJONE EDUCATIONAL FRAMEWORK\SIRAJONE MASTER HANDBOOK.md"
$hbContent = Get-Content $hbPath -Raw
if ($hbContent -notlike "*Version: 1.1*") {
    Write-Host "ERROR: MASTER HANDBOOK version is not 1.1."
    exit 1
}
Write-Host "Verified: MASTER HANDBOOK shows Version 1.1."
Write-Host ""

# --- STEP 5: Sync src directory (OneDrive is source of truth for app code) ---
Write-Host "STEP 5: Syncing apps\web\src from OneDrive to Dev..."
$SRC_FROM = "$ONDRIVE\apps\web\src"
$SRC_TO   = "$DEV\apps\web\src"
robocopy "$SRC_FROM" "$SRC_TO" /E /NFL /NDL /NJH /NJS
if ($LASTEXITCODE -gt 8) {
    Write-Host "ERROR: robocopy src sync failed (exit $LASTEXITCODE)"
    exit 1
}
Write-Host "App src sync complete."
Write-Host ""

# --- STEP 6: Git add, commit, push ---
Write-Host "STEP 6: Git commit and push..."
Set-Location $DEV
git add -A
git status --short
git commit -m "docs: freeze SirajOne Educational Framework v1.1 -- add Reference Vault, Deployment Evidence Register, Source Verification Register, Lesson Milestone Tracker, ED-013"
git push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "WARNING: Git push failed. Sync to Dev succeeded."
    Write-Host "Run manually: git push origin main"
} else {
    Write-Host "Git push complete."
}
Write-Host ""

# --- DONE ---
Write-Host "================================================"
Write-Host " FRAMEWORK v1.1 SYNC COMPLETE"
Write-Host ""
Write-Host " Locations updated:"
Write-Host "   1. OneDrive (source of truth - unchanged)"
Write-Host "   2. C:\Dev\SirajOne\OUR_LEGACY_APP (synced)"
Write-Host "   3. GitHub (committed and pushed)"
Write-Host ""
Write-Host " REMAINING ACTION (manual):"
Write-Host "   4. Google Drive: Upload the v1.1 ZIP to SirajOne folder"
Write-Host "      File: SirajOne_Educational_Framework_v1.1_2026-07-04.zip"
Write-Host ""
Write-Host " After Google Drive upload, all 4 archive locations"
Write-Host " will be current. Framework v1.1 freeze is complete."
Write-Host "================================================"
