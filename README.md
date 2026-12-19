# 🚀 Dhruv Joshi | Portfolio

A modern, responsive portfolio website showcasing my journey as a Computer Engineering student, featuring projects, skills, certifications, and AI tools I use.

**Live Demo:** [View Portfolio](https://dhruv9699.github.io/MyPortfolio/) *(Coming soon)*

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Sections](#sections)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Customization](#customization)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Contact](#contact)
- [License](#license)

---

## 🎯 About

I'm **Dhruv Joshi**, a 2nd-year Computer Engineering student at **Shree L. R. Tiwari College of Engineering, Mumbai**. I learn by writing code and building practical projects. This portfolio is a reflection of my learning journey, showcasing the projects I've built, the skills I've acquired, and the certifications I've earned.

This website is built with **vanilla HTML, CSS, and JavaScript** – no frameworks, just clean, performant code.

---

## ✨ Features

- **🎨 Modern Design**: Clean, minimalist interface with smooth animations
- **🌓 Dark/Light Theme**: Toggle between dark and light modes with system preference detection
- **📱 Fully Responsive**: Optimized for all devices (desktop, tablet, mobile)
- **✨ Interactive Elements**:
  - Animated dot grid background with cursor interaction
  - Rotating word animation in hero section
  - Scroll-driven purple path line with section markers
  - Circular reveal animation for contact panel
  - Hover effects and smooth transitions throughout
- **🎯 Bento Grid Layout**: Skills displayed in a modern 6-column grid
- **🎓 Certificate Viewer**: Modal lightbox for viewing and downloading certificates
- **🤖 AI Tools Showcase**: Infinite scrolling marquee of AI tools I use
- **♿ Accessible**: Semantic HTML, ARIA labels, keyboard navigation support
- **⚡ Performance**: No external dependencies, optimized assets, fast load times
- **🔍 SEO Optimized**: Meta tags, Open Graph tags, semantic structure

---

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **JavaScript (ES6+)**: Vanilla JS with modern APIs
  - Canvas API (interactive dot grid)
  - Intersection Observer (scroll animations)
  - Local Storage (theme persistence)
  - Custom events and state management

**Design Principles:**
- Mobile-first responsive design
- CSS custom properties for theming
- BEM-inspired class naming
- Progressive enhancement
- Graceful degradation

---

## 📚 Sections

### 1. **Hero**
- Dynamic rotating word animation ("software", "projects", "solutions")
- "Currently" card highlighting what I'm working on
- CTA buttons for quick navigation

### 2. **About**
- Introduction and background
- Current focus areas
- Resume download link

### 3. **Skills**
- Bento grid layout with 6 columns
- Programming languages, frameworks, and tools
- Interactive hover effects with cursor glow
- "Currently practicing" card

### 4. **Projects**
- Featured project: **RuralPlan** (AI-powered rural development platform)
- Project screenshots, descriptions, tech stack
- Live demo and GitHub repository links

### 5. **Tools I Use**
- AI tools showcase (Claude, ChatGPT, Kiro, Napkin, etc.)
- Infinite scrolling marquee
- Pause/resume controls

### 6. **Education**
- Current degree: B.E. in Computer Engineering
- Institution: Shree L. R. Tiwari College of Engineering
- Expected graduation: 2027

### 7. **Certifications**
- C++ Programming (Udemy)
- Excel (Udemy)
- AI Tools & Claude Workshop (Be10x)
- Smart India Hackathon 2026 (Top 50 teams)
- Certificate modal viewer with zoom and download

### 8. **Contact**
- Circular reveal animation
- GitHub, LinkedIn, Email links
- Animated entry

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Dhruv9699/MyPortfolio.git
   cd MyPortfolio
   ```

2. **Open the project:**
   - Simply open `index.html` in your browser, or
   - Use a local server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using VS Code Live Server extension
     # Right-click index.html → "Open with Live Server"
     ```

3. **View the site:**
   - Navigate to `http://localhost:8000` (or the port your server uses)

---

## 📁 Project Structure

```
MyPortfolio/
├── index.html              # Main HTML file
├── style.css               # All styles (CSS custom properties, responsive design)
├── script.js               # All JavaScript (interactions, animations, theme)
├── .gitignore              # Git ignore file
├── README.md               # This file
│
├── assets/
│   ├── Dhruv_Joshi_Resume.pdf          # Resume file
│   ├── ruralplan.png                    # Project screenshot
│   │
│   ├── certificates/                    # Certificate images
│   │   ├── be10x-ai-workshop.png
│   │   ├── cpp-udemy.png
│   │   ├── excel-udemy.png
│   │   └── sih-hackathon.png
│   │
│   └── logos/                           # AI tool logos
│       └── README.md                    # Logo placement instructions
│
└── .vscode/
    └── launch.json                      # VS Code debugging config
```

---

## 🎨 Customization

### Change Colors

Edit CSS custom properties in `style.css`:

```css
:root {
    --accent: #9046FF;           /* Primary purple */
    --bg: #000;                  /* Background color */
    --bg-surface: #0a0a0a;       /* Card backgrounds */
    --text-primary: #ffffff;     /* Primary text */
    --text-muted: #a1a1a1;       /* Secondary text */
    /* ... more variables */
}
```

### Update Content

- **Personal Info**: Edit `index.html` - search for your name, college, etc.
- **Projects**: Update the `.project-card` section with your projects
- **Skills**: Modify the `.skills-bento` grid items
- **Certifications**: Update `.cert-card` entries with your certificates
- **Resume**: Replace `assets/Dhruv_Joshi_Resume.pdf` with your resume

### Add AI Tool Logos

Place logo files in `assets/logos/` as PNG with transparent backgrounds:
- `claude.png`, `chatgpt.png`, `kiro.png`, `napkin.png`, etc.
- Recommended size: 32px height (or proportional for high-DPI)
- If a logo is missing, the site shows a letter badge fallback

---

## 🌐 Deployment

### GitHub Pages

1. **Enable GitHub Pages:**
   - Go to your repository settings
   - Navigate to **Pages** (under "Code and automation")
   - Source: **Deploy from a branch**
   - Branch: **main** / **root**
   - Click **Save**

2. **Your site will be live at:**
   ```
   https://dhruv9699.github.io/MyPortfolio/
   ```

### Other Platforms

#### Vercel
```bash
npx vercel --prod
```

#### Netlify
```bash
npx netlify deploy --prod --dir=.
```

#### Cloudflare Pages
- Connect your GitHub repository
- Build command: *none*
- Publish directory: `/`

---

## 📸 Screenshots

### Desktop View (Dark Theme)
<img src="assets/portfolio-dark.png" alt="Desktop dark theme" width="800">

### Desktop View (Light Theme)
<img src="assets/portfolio-light.png" alt="Desktop light theme" width="800">

### Mobile View
<img src="assets/portfolio-mobile.png" alt="Mobile view" width="300">

### Projects Section
<img src="assets/portfolio-projects.png" alt="Projects section" width="800">

---

## 🎓 Learning Resources

This portfolio was built to practice:
- Semantic HTML5
- Modern CSS (Grid, Flexbox, Custom Properties)
- Vanilla JavaScript (no frameworks)
- Canvas API for interactive graphics
- Intersection Observer API for scroll effects
- Responsive design principles
- Accessibility best practices

---

## 🐛 Known Issues

- AI tool logos are not included (intentional - graceful fallback to letter badges)
- Certificate images are optimized for web but can be large files

---

## 🔄 Future Enhancements

- [ ] Add more projects as I build them
- [ ] Blog section for technical writing
- [ ] Dark mode improvements (more color schemes)
- [ ] Animated project demos/videos
- [ ] Analytics integration
- [ ] Contact form with backend

---

## 📧 Contact

**Dhruv Joshi**

- **Email**: [dhruvjoshi2597@gmail.com](mailto:dhruvjoshi2597@gmail.com)
- **GitHub**: [@Dhruv9699](https://github.com/Dhruv9699)
- **LinkedIn**: [dhruv-joshi-961132435](https://www.linkedin.com/in/dhruv-joshi-961132435)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

You're free to use this code as inspiration for your own portfolio. If you use significant portions of the code, attribution is appreciated but not required.

---

## 🙏 Acknowledgments

- **Fonts**: [Inter](https://rsms.me/inter/) and [Space Mono](https://fonts.google.com/specimen/Space+Mono) from Google Fonts
- **Icons**: Custom SVG icons
- **Inspiration**: Modern portfolio designs and Bento grid layouts
- **AI Tools**: Built with assistance from Claude, ChatGPT, and Kiro

---

## 🌟 Star This Repo

If you found this portfolio helpful or inspiring, please give it a ⭐️ on GitHub!

---

<div align="center">
  <p>Built with ❤️ by Dhruv Joshi</p>
  <p>© 2024 Dhruv Joshi. All rights reserved.</p>
</div>
