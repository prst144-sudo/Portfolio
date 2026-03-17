# Shivam Tiwari — Portfolio

A clean, editorial product designer portfolio built with pure HTML, CSS, and vanilla JavaScript. No frameworks, no dependencies (except Google Fonts). Ready to deploy to GitHub Pages.

## 🚀 Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `portfolio` or `shivam-tiwari`)
2. Upload all 3 files: `index.html`, `style.css`, `script.js`
3. Go to **Settings → Pages → Source → main branch → / (root)**
4. Your site will be live at `https://yourusername.github.io/portfolio/`

## 📁 Files

```
portfolio/
├── index.html     ← Main page structure & content
├── style.css      ← All styles, typography, layout
├── script.js      ← Animations, interactions, loader
├── resume.pdf     ← ADD YOUR RESUME HERE
└── README.md
```

## ✏️ Customization

### Update your email
In `index.html`, find all `shivam@email.com` and replace with your real email.

### Add your resume
Drop your `resume.pdf` into the root folder — the Download Resume button will work automatically.

### Update social links
In `index.html`, find the `contact-social` section and update the `href` values for Dribbble, LinkedIn, Twitter, Behance.

### Update project links
Find the `.work-card` elements in `index.html` and update the `<a href="#">` links to your actual case study URLs.

### Update company links
The company cards in `#companies` already have real URLs — verify they're correct.

## 🎨 Color Theme

Edit CSS variables at the top of `style.css`:

```css
:root {
  --cream: #F2EDE4;     ← Background
  --black: #0D0D0D;     ← Primary text
  --red: #D63A2F;       ← Accent color
  --muted: #7A7570;     ← Secondary text
}
```

## ✨ Features

- Loader animation
- Scroll progress bar
- Sticky top nav (hides/shows, active state)
- **Sticky bottom nav** "Are you a HR?" with Download Resume
- Hero: animated title reveal, floating chips, parallax on mouse move
- Scroll-triggered reveals on all sections
- Counter animation (stats)
- Magnetic nav links
- Text scramble on logo hover
- 3D tilt on project cards
- Ripple click effect
- Experience item highlight on hover
- Staggered card animations (services, stack, testimonials, companies)
- Infinite marquee strip
- Fully responsive (mobile-friendly)
