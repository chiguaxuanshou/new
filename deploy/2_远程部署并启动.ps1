# ==========================================
#    吸血鬼幸存者 - 部署工具 (步骤 2/2)
# ==========================================

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "   吸血鬼幸存者 - 部署工具 (步骤 2/2)" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "本脚本将远程连接服务器，自动完成：" -ForegroundColor Yellow
Write-Host "1. 安装 Nginx 网站服务器" -ForegroundColor White
Write-Host "2. 解压游戏文件" -ForegroundColor White
Write-Host "3. 配置并启动网站" -ForegroundColor White
Write-Host ""

$SERVER_IP = "123.60.133.111"
$SERVER_USER = "root"

Write-Host "正在连接服务器并执行部署..." -ForegroundColor Cyan
Write-Host "提示：此时会弹出密码输入框，请输入服务器的 root 密码" -ForegroundColor Yellow
Write-Host ""

# 远程执行部署脚本
ssh -o StrictHostKeyChecking=no "$SERVER_USER@$SERVER_IP" "chmod +x /root/server_setup.sh && /root/server_setup.sh"

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "[错误] 远程部署失败！" -ForegroundColor Red
    Write-Host "可能是服务器系统不支持或网络中断。" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "按回车键退出"
    exit 1
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "   部署成功！游戏已上线！" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "你的游戏已经可以在互联网上访问了：" -ForegroundColor White
Write-Host ""
Write-Host "访问地址：http://$SERVER_IP" -ForegroundColor Cyan
Write-Host ""
Write-Host "把这个地址发给朋友，他们也可以玩！" -ForegroundColor Yellow
Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "按回车键退出..." -ForegroundColor Gray
Read-Host
