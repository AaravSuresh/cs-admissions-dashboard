# Admissions Selectivity Index

A dark glassmorphism admissions dashboard for comparing 20 schools with strong CS and engineering paths across CS direct-admit, Computer Engineering / ECE, uncommitted engineering, and overall admissions.

When the site opens, users are prompted to choose between **CS major / direct-admit**, **Computer Engineering / ECE**, **uncommitted engineering**, and **overall school admissions**. They can switch modes later from the Admission scope dropdown, then filter by applicant type and application round.

## Features

- 20-school comparison with view-specific CS, CE/ECE, uncommitted-engineering, and overall labels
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

CS figures are directional planning estimates. CE/ECE uses official college-of-engineering rates where a school publishes them and clearly labels the remaining figures as planning estimates. The uncommitted engineering view includes only schools with an applicable pathway. Overall mode provides broader school-level context. Some schools do not publish exact major, residency, or aid-status admit rates.


## Engineering Sources

- [Illinois first-year admit rates](https://www.admissions.illinois.edu/admit-rates) - 2026 Grainger College of Engineering first-choice-major rate
- [Georgia Tech Fact Book](https://irp-dev.gatech.edu/files/FactBook/2024_FactBook_Final-Rev2.pdf#page=4) - Fall 2024 College of Engineering rate
- [Purdue Office of Future Engineers](https://www.purdue.edu/futureengineers/common-questions/) - Fall 2025 engineering first-year rate
- [Maryland Clark School engineering admissions](https://eng.umd.edu/freshmen-applicants/prepare) - engineering applicant rate
