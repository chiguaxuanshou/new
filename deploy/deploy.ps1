[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "   Step 2: Deploy and Start" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

$SERVER_IP = "123.60.133.111"
$SERVER_USER = "root"

Write-Host "Connecting to server..." -ForegroundColor Cyan
Write-Host "Enter server root password when prompted" -ForegroundColor Yellow
Write-Host ""

ssh -o StrictHostKeyChecking=no "$SERVER_USER@$SERVER_IP" "chmod +x /root/server_setup.sh && /root/server_setup.sh"

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "[Error] Deploy failed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "   Deploy Success!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Game is now online:" -ForegroundColor White
Write-Host ""
Write-Host "URL: http://$SERVER_IP" -ForegroundColor Cyan
Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "Press Enter to exit..." -ForegroundColor Gray
Read-Host
