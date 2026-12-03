# Dhanraj Kumar · Portfolio

My personal portfolio: a space-themed, editorial-style site with a live neural network you can train and tune in the browser.

🔗 **Live:** https://xpertdhanraj.github.io

![Portfolio preview](assets/projects/preview.png)

## ✨ Features
- **Live neural-network lab:** a small neural network written from scratch in plain JavaScript (forward pass, backpropagation, Adam). It trains live in the browser on 4 datasets. Visitors can **click any connection and tune its weight by hand**, change layers, neurons, learning rate and activation, and add their own data points.
- **Space theme with an editorial feel:** a quiet parallax starfield, orbiting planets around the photo, a scroll-progress marker, and film grain
- **Data-driven:** all content (profile, skills, projects, journey) lives in [`js/data.js`](js/data.js)
- **Live GitHub section:** profile stats and latest repositories from the GitHub API
- Project filters and a details pop-up for each project, typewriter roles, animated counters, scroll reveals
- Contact section with copy-to-clipboard, WhatsApp and a mailto contact form
- Fully responsive with a mobile menu; respects "reduce motion"; no frameworks and no build step

### Design
Colours: warm off-black `#0e0f13`, cream `#ece6d9`, signal orange `#ff6a3d`, dusty blue `#8fb2c9`.
Fonts: Instrument Serif (headings), IBM Plex Sans (body), IBM Plex Mono (labels).

## 🛠 Run locally
Open `index.html` in a browser, or start a small server:
```bash
python -m http.server 8080      # then open http://localhost:8080
```

## 🚀 Deploy free on GitHub Pages
Push this folder to a repository named **`xpertdhanraj.github.io`**. The site goes live at https://xpertdhanraj.github.io within a minute or two.

## ✏️ How to update
| Want to… | Edit |
|---|---|
| Add or change a project | `projects` array in `js/data.js` (+ add a screenshot to `assets/projects/`) |
| Change skills | `skills` array in `js/data.js` |
| Change photo | Replace `assets/profile.jpg` |
| Change colours or fonts | CSS variables at the top of `css/style.css` |
