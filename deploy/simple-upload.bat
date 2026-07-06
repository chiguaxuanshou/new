@echo off
chcp 65001 >nul
title 吸血鬼幸存者 - 简单上传工具
color 0B

echo ==========================================
echo    吸血鬼幸存者 - 简单上传工具
echo ==========================================
echo.
echo 这个工具将帮你把游戏上传到服务器
echo 服务器 IP: 123.60.133.111
echo.

REM 配置
set SERVER_IP=123.60.133.111
set SERVER_USER=root
set REMOTE_PATH=/opt/vampire-survivors

echo [准备开始]
echo.
echo 请确保：
echo 1. 你知道服务器的 root 密码
echo 2. 服务器已开启 SSH 服务（默认端口 22）
echo 3. 网络连接正常
echo.
pause

echo.
echo [步骤 1] 测试连接服务器...
echo.
echo 正在连接服务器，如果需要输入密码，请输入服务器的 root 密码：
echo.

ssh %SERVER_USER%@%SERVER_IP% "echo 连接成功！"

if %ERRORLEVEL% neq 0 (
    echo.
    echo [失败] 无法连接到服务器！
    echo.
    echo 请检查：
    echo 1. 服务器 IP 是否正确：123.60.133.111
    echo 2. 密码是否正确
    echo 3. 服务器是否允许 SSH 连接
    echo.
    pause
    exit /b 1
)

echo.
echo [步骤 2] 在服务器上创建游戏目录...
ssh %SERVER_USER%@%SERVER_IP% "mkdir -p %REMOTE_PATH%"

echo.
echo [步骤 3] 开始上传游戏文件...
echo 这可能需要 2-5 分钟，请耐心等待...
echo.

REM 使用 scp 上传整个项目
scp -r "%~dp0..\*" %SERVER_USER%@%SERVER_IP%:%REMOTE_PATH%

if %ERRORLEVEL% neq 0 (
    echo.
    echo [失败] 文件上传失败！
    pause
    exit /b 1
)

echo.
echo [成功] 文件上传完成！
echo.

echo [步骤 4] 上传服务器配置脚本...
scp "%~dp0server-setup.sh" %SERVER_USER%@%SERVER_IP%:%REMOTE_PATH%

echo.
echo [步骤 5] 在服务器上安装和配置...
echo 这可能需要 3-10 分钟，请耐心等待...
echo.

ssh %SERVER_USER%@%SERVER_IP% "cd %REMOTE_PATH% && chmod +x server-setup.sh && ./server-setup.sh"

if %ERRORLEVEL% neq 0 (
    echo.
    echo [警告] 自动配置失败！
    echo.
    echo 你可以手动登录服务器完成配置：
    echo.
    echo 1. 打开命令提示符或 PowerShell
    echo 2. 输入：ssh %SERVER_USER%@%SERVER_IP%
    echo 3. 输入密码
    echo 4. 执行以下命令：
    echo    cd %REMOTE_PATH%
    echo    chmod +x server-setup.sh
    echo    ./server-setup.sh
    echo.
) else (
    echo.
    echo ==========================================
    echo    部署成功！
    echo ==========================================
    echo.
    echo 游戏已成功部署到服务器！
    echo.
    echo 现在你可以在浏览器中访问：
    echo http://%SERVER_IP%:8000
    echo.
    echo 把这个地址发给朋友，他们也可以玩！
    echo.
)

echo 按任意键退出...
pause >nul
