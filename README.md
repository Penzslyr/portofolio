# Portfolio

Personal site of Effendi Prakoso, live at [penzslyr.vercel.app](https://penzslyr.vercel.app).

Built with React and Vite. The name in the hero is set in Archivo, a variable font, and its letters widen as the pointer passes over them. The Night button switches the site to its dark theme.

## Edit the content

| What | Where |
| --- | --- |
| Experience, projects, skills, certifications, contact links | `src/data.js` |
| Page layout and headline text | `src/App.jsx` |
| Colours for both themes | top of `src/index.css` |
| Interactive name in the hero | `src/Name.jsx` |
| Page title, description and link preview | `index.html`, `public/og.png` |
| Screenshots in the project stories | `public/skill-tree.webp`, `public/tengahin.webp` |
| CV behind the Download CV button | `public/Effendi-Prakoso-CV.pdf` |

## Run it

```bash
npm install
npm run dev
```

`npm run build` creates the production build, and `npm run lint` checks the code.
