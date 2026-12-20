# Lagisetti Chinna Reddy — Portfolio (Flask)

Personal portfolio and online resume for **Lagisetti Chinna Reddy**, Computer Engineering student and aspiring software developer.

The original static frontend (HTML5, CSS3, vanilla JavaScript) is now served by a small **Python Flask** application. The design, animations, content and responsive behaviour are unchanged.

## Project structure

```
portfolio/
├── app.py                                     # Flask entry point (routes, error handlers)
├── requirements.txt                           # Flask, gunicorn
├── templates/
│   ├── index.html                             # /        — single-page portfolio
│   ├── resume.html                            # /resume  — printable resume page
│   └── error.html                             # 404 / 405 / 500 error page
├── static/
│   ├── css/style.css                          # All styles (responsive + print + error page)
│   ├── js/main.js                             # Mobile nav, scroll spy, reveal animations, print
│   └── assets/Lagisetti_Chinna_Reddy_Resume.pdf  # Downloadable resume
└── README.md
```

## Routes

| Route | Method | Description |
| --- | --- | --- |
| `/` | GET | Home page — single-page portfolio |
| `/resume` | GET | Printable, one-page resume |
| `/index.html`, `/resume.html` | GET | 301 redirects to `/` and `/resume` so old links keep working |
| `/static/...` | GET | CSS, JavaScript and PDF asset |

Error handling: custom `404` (Page not found), `405` (Method not allowed) and `500` (Something went wrong) pages rendered with the site's own styling.

## Run locally

```powershell
cd C:\Users\sunny\portfolio
pip install -r requirements.txt   # Flask is already installed; only needed on a fresh machine
python app.py
```

Open **http://127.0.0.1:5000** (resume: **http://127.0.0.1:5000/resume**).

Environment variables (optional): `PORT` (default `5000`), `FLASK_DEBUG=1` (auto-reload + debug tracebacks).

## Where the resume lives

- **Portfolio section** — `/` → `#resume` ("Resume" in the navigation): preview of the resume with **Download PDF** and **Open Resume Page** buttons.
- **Full resume page** — `/resume` (`templates/resume.html`): A4-styled resume with a **Print / Save as PDF** button (`Ctrl+P` works too).
- **PDF file** — `static/assets/Lagisetti_Chinna_Reddy_Resume.pdf`, linked from both pages via `download`.

## Resume content (source: `ChinnaReddy Resume.pdf`)

| Section | Content |
| --- | --- |
| Name / Contact | Lagisetti Chinna Reddy · Chinnalagisetti18@gmail.com · 6281680979 · github.com/ChinnaReddy0205 |
| Career Summary | Motivated Computer Engineering fresher seeking an entry-level software development role… |
| Technical Skills | Programming & Web: HTML, CSS, JavaScript · Development: Responsive Web Design, Search & Interactive UI · Core Skills: Java, Python |
| Projects | Life Link – Organ Donation Registration Platform · Library Management System |
| Education | Diploma – VEMU Institute of Technology (2024–Pursuing), Computer Engineering, 82.5 · School – Sarada High School (2024) |
| Certifications | Gen AI – Saivika Groups (2026) |

## Updating the resume

1. Edit `templates/resume.html` (and the preview in the `#resume` section of `templates/index.html`) for text changes.
2. Replace `static/assets/Lagisetti_Chinna_Reddy_Resume.pdf` with the new PDF (keep the filename, or update `url_for('static', filename='assets/...')` in both templates).
3. For a PDF that matches `templates/resume.html` exactly, open `/resume` → **Print / Save as PDF**.

## Deploying

Any Python host works, e.g. Render/Railway:

- Build command: `pip install -r requirements.txt`
- Start command: `gunicorn app:app --bind 0.0.0.0:$PORT`

## Migration backup

Before converting to Flask, the original flat files were backed up to a sibling folder (`portfolio_backup_<timestamp>`) containing `index.html`, `resume.html`, `css/`, `js/`, `assets/` and `manifest-before.sha256`.
