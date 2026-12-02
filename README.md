# Admissions Selectivity Index

A dark glassmorphism admissions dashboard for comparing top CS schools across CS direct-admit, Computer Engineering / ECE, uncommitted engineering, and overall admissions.

When the site opens, users are prompted to choose between **CS major / direct-admit**, **Computer Engineering / ECE**, **uncommitted engineering**, and **overall school admissions**. They can switch modes later from the Admission scope dropdown, then filter by applicant type and application round.

## Features

- Top 20 computer science school comparison
- First-open prompt to choose an admissions path
- CS major / direct-admit mode
- Computer Engineering / ECE mode
- Uncommitted engineering mode, filtered to schools that offer it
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

CS and CE/ECE figures are directional planning estimates, not official university-published major-level admit rates. The uncommitted engineering view includes only schools with an applicable pathway. Overall mode provides broader school-level context. Some schools do not publish exact major, residency, or aid-status admit rates.
