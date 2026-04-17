# --- GitHub Push Script for Mall Interative ---

# 1. Ensure Path Environment is set for the current session
$system32 = "C:\Windows\System32"
$powershellPath = "C:\Windows\System32\WindowsPowerShell\v1.0"
$gitPath = "C:\Program Files\Git\cmd"

$pathsToAdd = @($system32, $powershellPath, $gitPath)
foreach ($p in $pathsToAdd) {
    if ($env:Path -notlike "*$p*") {
        $env:Path = "$p;" + $env:Path
    }
}

Write-Host "`n--- Git Configuration Check ---" -ForegroundColor Cyan

# 2. Check if git is installed
if (!(Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Git command not found. Please install Git for Windows." -ForegroundColor Red
    exit
}

# 3. Initialize Git if not already done
if (!(Test-Path ".git")) {
    Write-Host "Initializing new Git repository..." -ForegroundColor Cyan
    git init
} else {
    Write-Host "Git repository already initialized." -ForegroundColor Green
}

# 4. Configure User Identity if not set (to prevent commit failure)
$userEmail = git config user.email
$userName = git config user.name

if ([string]::IsNullOrWhiteSpace($userEmail)) {
    Write-Host "Setting temporary git email..." -ForegroundColor Yellow
    git config user.email "karthik.cmd@example.com"
}
if ([string]::IsNullOrWhiteSpace($userName)) {
    Write-Host "Setting temporary git name..." -ForegroundColor Yellow
    git config user.name "Karthik"
}

# 5. Stage files
Write-Host "Staging all files (honoring .gitignore)..." -ForegroundColor Cyan
git add .

# 6. Commit
Write-Host "Committing changes..." -ForegroundColor Cyan
git commit -m "Initialize Mall Interative project - First Commit"

# 7. Setup Branch
Write-Host "Switching to main branch..." -ForegroundColor Cyan
git branch -M main

# 8. Setup Remote
$remoteUrl = "https://github.com/karthikk20234119-cmd/Mall_Project.git"
$existingRemote = git remote get-url origin 2>$null

if ($existingRemote) {
    if ($existingRemote -ne $remoteUrl) {
        Write-Host "Updating remote origin URL to: $remoteUrl" -ForegroundColor Yellow
        git remote set-url origin $remoteUrl
    }
} else {
    Write-Host "Adding remote origin: $remoteUrl" -ForegroundColor Cyan
    git remote add origin $remoteUrl
}

# 9. Push to GitHub
Write-Host "`n--- Pushing to GitHub ---" -ForegroundColor Cyan
Write-Host "Note: If prompted, please enter your GitHub credentials or Personal Access Token (PAT)." -ForegroundColor Yellow

# We use -u to set upstream for the first push
git push -u origin main

Write-Host "`nDone! Your project should now be available at: $remoteUrl" -ForegroundColor Green
