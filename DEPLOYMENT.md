# Deployment Guide

## Deployment Targets

### Option 1: Vercel (Recommended)

**Best for**: Quick deployment with minimal setup

#### Prerequisites
- Vercel account (free)
- GitHub repository

#### Setup

1. Connect GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard:
   - `DATABASE_URL`
   - `API_URL`

3. Deploy backend

Backend requires custom setup on Vercel since it uses Express.

#### Alternative: Deploy on Traditional Server

### Option 2: Traditional Server (AWS, Linode, DigitalOcean)

#### Backend Setup

\`\`\`bash
# SSH into server
ssh user@server-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repository
git clone <repo-url>
cd fueleu-maritime/backend

# Install dependencies
npm ci

# Setup environment
cat > .env << EOF
DATABASE_URL=postgresql://user:pass@db-server:5432/fueleu
PORT=3001
NODE_ENV=production
EOF

# Build
npm run build

# Use PM2 for process management
npm install -g pm2
pm2 start dist/infrastructure/server/index.js --name "fueleu-backend"
pm2 save
pm2 startup
\`\`\`

#### Frontend Setup

\`\`\`bash
# Build frontend
cd ../frontend
npm ci
npm run build

# Serve with nginx
sudo apt-get install nginx

# Configure nginx
sudo tee /etc/nginx/sites-available/fueleu << EOF
server {
    listen 80;
    server_name your-domain.com;

    location / {
        root /home/user/fueleu-maritime/frontend/dist;
        try_files \$uri \$uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:3001;
    }
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/fueleu /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
\`\`\`

### Option 3: Docker Deployment

#### Build Images

\`\`\`bash
# Backend
docker build -t fueleu-backend:latest backend/

# Frontend
docker build -t fueleu-frontend:latest frontend/

# Push to registry
docker tag fueleu-backend:latest your-registry/fueleu-backend:latest
docker push your-registry/fueleu-backend:latest
\`\`\`

#### Docker Compose

\`\`\`yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: fueleu
      POSTGRES_PASSWORD: secure-password
    volumes:
      - postgres-data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    image: your-registry/fueleu-backend:latest
    environment:
      DATABASE_URL: postgresql://postgres:secure-password@postgres:5432/fueleu
      PORT: 3001
      NODE_ENV: production
    ports:
      - "3001:3001"
    depends_on:
      - postgres
    restart: always

  frontend:
    image: your-registry/fueleu-frontend:latest
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: always

volumes:
  postgres-data:
\`\`\`

Deploy with:
\`\`\`bash
docker-compose up -d
docker-compose logs -f
\`\`\`

## Environment Variables for Production

### Backend (.env.production)

\`\`\`env
DATABASE_URL=postgresql://prod_user:secure_password@prod-db:5432/fueleu
PORT=3001
NODE_ENV=production
API_URL=https://api.your-domain.com
\`\`\`

### Security

- Use strong passwords (min 32 chars)
- Store secrets in secrets manager (AWS Secrets Manager, etc.)
- Use environment-specific configs
- Rotate credentials regularly

## SSL/HTTPS Setup

Using Let's Encrypt with Certbot:

\`\`\`bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d your-domain.com
sudo certbot renew --dry-run  # Test auto-renewal
\`\`\`

Update nginx config:

\`\`\`nginx
server {
    listen 443 ssl;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    location / {
        root /home/user/fueleu-maritime/frontend/dist;
        try_files \$uri \$uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:3001;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://\$server_name\$request_uri;
}
\`\`\`

## Database Backups

### Automated Backups

\`\`\`bash
# Create backup script
cat > /home/user/backup-db.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/home/user/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
pg_dump postgresql://user:pass@localhost:5432/fueleu | gzip > $BACKUP_DIR/fueleu_$TIMESTAMP.sql.gz

# Keep only last 7 days
find $BACKUP_DIR -name "fueleu_*.sql.gz" -mtime +7 -delete
EOF

chmod +x /home/user/backup-db.sh

# Schedule with cron (daily at 2 AM)
(crontab -l 2>/dev/null; echo "0 2 * * * /home/user/backup-db.sh") | crontab -
\`\`\`

## Monitoring & Logging

### PM2 Monitoring

\`\`\`bash
# View processes
pm2 list

# View logs
pm2 logs fueleu-backend

# Monitor CPU/memory
pm2 monit
\`\`\`

### Application Logging

Update backend to log to file:

\`\`\`typescript
import fs from 'fs';

const logStream = fs.createWriteStream('logs/app.log', { flags: 'a' });

app.use((req, res, next) => {
  const log = \`[\${new Date().toISOString()}] \${req.method} \${req.path}\\n\`;
  logStream.write(log);
  next();
});
\`\`\`

## Performance Optimization

### Database
\`\`\`bash
# Analyze query performance
EXPLAIN ANALYZE SELECT * FROM routes WHERE year = 2024;

# Rebuild indexes
REINDEX TABLE routes;

# Vacuum
VACUUM ANALYZE;
\`\`\`

### Frontend
- Minified build in `frontend/dist`
- Enable gzip compression in nginx
- Use CDN for static assets

### Caching Headers

\`\`\`nginx
location ~* \.js$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location ~* \.css$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
\`\`\`

## Monitoring Checklist

- [ ] Verify both services running: \`curl http://localhost:3001/health\`
- [ ] Check database connectivity
- [ ] Monitor logs for errors
- [ ] Test from external IP
- [ ] Verify SSL certificate validity
- [ ] Check disk space
- [ ] Monitor CPU/memory usage
- [ ] Test database backups restore

## Troubleshooting Production Issues

### Service Won't Start
\`\`\`bash
# Check error logs
pm2 logs fueleu-backend --err

# Check port in use
lsof -i :3001

# Restart service
pm2 restart fueleu-backend
\`\`\`

### Database Connection Issues
\`\`\`bash
# Test connection
psql \$DATABASE_URL -c "SELECT version();"

# Check connection limit
psql \$DATABASE_URL -c "SELECT count(*) FROM pg_stat_activity;"
\`\`\`

### High Memory Usage
\`\`\`bash
# Identify process
top -p \`pgrep -f "node"\`

# Increase Node memory limit
NODE_OPTIONS="--max-old-space-size=2048" pm2 start dist/infrastructure/server/index.js
\`\`\`

## Rollback Plan

### Quick Rollback
\`\`\`bash
# Keep previous version running
docker run --name fueleu-backend-v0.9.0 your-registry/fueleu-backend:v0.9.0

# Switch nginx to old version
# Update upstream in nginx config
sudo systemctl reload nginx
\`\`\`

## Scaling Considerations

- Horizontal scaling: Run multiple backend instances behind load balancer
- Database: Consider read replicas for high-traffic reads
- Cache: Add Redis for compliance balance caching
- CDN: Use for frontend assets distribution
