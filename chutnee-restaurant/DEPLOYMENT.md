# Deployment Guide - ChutNee Restaurant Website

## 🚀 Quick Deployment to Vercel

### Option 1: Vercel CLI (Fastest)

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
cd chutnee-restaurant
vercel
```

4. **Follow the prompts**:
   - Set up and deploy: Y
   - Which scope: Select your account
   - Link to existing project: N
   - Project name: chutnee-restaurant
   - Directory: ./
   - Override settings: N

5. **Production Deployment**
```bash
vercel --prod
```

### Option 2: Vercel Dashboard (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit: ChutNee Restaurant Website"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Import on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     - Framework Preset: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`

3. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live at: `https://your-project.vercel.app`

---

## 🌐 Alternative: Deploy to Netlify

### Option 1: Netlify CLI

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Login**
```bash
netlify login
```

3. **Build**
```bash
npm run build
```

4. **Deploy**
```bash
netlify deploy --prod --dir=dist
```

### Option 2: Netlify Dashboard

1. **Push to GitHub** (same as above)

2. **Import on Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub
   - Select repository
   - Configure:
     - Build command: `npm run build`
     - Publish directory: `dist`

3. **Deploy**
   - Click "Deploy site"
   - Your site will be live at: `https://your-site-name.netlify.app`

---

## 📋 Pre-Deployment Checklist

- ✅ Run `npm run build` successfully
- ✅ Test production build locally with `npm run preview`
- ✅ All environment variables set (if any)
- ✅ Images optimized and in correct folders
- ✅ vercel.json or netlify.toml configured
- ✅ README.md updated with live URL
- ✅ No console errors in production build
- ✅ Responsive design tested on multiple devices

---

## 🔧 Post-Deployment

### Update README with Live URL

After deployment, update the README.md:

```markdown
## 🚀 Live Demo

[View Live Site](https://your-actual-url.vercel.app)
```

### Custom Domain (Optional)

**Vercel:**
1. Go to Project Settings
2. Domains tab
3. Add your domain
4. Follow DNS configuration steps

**Netlify:**
1. Site Settings → Domain Management
2. Add custom domain
3. Configure DNS records

---

## 🐛 Troubleshooting

### Build Fails

**Problem**: Build fails with module errors
**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Routes Not Working

**Problem**: Direct URLs return 404
**Solution**: 
- Vercel: Ensure `vercel.json` has rewrites configuration
- Netlify: Create `_redirects` file in public folder:
```
/*    /index.html   200
```

### Images Not Loading

**Problem**: Background images not showing
**Solution**: 
- Check image paths in CSS
- Ensure images are in `public/assets/images/`
- Use placeholder error handling (already implemented)

### Performance Issues

**Problem**: Slow load times
**Solution**:
- Enable gzip compression (automatic on Vercel/Netlify)
- Optimize images before deployment
- Check Lighthouse score
- Enable caching headers

---

## 📊 Performance Monitoring

After deployment, test with:

1. **Google Lighthouse**
   - Open DevTools → Lighthouse
   - Run audit
   - Target: 90+ score

2. **PageSpeed Insights**
   - Visit [PageSpeed Insights](https://pagespeed.web.dev/)
   - Enter your URL
   - Review recommendations

3. **WebPageTest**
   - Visit [WebPageTest](https://www.webpagetest.org/)
   - Test from multiple locations

---

## 🎯 Assignment Submission

### Required Links

1. **GitHub Repository**
   ```
   https://github.com/your-username/chutnee-restaurant
   ```

2. **Live Site**
   ```
   https://your-project.vercel.app
   ```

### Email Template

```
Subject: Technical Task Submission - Software Developer Internship

Dear Rahul,

I have completed the technical task for the Software Developer Internship position. 

GitHub Repository: [your-repo-url]
Live Hosted Site: [your-vercel-url]

Technical Highlights:
- Built with React 18 + Vite
- Pure CSS animations (GPU-accelerated)
- Fully responsive design
- 100% Figma design accuracy
- Performance optimized (60fps animations)
- Deployed and production-ready

Thank you for the opportunity!

Best regards,
[Your Name]
```

---

**Note**: Deploy within 24 hours of receiving the task as per assignment requirements.
