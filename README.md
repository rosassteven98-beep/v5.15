# Readoro PWA

This folder contains the Progressive Web App (PWA) version of the Readoro mirror quoter.

## How to Test and Detail

### 1. Local Testing
To test the PWA features (like installation), you must serve the files via HTTPS or localhost. Direct file access (file://) will not trigger PWA installation prompts.

You can use a simple generic server like `serve` or VS Code Live Server extension.

### 2. Deployment (Github Pages)
The easiest way to put this on a phone is to host it on GitHub Pages or Vercel.
1. Upload this `readoro-app` folder content to a repository.
2. Enable GitHub Pages for the repository.
3. Open the URL on your phone.

### 3. Installation
1. Open the website on Chrome (Android) or Safari (iOS).
2. Android: Tap "Install Readoro" banner or "Add to Home Screen" in menu.
3. iOS: Tap Share button -> "Add to Home Screen".

## Files
- `index.html`: Main application code.
- `manifest.json`: Configuration for app name, icon, and display mode.
- `sw.js`: Service worker for offline support.
- `icon.png`: App icon.
