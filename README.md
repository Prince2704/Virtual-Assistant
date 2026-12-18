# Calorine — The Future AI

A futuristic, browser-based voice assistant with a gold-and-black identity, a glowing cyan listening orb, speech recognition, and spoken responses.

## Features

- Voice input using the browser's Web Speech API.
- Spoken responses using Speech Synthesis.
- English (India) speech recognition by default.
- Commands for greetings, identity, time, date, and opening popular websites.
- Google search links for general questions.
- Responsive layout for desktop and mobile.
- Listening-state animation and accessible status messages.
- No backend, API key, or build step required.

## Project structure

```text
calorine-ai/
├── assets/
│   ├── logo.webp
│   ├── mic.svg
│   └── voice.gif
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open the folder in a code editor.
3. Start a local web server (recommended) or use VS Code Live Server.
4. Visit the local URL in a supported browser.
5. Allow microphone access when prompted.

For example, with Python installed:

```bash
python -m http.server 5500
```

Then open <http://localhost:5500>.

## Deploy with GitHub Pages

1. Create a GitHub repository and upload all files while preserving the folder structure.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish the site.

The site will be available at `https://YOUR_USERNAME.github.io/REPOSITORY_NAME/`.

## Browser and microphone notes

- Use a current version of Google Chrome or Microsoft Edge for the best speech-recognition support.
- Microphone access generally requires HTTPS or `localhost`; a plain HTTP deployment on an arbitrary host will not work.
- Browser support for the Web Speech API varies. The app displays a message if speech recognition is unavailable.
- Speech recognition may use the browser vendor's online speech service and therefore may require an internet connection.
- Browsers can block tabs opened automatically after an asynchronous voice event. Calorine therefore displays a direct link for you to tap when opening a website or search result.
- The supplied `voice.gif` has one frame, so the listening effect is animated with CSS instead of relying on the GIF.

## Voice commands

Try saying:

- “Hello”
- “Who are you?”
- “What time is it?”
- “What's today's date?”
- “Open YouTube”
- “Open Google”
- “Open Instagram”
- “Open WhatsApp”
- “Search for artificial intelligence”

## Customization

- Replace `assets/logo.webp` to change the brand logo.
- Replace `assets/voice.gif` to use a different orb visual.
- Edit the `sites` list in `script.js` to add more website shortcuts.
- Change `selectedLanguage` in `script.js` to `hi-IN` for Hindi speech recognition.

## Credits and license

The project includes the logo, microphone icon, and orb artwork supplied with the project. Add your preferred license and attribution details before redistributing those assets. The project source can be adapted to your needs; do not assume third-party assets are unrestricted for commercial reuse.
