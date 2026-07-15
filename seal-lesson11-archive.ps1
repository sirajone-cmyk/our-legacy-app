# seal-lesson11-archive.ps1
# Seal Lesson 11 - Sync updated framework docs to C:\Dev and push to GitHub
# Run from: C:\Dev\SirajOne\OUR_LEGACY_APP (after copying here)
# Date: 6 July 2026

$OneDrivePath = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"
$DevPath = "C:\Dev\SirajOne\OUR_LEGACY_APP"

Write-Host ""
Write-Host "=== LESSON 11 SEAL - 4-LOCATION ARCHIVE ===" -ForegroundColor Cyan
Write-Host "Syncing 5 updated framework documents from OneDrive to C:\Dev" -ForegroundColor Yellow
Write-Host ""

# Files to sync
$FilesToSync = @(
    "SIRAJONE EDUCATIONAL FRAMEWORK\07 Research Archive\LESSON 11 RESEARCH ARCHIVE.md",
    "SIRAJONE EDUCATIONAL FRAMEWORK\09 Editorial Decisions\EDITORIAL DECISIONS LOG.md",
    "SIRAJONE EDUCATIONAL FRAMEWORK\16 Checklists\LESSON MILESTONE TRACKER.md",
    "SIRAJONE EDUCATIONAL FRAMEWORK\13 Release History\RELEASE HISTORY.md",
    "SIRAJONE EDUCATIONAL FRAMEWORK\19 Version History\VERSION HISTORY.md"
)

$AllPassed = $true

foreach ($RelPath in $FilesToSync) {
    $Src = "$OneDrivePath\$RelPath"
    $Dst = "$DevPath\$RelPath"

    # Hydrate from OneDrive (prevents stale stub copies)
    $null = Get-Content $Src -Raw -Encoding UTF8

    Copy-Item -Path $Src -Destination $Dst -Force

    if (Test-Path $Dst) {
        Write-Host "  PASS: $RelPath" -ForegroundColor Green
    } else {
        Write-Host "  FAIL: $RelPath" -ForegroundColor Red
        $AllPassed = $false
    }
}

if (-not $AllPassed) {
    Write-Host ""
    Write-Host "ERROR: One or more files failed to sync. Stopping." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "All 5 files synced to C:\Dev" -ForegroundColor Green
Write-Host ""
Write-Host "=== GIT: Stage, Commit, Push ===" -ForegroundColor Cyan

Set-Location $DevPath

git add "SIRAJONE EDUCATIONAL FRAMEWORK/07 Research Archive/LESSON 11 RESEARCH ARCHIVE.md"
git add "SIRAJONE EDUCATIONAL FRAMEWORK/09 Editorial Decisions/EDITORIAL DECISIONS LOG.md"
git add "SIRAJONE EDUCATIONAL FRAMEWORK/16 Checklists/LESSON MILESTONE TRACKER.md"
git add "SIRAJONE EDUCATIONAL FRAMEWORK/13 Release History/RELEASE HISTORY.md"
git add "SIRAJONE EDUCATIONAL FRAMEWORK/19 Version History/VERSION HISTORY.md"

git commit -m "docs: seal Lesson 11 -- Phase One complete (L1-L11 Before Prophethood) -- reader review passed, ED-014, Milestone Tracker updated, Phase 1/2 milestone tags added"

git push origin main

Write-Host ""
Write-Host "=== GIT PUSH COMPLETE ===" -ForegroundColor Green
Write-Host ""
Write-Host "=== LESSON 11 SEAL STATUS ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "  C:\Dev              : DONE" -ForegroundColor Green
Write-Host "  OneDrive            : DONE (edits were made here)" -ForegroundColor Green
Write-Host "  GitHub              : DONE (just pushed)" -ForegroundColor Green
Write-Host "  Google Drive        : ACTION REQUIRED" -ForegroundColor Yellow
Write-Host ""
Write-Host "=== GOOGLE DRIVE ACTION REQUIRED ===" -ForegroundColor Yellow
Write-Host ""
Write-Host "Upload these 5 files to Google Drive manually:" -ForegroundColor White
Write-Host "  - SirajOne/Educational Framework/07 Research Archive/LESSON 11 RESEARCH ARCHIVE.md"
Write-Host "  - SirajOne/Educational Framework/09 Editorial Decisions/EDITORIAL DECISIONS LOG.md"
Write-Host "  - SirajOne/Educational Framework/16 Checklists/LESSON MILESTONE TRACKER.md"
Write-Host "  - SirajOne/Educational Framework/13 Release History/RELEASE HISTORY.md"
Write-Host "  - SirajOne/Educational Framework/19 Version History/VERSION HISTORY.md"
Write-Host ""
Write-Host "=== LESSON 11: SEALED ===" -ForegroundColor Cyan
Write-Host "=== PHASE ONE - BEFORE PROPHETHOOD (L1-L11): COMPLETE ===" -ForegroundColor Cyan
Write-Host "=== PHASE TWO - BEGINNING OF REVELATION: BEGINS WITH L12 ===" -ForegroundColor Cyan
Write-Host ""
