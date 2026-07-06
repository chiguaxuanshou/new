#!/bin/bash

GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${GREEN}[1/5] Extracting game files...${NC}"
mkdir -p /var/www/html/vampire
rm -rf /var/www/html/vampire/*
tar -xzf /root/game-deploy.tar.gz -C /var/www/html/vampire/
chmod -R 755 /var/www/html/vampire

echo -e "${GREEN}[2/5] Installing Nginx...${NC}"
if command -v apt-get &> /dev/null; then
    apt-get update -y
    apt-get install -y nginx
elif command -v yum &> /dev/null; then
    yum install -y epel-release
    yum install -y nginx
elif command -v dnf &> /dev/null; then
    dnf install -y nginx
else
    echo -e "${RED}Package manager not found${NC}"
    exit 1
fi

echo -e "${GREEN}[3/5] Configuring Nginx...${NC}"
cat > /etc/nginx/conf.d/vampire.conf << 'EOF'
server {
    listen 80;
    server_name _;

    root /var/www/html/vampire;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
EOF

rm -f /etc/nginx/sites-enabled/default
rm -f /etc/nginx/conf.d/default.conf

echo -e "${GREEN}[4/5] Configuring firewall...${NC}"
if command -v ufw &> /dev/null; then
    ufw allow 'Nginx Full'
elif command -v firewall-cmd &> /dev/null; then
    firewall-cmd --permanent --add-service=http
    firewall-cmd --reload
fi

echo -e "${GREEN}[5/5] Starting Nginx...${NC}"
systemctl restart nginx
systemctl enable nginx

PUBLIC_IP=$(curl -s ifconfig.me)

echo ""
echo "=========================================="
echo -e "${GREEN}  Deploy Success!${NC}"
echo "=========================================="
echo ""
echo "Game URL: http://${PUBLIC_IP}"
echo ""

rm -f /root/game-deploy.tar.gz
rm -f /root/server_setup.sh

echo "Done!"
