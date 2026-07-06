@echo off
chcp 65001 >nul
title 吸血鬼幸存者 - 服务器部署工具
color 0A

echo ==========================================
echo    吸血鬼幸存者 - 服务器部署工具
echo ==========================================
echo.

REM 配置服务器信息
set SERVER_IP=123.60.133.111
set SERVER_USER=root
set SERVER_PORT=22
set REMOTE_PATH=/opt/vampire-survivors

echo [配置信息]
echo 服务器 IP: %SERVER_IP%
echo 服务器用户: %SERVER_USER%
echo 远程路径: %REMOTE_PATH%
echo.

REM 检查是否安装了 SSH
where ssh >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [错误] 未检测到 SSH 客户端！
    echo.
    echo 请安装 OpenSSH：
    echo 1. 打开"设置" ^> "应用" ^> "可选功能"
    echo 2. 点击"添加功能"
    echo 3. 搜索并安装"OpenSSH 客户端"
    echo 4. 重新运行此脚本
    echo.
    pause
    exit /b 1
)

echo [步骤 1/5] 测试服务器连接...
echo.
ssh -o ConnectTimeout=5 -o StrictHostKeyChecking=no %SERVER_USER%@%SERVER_IP% "echo 连接成功" >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [警告] 无法连接到服务器！
    echo.
    echo 可能的原因：
    echo 1. 服务器 IP 地址不正确
    echo 2. SSH 服务未启动
    echo 3. 防火墙阻止了连接
    echo 4. 需要输入密码（首次连接）
    echo.
    echo 正在尝试首次连接（需要手动输入密码）...
    echo.
    ssh -o StrictHostKeyChecking=accept-new %SERVER_USER%@%SERVER_IP% "echo 连接成功"
    if %ERRORLEVEL% neq 0 (
        echo.
        echo [错误] 连接失败！请检查服务器配置。
        pause
        exit /b 1
    )
)
echo [成功] 服务器连接正常！
echo.

echo [步骤 2/5] 在服务器上创建目录...
ssh %SERVER_USER%@%SERVER_IP% "mkdir -p %REMOTE_PATH%"
if %ERRORLEVEL% neq 0 (
    echo [错误] 无法创建远程目录！
    pause
    exit /b 1
)
echo [成功] 目录创建完成！
echo.

echo [步骤 3/5] 上传项目文件...
echo 这可能需要几分钟，请耐心等待...
echo.

REM 使用 scp 上传文件
scp -r -o StrictHostKeyChecking=no ^
    --exclude="node_modules" ^
    --exclude=".git" ^
    --exclude="*.log" ^
    "%~dp0..\*" ^
    %SERVER_USER%@%SERVER_IP%:%REMOTE_PATH%

if %ERRORLEVEL% neq 0 (
    echo.
    echo [警告] scp 命令不支持 --exclude 参数，改用 rsync...
    echo.
    
    REM 检查是否安装了 rsync
    where rsync >nul 2>nul
    if %ERRORLEVEL% neq 0 (
        echo [错误] 未安装 rsync！
        echo.
        echo 请安装 rsync for Windows：
        echo https://www.itefix.no/cwrsync/
        echo.
        echo 或者手动使用 FTP 工具上传文件。
        pause
        exit /b 1
    )
    
    rsync -avz --progress ^
        --exclude="node_modules" ^
        --exclude=".git" ^
        --exclude="*.log" ^
        "%~dp0..\\" ^
        %SERVER_USER%@%SERVER_IP%:%REMOTE_PATH%
    
    if %ERRORLEVEL% neq 0 (
        echo [错误] 文件上传失败！
        pause
        exit /b 1
    )
)

echo.
echo [成功] 文件上传完成！
echo.

echo [步骤 4/5] 上传部署脚本...
scp -o StrictHostKeyChecking=no "%~dp0server-setup.sh" %SERVER_USER%@%SERVER_IP%:%REMOTE_PATH%
if %ERRORLEVEL% neq 0 (
    echo [警告] 部署脚本上传失败，继续执行...
) else (
    echo [成功] 部署脚本上传完成！
)
echo.

echo [步骤 5/5] 在服务器上执行部署...
echo.
ssh %SERVER_USER%@%SERVER_IP% "cd %REMOTE_PATH% && chmod +x server-setup.sh && ./server-setup.sh"

if %ERRORLEVEL% neq 0 (
    echo.
    echo [警告] 自动部署失败！
    echo.
    echo 你可以手动登录服务器执行以下命令：
    echo ssh %SERVER_USER%@%SERVER_IP%
    echo cd %REMOTE_PATH%
    echo chmod +x server-setup.sh
    echo ./server-setup.sh
    echo.
) else (
    echo.
    echo ==========================================
    echo    部署成功！
    echo ==========================================
    echo.
    echo 游戏已部署到服务器！
    echo.
    echo 访问地址：http://%SERVER_IP%:8000
    echo.
    echo 管理命令：
    echo   启动游戏：ssh %SERVER_USER%@%SERVER_IP% "cd %REMOTE_PATH% && npm run serve"
    echo   停止游戏：ssh %SERVER_USER%@%SERVER_IP% "pkill -f 'http.server 8000'"
    echo   查看日志：ssh %SERVER_USER%@%SERVER_IP% "cd %REMOTE_PATH% && tail -f game.log"
    echo.
)

echo 按任意键退出...
pause >nul
