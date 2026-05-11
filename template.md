# Portfolio Template

A clean, minimal developer portfolio built with React + Vite. Fully configurable — edit one file and deploy.

## Quick start

```bash
npm install
npm run dev
```

## How to make it yours

**Open `portfolio.config.js`** in the root of the project. It is the only file you need to edit. Everything on the site — your name, bio, projects, tech stack, experience, links — is driven from this single config object.

```
portfolio.config.js   ← edit this
src/                  ← don't touch unless you want to change layout/design
index.html            ← update the <title> tag with your name
```

### What's in the config

| Section | What it controls |
|---|---|
| `name` | Your name and nav initials |
| `hero` | Tagline, subtitle, availability text |
| `links` | GitHub, LinkedIn, email, phone |
| `about.bio` | Up to 3 bio paragraphs (supports `{gpa}` placeholder) |
| `about.stats` | 4 stat boxes on the right side of the about section |
| `about.focusAreas` | Bullet list of your specialisations |
| `stack` | Tech icon grid — name, devicon class, category, tooltip description |
| `projects` | Accordion project list — title, date, short summary, full description, tags, frontend note, live/github URLs |
| `experience` | Timeline entries — education, achievements, certifications |
| `contact` | Heading and subtext for the contact section |
| `footer` | Copyright line and note |

### Adding tech icons

Icons use [Devicons](https://devicon.dev). Find the class for any technology there and add it to the `stack` array:

```js
{ name: 'Rust', icon: 'devicon-rust-plain colored', category: 'Language', description: 'Systems programming.' }
```

### Changing the accent color

Open `src/index.css` and update the two `--accent` variables:

```css
:root {
  --accent: #f1202a;  /* light mode */
}
html[data-theme='dark'] {
  --accent: #c0392b;  /* dark mode  */
}
```

## Deploy

Works out of the box on Vercel, Netlify, or GitHub Pages.

```bash
npm run build   # outputs to /dist
```

For Vercel/Netlify just connect the repo — they auto-detect Vite.
