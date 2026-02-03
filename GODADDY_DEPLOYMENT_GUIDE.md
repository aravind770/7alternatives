# 7 Alternatives - GoDaddy Deployment Guide

## Overview
This guide will help you deploy the 7 Alternatives Next.js website to your GoDaddy hosting account.

## Prerequisites
- GoDaddy hosting account for www.7alternatives.com
- GoDaddy login: aravi173@gmail.com (updated to aravind@venitconsulting.com)
- FTP/cPanel access to your hosting account
- Node.js support on your GoDaddy hosting plan

## Step 1: Check Your GoDaddy Hosting Plan

**IMPORTANT**: First, verify your GoDaddy hosting supports Node.js:

1. Log into GoDaddy: https://www.godaddy.com/
2. Go to **My Products** → **Hosting**
3. Click on your 7alternatives.com hosting
4. Look for:
   - **Node.js support** (required for Next.js)
   - **cPanel access** (for file management)
   - **SSH access** (recommended for easier deployment)

**If your plan doesn't support Node.js**:
- You may need to upgrade to a plan that supports Node.js
- Or consider deploying to Vercel (easier alternative)

## Step 2: Build the Project for Production

The project has already been built. The production files are in the `.next` directory.

## Step 3: Prepare Files for Upload

You have two deployment options:

### Option A: Deploy as Static Export (Easiest)
This converts the Next.js app to static HTML files that work on any hosting.

**Steps**:
1. Update `next.config.ts` to enable static export:
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Disable dynamic features
  dynamicParams: true,
};

export default nextConfig;
```

2. Rebuild the project:
```bash
npm run build
```

3. This creates an `out/` directory with static HTML files

4. Upload the `out/` directory contents to your GoDaddy hosting

### Option B: Deploy with Node.js (Full Next.js Features)
This requires Node.js support on your GoDaddy hosting.

**Steps**:
1. Upload entire project to GoDaddy
2. Install dependencies on server: `npm install`
3. Build on server: `npm run build`
4. Start the server: `npm start`

## Step 4: Upload to GoDaddy via cPanel

### Using cPanel File Manager (Easiest):

1. Log into GoDaddy cPanel:
   - Go to https://www.godaddy.com/
   - Click **My Products** → **Hosting**
   - Click **Manage** on your hosting
   - Click **cPanel** button

2. In cPanel, click **File Manager**

3. Navigate to `public_html` folder (this is your website root)

4. Upload files:
   - If using static export: Upload contents of `out/` folder
   - If using Node.js: Upload entire project

5. Set permissions:
   - Folders: 755
   - Files: 644

### Using FTP (Alternative):

1. Get FTP credentials from GoDaddy cPanel:
   - Go to cPanel → FTP Accounts
   - Note your FTP hostname, username, password

2. Use FTP client (FileZilla, WinSCP, etc.):
   - Connect to FTP server
   - Navigate to `public_html`
   - Upload files

3. Set permissions:
   - Folders: 755
   - Files: 644

## Step 5: Configure .htaccess (For Static Export)

If using static export, create `.htaccess` file in `public_html`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

This enables client-side routing for Next.js pages.

## Step 6: Configure Environment Variables (If Using Node.js)

Create `.env.production` file on server with:

```bash
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://www.7alternatives.com
```

## Step 7: Start the Application

### For Static Export:
- No additional setup needed
- Website should be live immediately

### For Node.js:
1. SSH into your server (if available)
2. Navigate to project directory
3. Run: `npm start`
4. Configure GoDaddy to run Node.js app on port 3000

## Step 8: Test Your Website

1. Visit https://www.7alternatives.com
2. Check all pages load correctly:
   - Homepage
   - /ayurveda
   - /yoga-naturopathy
   - /unani
   - /siddha
   - /homoeopathy
   - /sowa-rigpa
   - /tribal-folk

3. Test navigation and links

## Troubleshooting

### Website shows "404 Not Found"
- Check files are uploaded to `public_html`
- Verify `.htaccess` file is present (for static export)
- Check file permissions (755 for folders, 644 for files)

### Pages not loading correctly
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors (F12)
- Verify all files uploaded successfully

### Node.js app not starting
- Check Node.js is installed on server
- Verify `npm install` completed successfully
- Check error logs in cPanel

### Domain not pointing to website
- Go to GoDaddy DNS settings
- Verify domain points to hosting nameservers
- Wait 24-48 hours for DNS propagation

## Support

For GoDaddy-specific issues:
- Contact GoDaddy Support: https://www.godaddy.com/help
- Check GoDaddy Knowledge Base: https://www.godaddy.com/help/article

## Next Steps

After deployment:
1. Test all pages and functionality
2. Set up SSL certificate (usually automatic with GoDaddy)
3. Monitor website performance
4. Set up analytics (optional)
5. Configure email (optional)

---

**Questions?** Contact support or refer to GoDaddy documentation.
