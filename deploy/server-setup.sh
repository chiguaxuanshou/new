#!/bin/bash

# ==========================================
#    吸血鬼幸存者 - 服务器设置脚本
# ==========================================

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 打印函数
print_info() {
    echo -e "${BLUE}[信息]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[成功]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[警告]${NC} $1"
}

print_error() {
    echo -e "${RED}[错误]${NC} $1"
}

# 游戏目录
GAME_DIR=$(pwd)
GAME_PORT=8000

echo "=========================================="
echo "   吸血鬼幸存者 - 服务器设置"
echo "=========================================="
echo ""

# 检查是否以 root 运行
if [ "$EUID" -eq 0 ]; then
    print_warning "检测到以 root 用户运行，建议创建专用用户"
    read -p "是否继续以 root 运行？(y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# 步骤 1: 更新系统
print_info "步骤 1/6: 更新系统包..."
if command -v apt-get &> /dev/null; then
    sudo apt-get update -y
    print_success "APT 包更新完成"
elif command -v yum &> /dev/null; then
    sudo yum update -y
    print_success "YUM 包更新完成"
elif command -v dnf &> /dev/null; then
    sudo dnf update -y
    print_success "DNF 包更新完成"
else
    print_warning "未识别的包管理器，跳过系统更新"
fi
echo ""

# 步骤 2: 安装 Node.js
print_info "步骤 2/6: 检查 Node.js..."
if ! command -v node &> /dev/null; then
    print_info "正在安装 Node.js..."
    if command -v apt-get &> /dev/null; then
        curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
        sudo apt-get install -y nodejs
    elif command -v yum &> /dev/null; then
        curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
        sudo yum install -y nodejs
    elif command -v dnf &> /dev/null; then
        sudo dnf install -y nodejs
    fi
    
    if command -v node &> /dev/null; then
        print_success "Node.js 安装成功: $(node --version)"
    else
        print_error "Node.js 安装失败！"
        exit 1
    fi
else
    print_success "Node.js 已安装: $(node --version)"
fi
echo ""

# 步骤 3: 安装依赖
print_info "步骤 3/6: 安装项目依赖..."
if [ -f "package.json" ]; then
    npm install --production
    if [ $? -eq 0 ]; then
        print_success "依赖安装完成"
    else
        print_error "依赖安装失败！"
        exit 1
    fi
else
    print_error "未找到 package.json 文件！"
    exit 1
fi
echo ""

# 步骤 4: 配置防火墙
print_info "步骤 4/6: 配置防火墙..."
if command -v ufw &> /dev/null; then
    sudo ufw allow $GAME_PORT/tcp
    print_success "UFW 防火墙已开放端口 $GAME_PORT"
elif command -v firewall-cmd &> /dev/null; then
    sudo firewall-cmd --permanent --add-port=$GAME_PORT/tcp
    sudo firewall-cmd --reload
    print_success "Firewalld 已开放端口 $GAME_PORT"
else
    print_warning "未检测到防火墙工具，请手动开放端口 $GAME_PORT"
fi
echo ""

# 步骤 5: 创建 systemd 服务
print_info "步骤 5/6: 创建系统服务..."
SERVICE_FILE="/etc/systemd/system/vampire-survivors.service"

sudo tee $SERVICE_FILE > /dev/null <<EOF
[Unit]
Description=Vampire Survivors Game Server
After=network.target

[Service]
Type=simple
User=$(whoami)
WorkingDirectory=$GAME_DIR
ExecStart=/usr/bin/python3 -m http.server $GAME_PORT
Restart=always
RestartSec=10
StandardOutput=append:$GAME_DIR/game.log
StandardError=append:$GAME_DIR/error.log

[Install]
WantedBy=multi-user.target
EOF

if [ -f "$SERVICE_FILE" ]; then
    sudo systemctl daemon-reload
    sudo systemctl enable vampire-survivors
    print_success "系统服务创建成功"
else
    print_error "系统服务创建失败！"
fi
echo ""

# 步骤 6: 启动服务
print_info "步骤 6/6: 启动游戏服务..."
sudo systemctl start vampire-survivors

if [ $? -eq 0 ]; then
    print_success "游戏服务启动成功！"
else
    print_error "游戏服务启动失败！"
fi
echo ""

# 获取服务器 IP
SERVER_IP=$(hostname -I | awk '{print $1}')

echo "=========================================="
echo -e "   ${GREEN}部署完成！${NC}"
echo "=========================================="
echo ""
echo "游戏已部署到服务器！"
echo ""
echo "访问地址："
echo "  本地: http://localhost:$GAME_PORT"
echo "  公网: http://$SERVER_IP:$GAME_PORT"
echo ""
echo "管理命令："
echo "  启动游戏: sudo systemctl start vampire-survivors"
echo "  停止游戏: sudo systemctl stop vampire-survivors"
echo "  重启游戏: sudo systemctl restart vampire-survivors"
echo "  查看状态: sudo systemctl status vampire-survivors"
echo "  查看日志: tail -f $GAME_DIR/game.log"
echo ""
echo "常用命令："
echo "  查看错误日志: tail -f $GAME_DIR/error.log"
echo "  修改端口: 编辑 $SERVICE_FILE 中的 ExecStart 行"
echo ""
