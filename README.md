# Personal Portfolio Website — BTech Information Technology

A clean, modern, responsive personal portfolio website built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** — no frameworks, no external libraries, no build tools, and no backend dependencies.

---

## Features

- **Minimal Dark Theme + Light Theme Toggle** persisted safely in `localStorage`
- **Fully Responsive Layout** for desktop, tablet, and mobile viewports
- **Sticky Navigation Bar** with smooth scrolling, active section highlighting, and accessible mobile hamburger menu
- **Scroll Progress Indicator** and **Intersection Observer** scroll-reveal animations (respecting `prefers-reduced-motion`)
- **Architectural Hero Visual** built purely with semantic HTML and CSS (automatically adapts to dark/light mode)
- **Technical Skills Bento Grid** grouped cleanly into 5 required categories without arbitrary proficiency bars
- **Featured & Filterable Project Showcase** highlighting **Campus Nexus**, with an accessible project detail modal
- **Education Timeline** featuring **BTech in Information Technology** at **Vishwajyothi College of Engineering and Technology**
- **Contact Section** with copy-to-clipboard email, social links, and a **clearly labeled frontend-only contact form** with validation and an "Open in Email App" fallback
- **Zero external dependencies** — works offline directly by opening `index.html`

---

## Folder Structure

```text
.
├── index.html          # Semantic HTML5 markup and page sections
├── style.css           # Design system, CSS custom properties, responsive layouts
├── script.js           # Theme toggle, menu, observers, filtering, modal, form validation
├── README.md           # Customization and usage guide
└── assets/
    ├── favicon.svg
    ├── profile-placeholder.svg
    ├── campus-nexus.jpg
    ├── project-studyflow.jpg
    ├── project-snippetvault.jpg
    └── project-atlas.jpg
```

---

## How to Run Locally

No installation or server is required:

1. Download or clone this folder.
2. Double-click **`index.html`** (or open it with any modern browser such as Chrome, Edge, Firefox, or Safari).

---

## How to Customize

Search for `<!-- EDIT:` comments in `index.html` and `/* EDIT:` comments in `script.js` to quickly update your personal information.

### 1. Name, Bio, and Title (`index.html`)
- Replace every instance of `[Aby Biju]` with your actual name (page `<title>`, meta description, header logo, hero heading, profile caption, and footer copyright).
- Update the `student.profile.js` display lines inside the hero visual.
- Rewrite the paragraphs in the **About Me** section (`#about`) and update the hobbies list.

### 2. Profile Photo (`assets/` & `index.html`)
1. Place your portrait image inside `assets/` (recommended: `4:5` aspect ratio, e.g. `640×800px` or larger, named `profile.jpg`).
2. In `index.html`, find `assets/profile-placeholder.svg` and change it to `assets/profile.jpg`.
3. Update the `alt` text with Aby Biju.

### 3. Social Links & Email (`index.html` & `script.js`)
Replace these placeholder values across `index.html`:
- `https://github.com/your-username`
- `https://linkedin.com/in/your-username`
- `https://x.com/your-username`
- `your.email@example.com`

Also update `CONTACT_EMAIL` near the top of `script.js` so the contact form's email app fallback points to your real address.

### 4. Technical Skills (`index.html`)
Edit the `<ul class="skill-pills">` items inside the 5 categories in `#skills`:
- Programming Languages
- Web Development
- Database Management
- Development Tools
- Other Technical Skills

### 5. Projects (`index.html` & `script.js`)
- Update **Campus Nexus** and the three sample project cards (`StudyFlow`, `SnippetVault`, `Atlas Climate`) in `index.html` with your real project titles, descriptions, tech tags, GitHub links, and live demo URLs.
- Keep the matching entries inside `PROJECTS_DATA` in `script.js` in sync so the detail modal displays the updated content.
- Replace the preview images inside `assets/` with screenshots of your real projects (recommended `16:9` aspect ratio).

### 6. Education Timeline (`index.html`)
- Update the year ranges (`202X – 202X`), school names, locations, and coursework tags inside `#education`.

### 7. Colors & Typography (`style.css`)
All colors, spacing, radii, and font stacks are defined as CSS custom properties at the top of `style.css` under `:root`, `[data-theme="dark"]`, and `[data-theme="light"]`. Change `--accent` to customize the primary accent color across the entire site instantly.

---

## Note on the Contact Form

Because this website is purely static (HTML, CSS, and Vanilla JS with no backend), the contact form **does not send emails to a server**. It validates input on the client side, displays a local preview of the message, and offers a `mailto:` link to open the message in the visitor's default email app.

---

## Accessibility & Performance Notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`) and proper heading hierarchy.
- Keyboard-accessible navigation, skip-to-content link, filter toggles, and focus-trapped project detail modal with `Escape` key closing.
- Lazy-loaded project images and profile placeholder.
- Respects `prefers-reduced-motion`.
