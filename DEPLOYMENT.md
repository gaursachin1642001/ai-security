# 🚀 Deployment Guide

Complete guide to deploy your AI Secret Scanner showcase website to various platforms.

## 📋 Pre-Deployment Checklist

Before deploying, make sure to:

- [ ] Update all placeholder links (GitHub, download links)
- [ ] Add your actual project URLs
- [ ] Test on multiple devices/browsers
- [ ] Optimize images (if you add any)
- [ ] Add meta tags for SEO
- [ ] Test the production build locally

## 🔧 Update Links

### 1. Update GitHub Links

In `src/App.jsx`, find and replace:

```jsx
// Change this:
<button className="btn btn-secondary">
  <Github size={20} />
  View on GitHub
</button>

// To this:
<button 
  className="btn btn-secondary"
  onClick={() => window.open('https://github.com/YOUR_USERNAME/YOUR_REPO', '_blank')}
>
  <Github size={20} />
  View on GitHub
</button>
```

### 2. Update Download Links

```jsx
// Add actual download link
<button 
  className="btn btn-primary"
  onClick={() => window.open('https://github.com/YOUR_USERNAME/YOUR_REPO/releases', '_blank')}
>
  <Download size={20} />
  Download Extension
</button>
```

### 3. Add SEO Meta Tags

Edit `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    
    <!-- SEO Meta Tags -->
    <meta name="description" content="AI-Powered API Secret Scanner - Burp Suite extension detecting 15+ secret types with zero false positives" />
    <meta name="keywords" content="API security, Burp Suite, secret scanner, penetration testing, security tool" />
    <meta name="author" content="Your Name" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content="AI-Powered API Secret Scanner" />
    <meta property="og:description" content="Intelligent Burp Suite extension detecting exposed API credentials with zero false positives" />
    <meta property="og:image" content="/og-image.png" />
    
    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="AI-Powered API Secret Scanner" />
    <meta name="twitter:description" content="Intelligent Burp Suite extension detecting exposed API credentials" />
    <meta name="twitter:image" content="/og-image.png" />
    
    <title>AI Secret Scanner - Burp Suite Extension</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended) ⭐

**Why Vercel?**
- Automatic deployments from Git
- Custom domains
- Lightning-fast CDN
- Zero configuration
- Free for personal projects

**Steps:**

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
cd secret-scanner-showcase
vercel
```

4. **Follow prompts:**
   - Set up and deploy? **Y**
   - Which scope? **Your account**
   - Link to existing project? **N**
   - Project name? **secret-scanner-showcase**
   - Directory? **./  (press Enter)**
   - Override settings? **N**

5. **Production Deployment**
```bash
vercel --prod
```

**Your site is live!** 🎉

**Custom Domain (Optional):**
1. Go to Vercel dashboard
2. Select your project
3. Settings → Domains
4. Add your custom domain

---

### Option 2: Netlify

**Why Netlify?**
- Drag-and-drop deployment
- Free SSL certificates
- Form handling support
- Easy rollbacks

**Method A: Drag & Drop (Easiest)**

1. **Build the project**
```bash
npm run build
```

