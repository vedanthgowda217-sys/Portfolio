# Vedanth R — Personal Portfolio

A premium, modern, and responsive personal portfolio website built with HTML, CSS, and JavaScript. Designed for recruiters, ATS compatibility, and professional presentation.

![Portfolio Preview](assets/images/profile-placeholder.svg)

## Project Overview

This portfolio showcases **Vedanth R**, a Computer Science student and aspiring Software Engineer based in Bengaluru, India. The site features a clean glassmorphism design, smooth animations, dark/light mode, and all essential sections for a professional developer portfolio.

## Features

- **Modern Glassmorphism UI** — Soft gradients, glass cards, and subtle shadows
- **Dark & Light Mode** — Theme toggle with localStorage persistence
- **Fully Responsive** — Optimized for mobile, tablet, and desktop
- **Smooth Animations** — AOS scroll animations, typing effect, skill progress bars
- **Interactive Hero** — Particle.js animated background
- **Sticky Navigation** — Active section highlighting with animated indicator
- **Scroll Progress Bar** — Visual page scroll indicator
- **Back to Top Button** — Smooth scroll to top
- **Contact Form** — EmailJS integration (no backend required)
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, JSON-LD structured data
- **Performance Focused** — Lazy loading, minimal dependencies, fast load times
- **ATS Friendly** — Print-friendly styles for resume parsing
- **Loading Screen** — Branded page load animation

## Sections

1. **Hero** — Introduction, typing animation, CTA buttons, social links
2. **About** — Bio with animated statistics (Projects, Internships, Certifications, CGPA)
3. **Skills** — Programming, Web, Backend, Database, Data Analytics, Soft Skills
4. **Experience** — Timeline-based work history
5. **Projects** — Featured projects with hover effects and GitHub links
6. **Education** — Academic timeline
7. **Certifications** — IBM Python & LinkedIn Generative AI
8. **Contact** — Contact info + EmailJS-powered form
9. **Footer** — Copyright and social links

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Markup | HTML5 |
| Styling | CSS3, CSS Variables, Glassmorphism |
| Scripting | Vanilla JavaScript (ES6+) |
| Framework | Bootstrap 5.3 |
| Animations | AOS (Animate On Scroll) |
| Particles | particles.js |
| Icons | Bootstrap Icons |
| Fonts | Google Fonts (Poppins, Inter) |
| Email | EmailJS |
| Hosting Ready | GitHub Pages, Netlify, Vercel |

## Folder Structure

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile-placeholder.svg
│   ├── resume/
│   │   └── Vedanth_R_Resume.pdf
│   └── icons/
│       └── favicon.svg
└── README.md
```

## Installation

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional but recommended)

### Local Setup

1. **Clone or download** the repository:
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Replace placeholder assets:**
   - Add your profile photo to `assets/images/profile-placeholder.svg` (or update the path in `index.html` to your `.jpg`/`.webp` file)
   - Add your resume PDF to `assets/resume/Vedanth_R_Resume.pdf`

3. **Configure EmailJS** (for contact form):
   - Create a free account at [EmailJS](https://www.emailjs.com/)
   - Create an email service and template
   - Update the config in `js/script.js`:
     ```javascript
     emailjs: {
       publicKey: 'YOUR_PUBLIC_KEY',
       serviceId: 'YOUR_SERVICE_ID',
       templateId: 'YOUR_TEMPLATE_ID'
     }
     ```

4. **Run locally:**
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js (npx)
   npx serve .

   # Using VS Code Live Server extension
   # Right-click index.html → "Open with Live Server"
   ```

5. Open `http://localhost:8000` in your browser.

## Customization

| What to Change | Where |
|----------------|-------|
| Personal info & content | `index.html` |
| Colors & styling | `css/style.css` (`:root` variables) |
| Typing words, EmailJS keys | `js/script.js` (`CONFIG` object) |
| Profile image | `assets/images/profile-placeholder.svg` |
| Resume file | `assets/resume/Vedanth_R_Resume.pdf` |
| Favicon | `assets/icons/favicon.svg` |

## Deployment

### GitHub Pages

1. Push the `portfolio` folder to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to **Deploy from branch**
4. Select `main` branch and `/ (root)` or `/portfolio` folder
5. Your site will be live at `https://yourusername.github.io/repo-name/`

### Netlify

1. Sign up at [Netlify](https://www.netlify.com/)
2. Drag and drop the `portfolio` folder, or connect your GitHub repo
3. Build settings: **No build command needed** (static site)
4. Publish directory: `.` (root of portfolio folder)
5. Deploy — Netlify provides a free `.netlify.app` URL

### Vercel

1. Sign up at [Vercel](https://vercel.com/)
2. Import your GitHub repository
3. Framework preset: **Other**
4. Root directory: `portfolio` (if nested)
5. No build command required
6. Deploy — Vercel provides a free `.vercel.app` URL

## Performance Tips

- Compress profile images before uploading (recommended: WebP, max 500KB)
- Keep resume PDF under 1MB
- Use CDN links (already configured) for libraries
- Enable gzip/brotli compression on your hosting provider

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

This project is open source and available for personal use. Feel free to fork and customize for your own portfolio.

## Author

**Vedanth R**
- Email: vedanthgowda02@gmail.com
- LinkedIn: [vedanth-r](https://www.linkedin.com/in/vedanth-r-878789375)
- GitHub: [vedanthgowda217-sys](https://github.com/vedanthgowda217-sys)

---

Made with HTML, CSS & JavaScript
