# ==========================================
#    吸血鬼幸存者 - 部署工具 (步骤 1/2)
# ==========================================

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "   吸血鬼幸存者 - 部署工具 (步骤 1/2)" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "本脚本将自动完成以下操作：" -ForegroundColor Yellow
Write-Host "1. 将游戏打包成压缩包" -ForegroundColor White
Write-Host "2. 将压缩包上传到服务器 (123.60.133.111)" -ForegroundColor White
Write-Host ""

$SERVER_IP = "123.60.133.111"
$SERVER_USER = "root"
$PROJECT_DIR = Split-Path -Parent $PSScriptRoot

# 检查 SSH 是否可用
$sshExists = Get-Command ssh -ErrorAction SilentlyContinue
if (-not $sshExists) {
    Write-Host "[错误] 未检测到 SSH 工具！" -ForegroundColor Red
    Write-Host "请安装 OpenSSH：设置 -> 应用 -> 可选功能 -> 添加'OpenSSH 客户端'" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "按回车键退出"
    exit 1
}

# 切换到项目目录
Set-Location $PROJECT_DIR

Write-Host "[1/3] 正在打包游戏文件 (这可能需要 10 秒)..." -ForegroundColor Cyan

# 删除旧的压缩包
if (Test-Path "game-deploy.tar.gz") {
    Remove-Item "game-deploy.tar.gz" -Force
}

# 打包文件（排除不需要的目录）
tar -czf game-deploy.tar.gz --exclude="node_modules" --exclude=".git" --exclude="deploy" --exclude="*.log" .

if (-not (Test-Path "game-deploy.tar.gz")) {
    Write-Host "[错误] 打包失败！请检查是否有文件被占用。" -ForegroundColor Red
    Write-Host ""
    Read-Host "按回车键退出"
    exit 1
}

Write-Host "[成功] 打包完成！" -ForegroundColor Green
Write-Host ""

Write-Host "[2/3] 正在上传压缩包到服务器..." -ForegroundColor Cyan
Write-Host "提示：此时会弹出密码输入框，请输入服务器的 root 密码（输入时不可见，输完回车即可）" -ForegroundColor Yellow
Write-Host ""

# 上传压缩包
ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_IP "echo test" 2>&1 | Out-Null
scp -o StrictHostKeyChecking=no game-deploy.tar.gz "$SERVER_USER@${SERVER_IP}:/root/"

if ($LASTEXITCODE -ne 0) {
    Write-Host "[错误] 上传失败！请检查服务器 IP 和密码是否正确。" -ForegroundColor Red
    Write-Host ""
    Read-Host "按回车键退出"
    exit 1
}

Write-Host "[成功] 上传完成！" -ForegroundColor Green
Write-Host ""

Write-Host "[3/3] 正在上传服务器配置脚本..." -ForegroundColor Cyan

$scriptPath = Join-Path $PSScriptRoot "server_setup.sh"
scp -o StrictHostKeyChecking=no $scriptPath "$SERVER_USER@${SERVER_IP}:/root/"

if ($LASTEXITCODE -ne 0) {
    Write-Host "[错误] 配置脚本上传失败！" -ForegroundColor Red
    Write-Host ""
    Read-Host "按回车键退出"
    exit 1
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "   步骤 1 完成！" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "文件已成功上传到服务器。" -ForegroundColor White
Write-Host "请关闭此窗口，然后双击运行【2_远程部署并启动.ps1】" -ForegroundColor Yellow
Write-Host ""
Read-Host "按回车键退出"
