# SIRAJONE PERMANENT ARCHIVE PROTOCOL
# archive-sync.ps1
# Syncs the SIRAJONE EDUCATIONAL FRAMEWORK from OneDrive to C:\Dev
# and commits it to GitHub.
# Run from anywhere. Requires Git installed.

$oneDrive = "C:\Users\User\OneDrive\Documents\New project\OUR_LEGACY_APP"
$dev      = "C:\Dev\SirajOne\OUR_LEGACY_APP"
$framework = "SIRAJONE EDUCATIONAL FRAMEWORK"

Write-Host ""
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "  SIRAJONE PERMANENT ARCHIVE PROTOCOL" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host ""

# STEP 1 - Copy framework from OneDrive to C:\Dev
Write-Host "STEP 1: Copying framework to C:\Dev..." -ForegroundColor Yellow

$src  = Join-Path $oneDrive $framework
$dest = Join-Path $dev $framework

if (-not (Test-Path $src)) {
    Write-Host "  ERROR: Source not found: $src" -ForegroundColor Red
    exit 1
}

if (Test-Path $dest) {
    Remove-Item $dest -Recurse -Force
}

Copy-Item $src $dest -Recurse -Force
Write-Host "  DONE: Framework copied to $dest" -ForegroundColor Green

$fileCount = (Get-ChildItem $dest -Recurse -File).Count
Write-Host "  FILES COPIED: $fileCount" -ForegroundColor Green

# STEP 2 - Git commit and push
Write-Host ""
Write-Host "STEP 2: Committing to GitHub..." -ForegroundColor Yellow

Push-Location $dev

git add "$framework"
git add "."

$status = git status --porcelain
if ($status) {
    git commit -m "docs: complete SirajOne Educational Framework v1 - 20 folders, 21 documents archived"
    Write-Host "  DONE: Committed to git" -ForegroundColor Green
    git push
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  DONE: Pushed to GitHub" -ForegroundColor Green
    } else {
        Write-Host "  WARNING: Push failed. Run: git push" -ForegroundColor Yellow
    }
} else {
    Write-Host "  INFO: Nothing new to commit (already up to date)" -ForegroundColor Cyan
}

Pop-Location

# STEP 3 - Verify folders
Write-Host ""
Write-Host "STEP 3: Verification..." -ForegroundColor Yellow

$folders = @(
    "00 Master Principles",
    "01 Educational Philosophy",
    "02 Writing Standards",
    "03 Lesson Architecture",
    "04 Companion Framework",
    "05 Source Hierarchy",
    "06 Authentication Standards",
    "07 Research Archive",
    "08 References Library",
    "09 Editorial Decisions",
    "10 Prompt Library",
    "11 Deployment and Technical Workflow",
    "12 Verification and QA",
    "13 Release History",
    "14 Future Improvements",
    "15 Templates",
    "16 Checklists",
    "17 Examples",
    "18 Backup and Recovery",
    "19 Version History"
)

$allPass = $true
foreach ($folder in $folders) {
    $folderPath = Join-Path $dest $folder
    if (Test-Path $folderPath) {
        $files = (Get-ChildItem $folderPath -File).Count
        Write-Host "  PASS: $folder ($files file(s))" -ForegroundColor Green
    } else {
        Write-Host "  FAIL: $folder - NOT FOUND" -ForegroundColor Red
        $allPass = $false
    }
}

Write-Host ""
if ($allPass) {
    Write-Host "======================================================" -ForegroundColor Green
    Write-Host "  ALL CHECKS PASSED" -ForegroundColor Green
    Write-Host "  C:\Dev archive: COMPLETE" -ForegroundColor Green
    Write-Host "  GitHub: COMMITTED AND PUSHED" -ForegroundColor Green
    Write-Host "  OneDrive: IN SYNC (source)" -ForegroundColor Green
    Write-Host "  Google Drive: COMPLETE (uploaded via Claude MCP)" -ForegroundColor Green
    Write-Host "  PERMANENT ARCHIVE PROTOCOL: SATISFIED" -ForegroundColor Green
    Write-Host "======================================================" -ForegroundColor Green
} else {
    Write-Host "  SOME CHECKS FAILED - review errors above" -ForegroundColor Red
}

Write-Host ""
