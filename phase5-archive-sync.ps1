# phase5-archive-sync.ps1
# PHASE 5 -- Archive Synchronization
# Purpose: Sync all Phase 2 framework document corrections + sw.js fix to C:\Dev and GitHub
# Git commit: framework corrections for ED-012 (7 documents corrected)
# Date: 2026-07-04
#
# IMPORTANT: Copy this script to C:\Dev\SirajOne\OUR_LEGACY_APP before running.
# Run from C:\Dev\SirajOne\OUR_LEGACY_APP

$ErrorActionPreference = "Stop"

$DEV     = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$ONDRIVE = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"

Write-Host "================================================"
Write-Host " PHASE 5 -- ARCHIVE SYNCHRONIZATION"
Write-Host " Syncing framework corrections from OneDrive to Dev + GitHub"
Write-Host "================================================"
Write-Host ""

# --- SAFETY CHECK ---
$currentPath = (Get-Location).Path
if ($currentPath -notlike "*Dev*") {
    Write-Host "ERROR: Run from C:\Dev\SirajOne\OUR_LEGACY_APP"
    Write-Host "Current: $currentPath"
    exit 1
}
Write-Host "Location check: OK"
Write-Host ""

# --- STEP 1: Sync SIRAJONE EDUCATIONAL FRAMEWORK folder ---
Write-Host "STEP 1: Syncing SIRAJONE EDUCATIONAL FRAMEWORK from OneDrive to Dev..."
$FRAMEWORK_FROM = "$ONDRIVE\SIRAJONE EDUCATIONAL FRAMEWORK"
$FRAMEWORK_TO   = "$DEV\SIRAJONE EDUCATIONAL FRAMEWORK"
robocopy "$FRAMEWORK_FROM" "$FRAMEWORK_TO" /E /NFL /NDL /NJH /NJS
if ($LASTEXITCODE -gt 8) {
    Write-Host "ERROR: robocopy FRAMEWORK failed (exit $LASTEXITCODE)"
    exit 1
}
Write-Host "Framework sync complete."
Write-Host ""

# --- STEP 2: Sync sw.js (now at v13-citation-fix in OneDrive) ---
Write-Host "STEP 2: Syncing updated sw.js from OneDrive to Dev..."
Copy-Item "$ONDRIVE\apps\web\public\sw.js" "$DEV\apps\web\public\sw.js" -Force
$swContent = Get-Content "$DEV\apps\web\public\sw.js" -Raw
if ($swContent -notlike "*our-legacy-v13-citation-fix*") {
    Write-Host "ERROR: sw.js in Dev does not contain expected v13 version after copy."
    exit 1
}
Write-Host "sw.js updated to our-legacy-v13-citation-fix in Dev."
Write-Host ""

# --- STEP 3: Sync the phase5 and ed012 scripts ---
Write-Host "STEP 3: Syncing deploy scripts..."
Copy-Item "$ONDRIVE\ed012-citation-fix-deploy.ps1" "$DEV\ed012-citation-fix-deploy.ps1" -Force
Copy-Item "$ONDRIVE\phase5-archive-sync.ps1" "$DEV\phase5-archive-sync.ps1" -Force
Write-Host "Scripts synced."
Write-Host ""

# --- STEP 4: Git commit and push ---
Write-Host "STEP 4: Git commit and push..."
Set-Location $DEV
git add -A
git status --short
git commit -m "docs(framework): ED-012 corrections -- 7 framework documents corrected, sw.js updated to v13"
git push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "WARNING: Git push failed. Commit succeeded but not pushed."
    Write-Host "Run manually: git push origin main"
} else {
    Write-Host "Git push complete."
}
Write-Host ""

# --- DONE ---
Write-Host "================================================"
Write-Host " PHASE 5 COMPLETE (C:\Dev + GitHub)"
Write-Host "================================================"
Write-Host ""
Write-Host "REMAINING: Update Google Drive manually."
Write-Host "Files to upload to Google Drive (replace existing):"
Write-Host "  - SIRAJONE EDUCATIONAL FRAMEWORK\ (entire folder -- 37 documents)"
Write-Host "  - apps\web\public\sw.js"
Write-Host ""
Write-Host "Location in Google Drive:"
Write-Host "  OUR LEGACY APP > SIRAJONE EDUCATIONAL FRAMEWORK"
Write-Host ""
Write-Host "After Google Drive upload, all 4 archive locations will be current."
Write-Host ""
Write-Host "Framework documents corrected in this sync (ED-012):"
Write-Host "  1. 02 Writing Standards\WRITING STANDARDS.md"
Write-Host "  2. 03 Lesson Architecture\PROFILES MAPS REFERENCES GUIDE.md"
Write-Host "  3. 04 Companion Framework\COMPANION FRAMEWORK.md"
Write-Host "  4. 08 References Library\REFERENCES LIBRARY.md"
Write-Host "  5. 10 Prompt Library\PROMPT LIBRARY.md"
Write-Host "  6. 12 Verification and QA\VERIFICATION CHECKLIST.md"
Write-Host "  7. 13 Release History\RELEASE HISTORY.md"