2. **Go to [Netlify](https://app.netlify.com/drop)**

3. **Drag the `dist/` folder** to the upload area

4. **Done!** Your site is live

**Method B: Git Integration**

1. Push your code to GitHub

2. Go to [Netlify](https://app.netlify.com)

3. Click "New site from Git"

4. Choose your repository

5. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

6. Click "Deploy site"

**Custom Domain:**
1. Domain settings → Add custom domain
2. Follow DNS instructions

---

### Option 3: GitHub Pages

**Why GitHub Pages?**
- Free hosting for open source
- Easy GitHub integration
- Good for portfolios

**Steps:**

1. **Install gh-pages**
```bash
npm install --save-dev gh-pages
```

2. **Update package.json**
```json
{
  "name": "secret-scanner-showcase",
  "homepage": "https://YOUR_USERNAME.github.io/secret-scanner-showcase",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. **Update vite.config.js**
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/secret-scanner-showcase/'
})
```

4. **Deploy**
```bash
npm run deploy
```

5. **Enable GitHub Pages**
   - Go to repository Settings
   - Pages → Source → gh-pages branch
   - Save

**Your site:** `https://YOUR_USERNAME.github.io/secret-scanner-showcase`

---

### Option 4: Cloudflare Pages

**Why Cloudflare?**
- Global CDN
- Unlimited bandwidth
- Fast performance
- Free SSL

**Steps:**

1. **Push code to Git** (GitHub/GitLab)

2. **Go to [Cloudflare Pages](https://pages.cloudflare.com/)**

3. **Connect your repository**

4. **Configure build:**
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output: `dist`

5. **Save and Deploy**

---

### Option 5: AWS Amplify

**Why AWS Amplify?**
- AWS ecosystem integration
- Professional hosting
- CI/CD pipeline

**Steps:**

1. **Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)**

2. **Connect repository**

3. **Configure build settings:**
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

4. **Deploy**

---

## 🧪 Test Production Build Locally

Before deploying, test the production build:

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

Visit `http://localhost:4173` to test.

## 📊 Add Analytics (Optional)

### Google Analytics

1. **Get tracking ID** from [Google Analytics](https://analytics.google.com)

2. **Add to `index.html`:**
```html
<head>
  <!-- ... other tags ... -->
  
  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  </script>
</head>
```

### Plausible Analytics (Privacy-friendly)

```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

## 🔒 Security Headers (Optional)

Add security headers for better security:

### Netlify: Create `public/_headers`
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### Vercel: Create `vercel.json`
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" }
      ]
    }
  ]
}
```

## 🎨 Custom Domain Setup

### 1. Buy Domain (if needed)
- Namecheap
- GoDaddy
- Google Domains
- Cloudflare Registrar

### 2. Add to Platform
- Go to your hosting platform (Vercel/Netlify)
- Add custom domain
- Follow DNS instructions

### 3. Update DNS
Add records provided by your platform:

**Example for Vercel:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 4. Wait for DNS Propagation
Usually takes 5 minutes to 48 hours.

## 🚀 Post-Deployment

### Verify Deployment
- [ ] Visit your live URL
- [ ] Test all sections scroll smoothly
- [ ] Check all animations work
- [ ] Test on mobile device
- [ ] Verify all links work
- [ ] Test download/GitHub buttons
- [ ] Check console for errors

### Share Your Site
- [ ] Add to your resume
- [ ] Share on LinkedIn
- [ ] Tweet about it
- [ ] Add to portfolio
- [ ] Submit to showcases (e.g., Made with Vite)

## 📈 Performance Optimization

### After Deployment:

1. **Test with Lighthouse**
```bash
# Install Lighthouse
npm install -g lighthouse

# Run audit
lighthouse https://your-site.com --view
```

2. **Check PageSpeed Insights**
Visit: https://pagespeed.web.dev/

3. **Optimize if needed:**
   - Compress images
   - Enable caching
   - Minify code (Vite does this)
   - Use CDN (most platforms include this)

## 🐛 Troubleshooting

### Blank Page After Deployment

**Problem:** White screen on deployment

**Solution:**
1. Check browser console for errors
2. Verify `base` path in `vite.config.js`
3. Ensure all imports use relative paths

### 404 on Refresh (SPA Issue)

**Problem:** 404 error when refreshing on routes

**Solution:**

**Netlify:** Create `public/_redirects`
```
/*  /index.html  200
```

**Vercel:** Create `vercel.json`
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Slow Loading

**Problem:** Site loads slowly

**Solutions:**
1. Enable compression on hosting platform
2. Optimize images with tools like TinyPNG
3. Use lazy loading for images
4. Check bundle size: `npm run build -- --report`

## 📱 Progressive Web App (Optional)

Convert to PWA for offline support:

1. **Install Vite PWA plugin**
```bash
npm install -D vite-plugin-pwa
```

2. **Update vite.config.js**
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'AI Secret Scanner',
        short_name: 'SecretScanner',
        description: 'AI-Powered API Secret Scanner',
        theme_color: '#00d4ff',
        icons: [
          {
            src: 'icon-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
```

## 🎉 Success!

Your showcase website is now live! 🚀

**Next Steps:**
1. ✅ Add to resume/portfolio
2. ✅ Share on social media
3. ✅ Monitor analytics
4. ✅ Collect feedback
5. ✅ Keep updating with new features

---

**Need Help?**
- Check platform documentation
- Ask in Discord/Slack communities
- Open GitHub issue

**Good luck with your deployment!** 🌟

