# 🚀 Quick Start: Deploy to GoDaddy in 5 Minutes

## Recommended Method: Static Export (Easiest)

This method converts your Next.js website to static HTML files that work on any hosting.

---

## Step 1: Update Configuration (1 minute)

Edit `next.config.ts`:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  dynamicParams: true,
};

export default nextConfig;
```

---

## Step 2: Build for Production (2 minutes)

Run this command:

```bash
npm run build
```

This creates an `out/` folder with all your static HTML files.

---

## Step 3: Upload to GoDaddy (2 minutes)

### Option A: Using cPanel File Manager (Easiest)

1. Log into GoDaddy: https://www.godaddy.com/
2. Click **My Products** → **Hosting**
3. Click **Manage** on your 7alternatives.com hosting
4. Click **cPanel** button
5. Click **File Manager**
6. Navigate to `public_html` folder
7. Upload all files from the `out/` folder
8. Done! ✅

### Option B: Using FTP

1. Get FTP credentials from GoDaddy cPanel
2. Use FTP client (FileZilla, WinSCP)
3. Connect to FTP server
4. Navigate to `public_html`
5. Upload files from `out/` folder
6. Done! ✅

---

## Step 4: Add .htaccess File (Optional but Recommended)

Create a `.htaccess` file in `public_html` with this content:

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

This enables proper routing for all pages.

---

## Step 5: Test Your Website

Visit: **https://www.7alternatives.com**

Test these pages:
- ✅ Homepage
- ✅ /ayurveda
- ✅ /yoga-naturopathy
- ✅ /unani
- ✅ /siddha
- ✅ /homoeopathy
- ✅ /sowa-rigpa
- ✅ /tribal-folk

---

## ✅ Done!

Your website is now live on www.7alternatives.com! 🎉

---

## Troubleshooting

### Website shows "404 Not Found"
- Check files are in `public_html`
- Verify `.htaccess` file is present
- Clear browser cache (Ctrl+Shift+Delete)

### Pages not loading
- Check file permissions (755 for folders, 644 for files)
- Verify all files uploaded successfully
- Check browser console (F12) for errors

### Need Help?
- See `GODADDY_DEPLOYMENT_GUIDE.md` for detailed instructions
- Contact GoDaddy Support: https://www.godaddy.com/help

---

## Alternative: Deploy to Vercel (Even Easier!)

If you want the easiest deployment:

1. Create free Vercel account: https://vercel.com/signup
2. Tell me, and I'll deploy your project
3. Add Vercel's DNS records to GoDaddy
4. Done! Website live on www.7alternatives.com

**Vercel advantages:**
- ✅ No technical setup needed
- ✅ Automatic deployments
- ✅ Better performance
- ✅ Free SSL certificate
- ✅ Easy to update

---

**Ready to deploy? Let me know if you need help!** 🚀
