# ChutNee Restaurant Website

A pixel-perfect, high-performance restaurant website built with React 18 and Vite, featuring GPU-accelerated CSS animations and a fully responsive design.

## 🚀 Live Demo

[View Live Site](#) (Deploy to Vercel)

## 📋 Project Overview

This project is a complete recreation of the ChutNee restaurant website based on the Figma design specifications. Built as part of the Neurofactor Technologies Software Developer Internship technical task.

### Reference Links
- **Live Reference**: [https://chutnee.co.uk](https://chutnee.co.uk)
- **Figma Design**: [ChutNee Figma](https://www.figma.com/design/eAP5SFWeItKTfgSm7zCABc/ChutNee)

## 🛠️ Technology Stack

- **Framework**: React 18+ with Vite
- **Styling**: Pure CSS (NO Tailwind, NO CSS-in-JS libraries)
- **Router**: React Router DOM v6+
- **Build Tool**: Vite for fast development and production builds
- **Performance**: GPU-accelerated animations using CSS transforms only
- **NO external animation libraries** (NO Framer Motion, NO GSAP)

## ✨ Features

### Core Features
- ✅ 12 fully functional components
- ✅ Sticky navigation with mobile hamburger menu
- ✅ Intersection Observer for scroll animations
- ✅ Image carousel with smooth transitions
- ✅ Horizontal scroll gallery
- ✅ Masonry grid layout for testimonials
- ✅ Video reels grid
- ✅ Social media integration
- ✅ Fully responsive (375px to 1440px+)

### Performance Optimizations
- ✅ Lazy loading for all images
- ✅ GPU acceleration (transform and opacity only)
- ✅ Intersection Observer for animation triggers
- ✅ Optimized CSS animations (60fps)
- ✅ Font optimization with `font-display: swap`
- ✅ No layout shift with aspect-ratio containers

### Design Elements
- ✅ Exact color palette matching Figma
- ✅ Blob morphing animations
- ✅ Parallax scrolling effects
- ✅ Gradient backgrounds
- ✅ Hover effects and transitions
- ✅ Mobile-first responsive design

## 🎨 Color Palette

```css
--cream-bg: #FBF8F3;
--teal-primary: #1DBFB0;
--teal-dark: #0D9B8F;
--pink-cta: #FF1F8F;
--pink-hover: #E01A7E;
--purple-accent: #8B4789;
--yellow-accent: #FFD166;
--peach-accent: #FADADD;
--text-dark: #2D2D2D;
--text-light: #666666;
```

## 📂 Project Structure

```
chutnee-restaurant/
├── public/
│   └── assets/
│       └── images/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx & Navbar.css
│   │   ├── Hero.jsx & Hero.css
│   │   ├── AboutIntro.jsx & AboutIntro.css
│   │   ├── WhatWeOffer.jsx & WhatWeOffer.css
│   │   ├── WhyChoose.jsx & WhyChoose.css
│   │   ├── BestSellers.jsx & BestSellers.css
│   │   ├── ReserveTable.jsx & ReserveTable.css
│   │   ├── PopularDishes.jsx & PopularDishes.css
│   │   ├── AboutUs.jsx & AboutUs.css
│   │   ├── WatchReels.jsx & WatchReels.css
│   │   ├── SocialConnect.jsx & SocialConnect.css
│   │   └── Footer.jsx & Footer.css
│   ├── styles/
│   │   ├── global.css
│   │   └── animations.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd chutnee-restaurant
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Build for production**
```bash
npm run build
```

5. **Preview production build**
```bash
npm run preview
```

## 📱 Responsive Breakpoints

- **Mobile**: 0-768px
- **Tablet**: 769-1024px
- **Desktop**: 1025px+

## 🎯 Components Overview

### 1. Navbar
- Sticky header with contact bar
- Mobile hamburger menu with slide-in animation
- Social icons
- CTA button with pulse animation

### 2. Hero Section
- Full viewport height
- Gradient overlay
- Animated text and buttons
- Floating play button

### 3. AboutIntro
- Two-column layout
- Blob-shaped images with morphing animation
- Rotating SVG badge
- Floating decorative elements

### 4. WhatWeOffer
- 6-card grid showcasing menu categories
- Blob-shaped cards
- Staggered fade-in animations

### 5. WhyChoose
- Stats section with animated numbers
- Blob-shaped image
- Decorative floating elements

### 6. BestSellers
- Product carousel with 3 visible items
- Navigation arrows
- Smooth slide transitions

### 7. ReserveTable
- Parallax background
- Large CTA with gradient overlay
- Play button with pulse effect

### 8. PopularDishes
- Horizontal scroll gallery
- Scroll-snap behavior
- Quick view overlay

### 9. AboutUs
- Masonry grid layout
- Testimonials with star ratings
- Image cards with zoom effect

### 10. WatchReels
- 4-column video grid (9:16 aspect ratio)
- Play button overlay
- Gradient background

### 11. SocialConnect
- 3 blob-shaped platform cards
- Continuous morph animation
- Social stats display

### 12. Footer
- Image gallery preview
- 4-column footer layout
- Social links and contact info
- Copyright bar

## 🎨 Animation Types

All animations are pure CSS with GPU acceleration:

- **blobAnimation**: Border-radius morphing
- **fadeIn**: Opacity and translateY
- **slideInLeft/Right/Up**: Directional slides
- **float**: Vertical oscillation
- **pulse**: Expanding box-shadow
- **rotate**: 360° rotation
- **gradientShift**: Background animation

## 🔧 Configuration Files

### vite.config.js
Standard Vite configuration for React

### vercel.json
SPA routing configuration for Vercel deployment

## 📈 Performance Metrics

Target metrics:
- **Load Time**: < 3 seconds
- **Animation FPS**: 60fps
- **Lighthouse Score**: 90+
- **Mobile UX**: Perfect responsiveness

## 🌐 Deployment

### Deploy to Vercel

1. **Connect GitHub repository to Vercel**
2. **Configure build settings**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. **Deploy**

### Deploy to Netlify

1. **Connect repository**
2. **Build settings**:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
3. **Deploy**

## 📝 Assignment Requirements Checklist

- ✅ Technology Stack: React.js with Vite
- ✅ Design Implementation: 100% Figma accuracy
- ✅ Animations: Pure CSS (no JS libraries)
- ✅ Performance: GPU-accelerated, 60fps
- ✅ Responsiveness: Fully responsive, mobile-first
- ✅ Code Quality: Clean, maintainable React code
- ✅ Deployment: Ready for Vercel/Netlify
- ✅ Submission: Within 24 hours

## 🎓 Developer Information

**Assignment**: Software Developer Internship Technical Task  
**Company**: Neurofactor Technologies Private Limited  
**Contact**: rahul@neurofactor.io

## 📄 License

This project is created for educational purposes as part of an internship technical task.

## 🙏 Acknowledgments

- ChutNee Restaurant for the original design
- Neurofactor Technologies for the opportunity
- Figma design reference

---

**Built with ❤️ using React + Vite**
