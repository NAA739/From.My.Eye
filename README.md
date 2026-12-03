# Through Your Eyes | من عيوني

A private, two-way experience: one person walks through the other's celebration, documents it, plans a day in return, and exports everything as a PDF.

## Files
- `index.html` – page shell, font links, jsPDF (from cdnjs)
- `style.css` – all styling (palette is in the `:root` variables at the top)
- `app.js` – content, logic and PDF export

## Edit the content (top of `app.js`)
- `CFG` – owner email, delivery endpoint, song details
- `PASS` – the four-digit code
- `ACTS` – the six activities and their questions
- `SURP` – the two surprise cards
- `RULES` – the gentle rules
- `JR`, `WLETTER`, `EX` – reflection prompts, plan-letter prompts, discussion questions

## Run it
Open `index.html` in a browser, or upload the three files to any static host (Netlify, Vercel, GitHub Pages). Serving over HTTPS is recommended.

## How it works today
- Answers and photos are saved in the visitor's own browser (localStorage) so a refresh doesn't lose work. Nothing is stored on a server.
- "Send my experience" builds a PDF in the browser and downloads it. If `CFG.endpoint` is set, it also POSTs the PDF and photos there.
- The code check runs in the browser, so it is a gentle gate, not real security.

## Not included
- Server-side code validation, owner login, private storage, cross-device sync
- Automatic email delivery (set `CFG.endpoint` to a service you control; untested)
- Alilato Arabic font: add your licensed files with `@font-face` in `style.css` and put `"Alilato Arabic"` first in the `.ar` font stack (it is already named there). Noto Naskh Arabic is the fallback.
