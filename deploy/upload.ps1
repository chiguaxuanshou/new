[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "   Step 1: Upload Game Files" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

$SERVER_IP = "123.60.133.111"
$SERVER_USER = "root"
$PROJECT_DIR = Split-Path -Parent $PSScriptRoot

Set-Location $PROJECT_DIR

Write-Host "[1/3] Packaging game files..." -ForegroundColor Cyan

if (Test-Path "game-deploy.tar.gz") {
    Remove-Item "game-deploy.tar.gz" -Force
}

tar -czf game-deploy.tar.gz --exclude="node_modules" --exclude=".git" --exclude="deploy" --exclude="*.log" .

if (-not (Test-Path "game-deploy.tar.gz")) {
    Write-Host "[Error] Package failed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "[OK] Package complete!" -ForegroundColor Green
Write-Host ""

Write-Host "[2/3] Uploading to server..." -ForegroundColor Cyan
Write-Host "Enter server root password when prompted" -ForegroundColor Yellow
Write-Host ""

scp -o StrictHostKeyChecking=no game-deploy.tar.gz "$SERVER_USER@${SERVER_IP}:/root/"

if ($LASTEXITCODE -ne 0) {
    Write-Host "[Error] Upload failed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "[OK] Upload complete!" -ForegroundColor Green
Write-Host ""

Write-Host "[3/3] Uploading setup script..." -ForegroundColor Cyan

$scriptPath = Join-Path $PSScriptRoot "server_setup.sh"
scp -o StrictHostKeyChecking=no $scriptPath "$SERVER_USER@${SERVER_IP}:/root/"

if ($LASTEXITCODE -ne 0) {
    Write-Host "[Error] Script upload failed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "   Step 1 Complete!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Now running Step 2..." -ForegroundColor Yellow
Write-Host ""
Start-Sleep -Seconds 2
