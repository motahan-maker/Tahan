# Portfolio Website - Deployment Guide

## Quick Start

### Local Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open browser to http://localhost:3000
```

### Production Build

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## Deployment Options

### 1. Vercel (Recommended)

**Advantages:**
- Zero-configuration deployment
- Automatic HTTPS
- Global CDN
- Serverless functions
- Free tier available

**Steps:**
1. Push code to GitHub
2. Sign up at vercel.com
3. Import repository
4. Click Deploy

### 2. Netlify

**Steps:**
1. Build locally: `pnpm build`
2. Deploy the `.next` folder to Netlify
3. Set build command: `pnpm build`
4. Set publish directory: `.next`

### 3. Docker

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

### 4. Self-Hosted (Ubuntu/Linux)

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install pnpm
npm install -g pnpm

# Clone and setup
git clone <your-repo>
cd portfolio-site
pnpm install
pnpm build

# Use PM2 for process management
npm install -g pm2
pm2 start "pnpm start" --name portfolio
pm2 startup
pm2 save

# Setup Nginx reverse proxy
sudo apt-get install nginx
# Configure /etc/nginx/sites-available/default
# Proxy to localhost:3000
```

## Environment Variables

Create `.env.local` if needed:

```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## Performance Tips

1. **Image Optimization**
   - Use WebP format for profile photo
   - Compress images before uploading

2. **Caching**
   - Set cache headers in deployment
   - Use CDN for static assets

3. **Analytics**
   - Add Google Analytics
   - Monitor performance with Vercel Analytics

## SSL/HTTPS

- Vercel: Automatic
- Netlify: Automatic
- Self-hosted: Use Let's Encrypt with Certbot

## Monitoring

- Check deployment logs
- Monitor error rates
- Set up uptime monitoring
- Use Sentry for error tracking

## Updates

To update the website:

1. Make changes locally
2. Test with `pnpm dev`
3. Commit and push to GitHub
4. Deployment platform auto-deploys

## Troubleshooting

**Build fails:**
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && pnpm install`

**Port 3000 already in use:**
- Kill process: `lsof -ti:3000 | xargs kill -9`
- Or use different port: `PORT=3001 pnpm dev`

**Module not found errors:**
- Run `pnpm install` again
- Check import paths are correct

## Support

For issues or questions, contact:
- Email: stemsecondry@gmail.com
- WhatsApp: +201018172606
