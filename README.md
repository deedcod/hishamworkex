# Hisham Muhaneed - Creative Tech Portfolio

A modern, responsive personal portfolio website with a futuristic "Creative Tech" dark design, built using **HTML5, CSS3, and vanilla JavaScript (ES6+)** only — no frameworks, no build step.

## 🚀 How to Run

1. Open the `index.html` file directly in your browser (double-click it), **or**:
2. Start a local server:
   ```powershell
   cd portfolio
   python -m http.server 8000
   ```
   Then navigate to `http://localhost:8000`

## 📁 Project Structure

```text
portfolio/
│
├── index.html          # Main page containing all sections
├── css/
│   └── style.css       # All styles, CSS variables, glassmorphism, responsive rules
├── js/
│   └── script.js       # All interactive features (vanilla JS)
├── assets/
│   ├── images/
│   ├── icons/
│   └── certificates/
└── README.md
```

## ✨ Features

- **Dark / Light theme toggle** with `localStorage` persistence
- **Loading animation** on page load
- **Scroll progress bar** at the top of the page
- **Glassmorphism cards** with blue glow effects
- **Animated statistics counters** (triggered when scrolled into view)
- **Project category filtering** (All / AI & Python / Web Apps / Community)
- **Certificate/Achievement modal popup**
- **Contact form validation** with `mailto:` fallback (frontend-only)
- **Scroll reveal animations** using `IntersectionObserver`
- **Fully responsive** — works on desktop, tablet, and mobile with a hamburger menu
- Respects the `prefers-reduced-motion` accessibility setting

## 🎨 Customization

Colors, fonts, and spacing are controlled via CSS variables at the top of `css/style.css`:

```css
:root {
    --bg-main: #050A14;
    --primary-blue: #008CFF;
    --accent-orange: #FF9500;
    /* ... see file for all variables */
}
```

### Updating project links

All project links, social media URLs, email address, and phone number are stored in `index.html`. Search for `href=` to find and update them easily.

### Statistics

The numbers in the statistics section (projects count, years of experience, etc.) are defined in `index.html` under `data-target` attributes and are animated by `js/script.js`. Update the values there to reflect your real numbers.

## 🔧 Tech Stack

- **HTML5** Semantic markup
- **CSS3** Custom properties (variables), Flexbox, Grid, Glassmorphism
- **Vanilla JavaScript (ES6+)** — no jQuery, no frameworks
- **Google Fonts** (Outfit, Fira Code) via CDN
- **Font Awesome 6** icons via CDN

## 📝 License

Personal portfolio — all rights reserved.
