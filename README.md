# Telangana Cyber Hub

**A safer digital Telangana starts with you.**

Telangana Cyber Hub is an independent, student-built public cyber-safety awareness platform. It brings practical safety guidance, interactive browser-based learning tools, and links to trusted reporting resources together in a responsive website.

> **Important:** This project is not affiliated with any government agency, does not accept or verify incident reports, and does not provide emergency response. For financial cyber fraud in India, contact your bank promptly and call **1930**. File reports through the [official National Cyber Crime Reporting Portal](https://cybercrime.gov.in/).

## Screenshots

### Desktop

![Telangana Cyber Hub desktop homepage](screenshots/cyber-hub-desktop.png)

### Mobile

![Telangana Cyber Hub mobile homepage](screenshots/cyber-hub-mobile.png)

## Features

- **Cyber-safety guides** covering scams, phishing, digital payments, privacy, and identity protection.
- **Browser-only link inspection** that identifies a few visible URL warning signs. It does not send the link to a server or perform a live reputation or malware scan, and cannot prove a link is safe.
- **Interactive scam-awareness quiz** with immediate educational feedback.
- **Personal security checklist** to track basic account and device protections during your visit.
- **Incident response guidance** and links to official government, police, CERT-In, and RBI resources.
- **Responsive navigation and layouts** for desktop and mobile screens.
- **Automated build and project tests** run by GitHub Actions on pushes, pull requests, and manual workflow dispatch.

## Run locally

### Requirements

- Node.js 20 or newer
- npm

The project uses Node.js built-in modules and does not require installing third-party npm packages.

### Build and start

```sh
npm run build
npm start
```

Open [http://localhost:4173](http://localhost:4173). To change the port, set `PORT` before starting the server:

```sh
PORT=8080 npm start
```

In Windows PowerShell:

```powershell
$env:PORT = "8080"
npm.cmd start
```

Rebuild after changing the site files. The build copies the static site and screenshots to `dist/`.

## Checks

Run the production build and tests together:

```sh
npm test
npm run check
```

`npm run check` rebuilds the site and runs the automated tests. Tests validate required page content, public safety resources, browser-side interactions, and generated screenshot files. GitHub Actions runs the same check for pushes and pull requests against `master` and `main`.

## Refresh screenshots

Screenshots can be recreated with Chrome, Microsoft Edge, or Chromium installed. The capture script looks for common browser installation paths; set `CHROME_PATH` or `EDGE_PATH` to specify another executable.

```sh
npm run build
node scripts/capture-screenshots.mjs
npm run check
```

The generated desktop and mobile screenshots are saved under `screenshots/` and included in the build output.

## Project structure

```text
.
├── .github/workflows/build.yml  # GitHub Actions build and test checks
├── screenshots/                 # Desktop and mobile project screenshots
├── scripts/                     # Static site build, server, and screenshot capture
├── tests/                       # Node.js built-site tests
├── app.js                       # Browser-side interactions
├── index.html                   # Main website
├── package.json                 # Scripts and project metadata
└── styles.css                   # Responsive visual design
```

## Trusted resources

- [National Cyber Crime Reporting Portal](https://cybercrime.gov.in/)
- [Telangana State Police](https://www.tspolice.gov.in/)
- [Indian Computer Emergency Response Team (CERT-In)](https://www.cert-in.org.in/)
- [Reserve Bank of India](https://www.rbi.org.in/)

Verify current guidance and contact details on official websites. This awareness project is educational material, not legal, financial, or emergency advice.

## License

No open-source license is currently specified. Ask the project owner before reusing, redistributing, or adapting this project.
