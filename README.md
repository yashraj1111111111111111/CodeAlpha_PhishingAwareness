# CodeAlpha Phishing Awareness Training

An interactive cybersecurity awareness web application built as **Project 2** of the **CodeAlpha Cyber Security Internship**.

## Objectives

- Educate users on how phishing and social engineering attacks operate.
- Provide hands-on practice spotting red flags in emails and deceptive URLs.
- Reinforce password hygiene, safe browsing, and phishing-resistant MFA (FIDO2/Passkeys).
- Test comprehension through a 10-question interactive quiz with instant explanations and score tracking.

## Features

- **5 Structured Learning Modules**: Phishing Fundamentals, Email Phishing Lab, Fake Websites & URLs, Social Engineering Techniques, and Prevention & MFA.
- **Interactive Email Red-Flag Inspector**: Clickable hotspots on a fictional phishing email explain sender spoofing, artificial urgency, deceptive subdomains, and `.html` attachments.
- **URL Spotter Drills**: Interactive check distinguishing legitimate domains from lookalike/typosquatted URLs.
- **10-Question Interactive Quiz**: Live score tracking, per-question feedback, final percentage score, and `localStorage` progress persistence.
- **Responsive UI**: Works on desktop and mobile viewports with zero build dependencies.

## Technology Stack

- HTML5
- CSS3 (responsive grid & custom properties)
- Vanilla ES6 JavaScript (`type="module"`)

## Project Structure

```text
CodeAlpha_PhishingAwareness/
├── index.html
├── src/
│   ├── app.js
│   ├── data.js
│   └── styles.css
├── public/
├── screenshots/
├── package.json
└── README.md
```

## Screenshots & Browser Verification

Verified interactive walkthrough in browser (`0` console errors): Module progress updated to `2/5` (`40%`), all `5/5` email red-flag hotspots inspected, all `3/3` URL checks answered correctly, and quiz Question 1 → Question 2 score tracking confirmed.

![PhishGuard Academy Interactive Quiz](screenshots/quiz_demo.png)

## Running Locally

```bash
cd CodeAlpha_PhishingAwareness
npm start
# Or: python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
