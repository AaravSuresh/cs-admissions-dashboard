# CS Admissions Dashboard

A dark glassmorphism admissions dashboard for comparing top computer science schools by estimated admit probability.

When the site opens, users are prompted to choose between **CS major / direct-admit estimates** and **overall school admissions**. They can switch modes later from the Admission scope dropdown, then filter by applicant type and application round.

## Features

- Top 20 computer science school comparison
- First-open prompt to choose CS or overall admissions scope
- CS major / direct-admit mode
- Overall school admissions mode
- Applicant-type filters:
  - Domestic
  - In-state public
  - Out-of-state public
  - International
  - International with aid
  - International without aid
- Early deadline view where applicable
- Public-school residency estimates
- International aid-sensitive vs need-blind notes
- Responsive dashboard with ranking bars and school cards

## Files

- `index.html` - page structure
- `style.css` - visual design and responsive layout
- `app.js` - admissions data, estimates, and dashboard interactions

## Run Locally

Open `index.html` directly in a browser, or run a small local server:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173/index.html
```

## Deploy

This is a static website, so it can be deployed on Vercel, Netlify, or GitHub Pages.

### Vercel

- Framework Preset: `Other`
- Build Command: leave blank
- Output Directory: leave blank or `.`

### GitHub Pages

- Source: `main` branch
- Folder: root `/`

## Notes

The CS-major numbers are directional planning estimates, not official university-published major-level admit rates. Overall mode provides broader school-level context. Some schools do not publish exact CS, residency, or aid-status admit rates.
