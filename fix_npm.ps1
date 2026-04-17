# 1. Ensure PATH is correct for this session
$nodePath = "C:\Program Files\nodejs"
if ($env:Path -notlike "*$nodePath*") {
    $env:Path = "$nodePath;" + $env:Path
}

Write-Host "--- Fixing NPM Installation ---" -ForegroundColor Cyan

# 2. Handle EPERM by trying to clear specific problematic folders if they exist
# We use -ErrorAction SilentlyContinue because some items might be locked
Write-Host "Attempting to clear npm cache to fix network issues..." -ForegroundColor Cyan
& "C:\Program Files\nodejs\npm.cmd" cache clean --force

# 3. Retry Installation with better settings
Write-Host "Retrying 'npm install'. Please ensure no other programs (like VS Code or old terminals) are using the node_modules folder." -ForegroundColor Yellow
Write-Host "This may take a few minutes depending on your connection..." -ForegroundColor Cyan

# Using --fetch-retries to handle transient ECONNRESET
& "C:\Program Files\nodejs\npm.cmd" install --fetch-retries 10 --fetch-retry-mintimeout 20000 --fetch-retry-maxtimeout 120000

# 4. Verification
if (Test-Path "node_modules/.bin/next") {
    Write-Host "`nSUCCESS: Next.js is now installed correctly!" -ForegroundColor Green
    Write-Host "You can now run: npm run dev" -ForegroundColor Green
} else {
    Write-Host "`nWARNING: 'next' binary not found in node_modules/.bin." -ForegroundColor Red
    Write-Host "The installation may have failed again. Check the errors above." -ForegroundColor Yellow
    Write-Host "Try running this command manually if it keeps failing: npm install" -ForegroundColor Cyan
}
