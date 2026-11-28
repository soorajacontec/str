<div align="center">

<img src="icon.svg" alt="STR logo" width="96" height="96">

# STR · Shell Terminal Reference

**PowerShell, CMD, Bash, WSL, Cygwin, Git, Nushell and Python, explained visually.**

Watch real commands type themselves and run, see what flows through a pipeline,<br>
then practise in a safe sandbox that can't touch your files.

[![Live demo](https://img.shields.io/badge/demo-live-ff6a45?style=for-the-badge)](https://soorajacontec.github.io/str/)
[![PWA](https://img.shields.io/badge/PWA-installable-5aa2ff?style=for-the-badge)](#install-as-an-app)
[![No build](https://img.shields.io/badge/build-none-4fd08a?style=for-the-badge)](#getting-started)

**[Open the app →](https://soorajacontec.github.io/str/)**

<img src="docs/screenshots/hero.png" alt="STR home page with the live demo terminal" width="900">

</div>

---

## Contents

- [Why STR?](#why-str)
- [Features](#features)
- [Screenshots](#screenshots)
- [Getting started](#getting-started)
- [Install as an app](#install-as-an-app)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Deploying to GitHub Pages](#deploying-to-github-pages)
- [Project structure](#project-structure)
- [Updating the app](#updating-the-app)
- [Contributing](#contributing)
- [License](#license)

## Why STR?

Learning the command line is easier when you can *see* what a command does. STR teaches eight shells side by side with animated lessons, a live terminal and diagrams of what's happening underneath.

Every command runs in a **simulated computer inside the page**, with its own files, processes and network. Nothing touches your real system, so you can try `rm -rf` without worrying.

## Features

| | |
| --- | --- |
| 🖥️ **Live demo terminal** | Types and runs real commands by itself, cycling through all eight shells. |
| 🎬 **Learn by watching** | Step-by-step lessons for every shell (50 for PowerShell alone). Each step types itself into a sandbox terminal while a diagram shows what happens. Progress is saved. |
| ⌨️ **Playground** | A free practice terminal with a file tree, Tab completion, command history and a pipeline explainer. |
| 🔀 **Same Task, All Shells** | 165 everyday tasks with the command for every shell side by side. Copy a command, or send it to the playground. |
| 🧠 **Quiz and Interview prep** | Test yourself, and read 100 interview questions with answers. |
| ⭐ **Favourites, history and search** | Star commands, revisit recent ones and search everything at once. |
| 🎨 **Themes and music** | Light and dark modes, ambient music and seasonal effects (snow, petals, leaves, fireworks). |
| ❓ **Guided tour and help** | A quick tour of every control, plus a searchable in-app guide. |
| 📱 **Installable and offline** | Works on desktop and mobile. Install it like a native app, and use it without a connection. |

**Supported shells:** PowerShell · CMD · Bash · WSL · Cygwin · Git · Nushell · Python

## Screenshots

### Learn by watching
Pick a lesson and watch each step run, with a diagram of what's happening underneath.

<img src="docs/screenshots/learn.png" alt="Lesson view with a diagram and a sandbox terminal" width="900">

### Playground
A pretend computer with files, processes and a network. Type `help` to see what it understands.

<img src="docs/screenshots/playground.png" alt="Playground terminal with a file tree and a last-command panel" width="900">

### Same Task, All Shells
The same task in every shell, side by side.

<img src="docs/screenshots/compare.png" alt="Comparison table showing one task in eight shells" width="900">

### Light mode and mobile

<table>
<tr>
<td width="70%"><img src="docs/screenshots/hero-light.png" alt="STR in light mode"></td>
<td width="30%"><img src="docs/screenshots/mobile.png" alt="STR on a phone"></td>
</tr>
</table>

## Getting started

STR is plain static files with no dependencies and no build step. Serve the folder with any web server:

```bash
git clone https://github.com/soorajacontec/str.git
cd str
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

> [!NOTE]
> Opening `index.html` directly (`file://`) also works, but offline mode and app install need `http://localhost` or HTTPS.

Other ways to serve it: `npx serve .`, `php -S localhost:8000`, or the VS Code **Live Server** extension.

## Install as an app

STR is a Progressive Web App:

- **Desktop (Chrome / Edge):** click **Install** in the app's top bar, or the install icon in the address bar.
- **Android:** browser menu → **Add to Home screen**.
- **iPhone / iPad (Safari):** Share → **Add to Home Screen**.

After the first visit, it works fully offline.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| <kbd>?</kbd> | Open the guide |
| <kbd>Q</kbd> | Quick tour |
| <kbd>M</kbd> | Music on or off |
| <kbd>T</kbd> | Light or dark |
| <kbd>/</kbd> | Jump to the playground |
| <kbd>Tab</kbd> | Complete a name |
| <kbd>↑</kbd> / <kbd>↓</kbd> | Command history |
| <kbd>Ctrl</kbd> + <kbd>L</kbd> | Clear the terminal |
| <kbd>Esc</kbd> | Close the guide |

## Deploying to GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Source**, choose **Deploy from a branch**, then pick `main` and `/ (root)`.
3. Save. The site goes live at <https://soorajacontec.github.io/str/> within a minute or two.

All paths in the app are relative (`./`), so it works from a sub-path without changes. Any static host (Netlify, Vercel, Cloudflare Pages) works the same way.

## Project structure

```
str/
├── index.html              # The whole app: markup, styles, lessons, terminal emulator
├── extras.js               # Extra tasks, quiz, interview Q&A, favourites, history, search
├── sw.js                   # Service worker (offline cache)
├── manifest.webmanifest    # PWA manifest
├── icon.svg                # App icon (vector)
├── icon-maskable.svg       # Maskable icon source
├── icon-192.png            # App icon 192×192
├── icon-512.png            # App icon 512×512
├── icon-maskable-512.png   # Maskable icon 512×512
└── docs/screenshots/       # Images used in this README
```

**Tech:** plain HTML, CSS and JavaScript, with no frameworks or build tools. Fonts are [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono). Settings and progress are stored in `localStorage`.

## Updating the app

The service worker caches every file. After changing any file, bump the cache version at the top of `sw.js` so returning visitors get the update:

```js
const CACHE='str-v20';   // → 'str-v21'
```

If you add a new file the app needs offline, add it to the `ASSETS` list in `sw.js` too.

## Contributing

Issues and pull requests are welcome.

- **Found a wrong command?** Open an issue with the shell, the command and what it should be.
- **Want a new lesson or "Same Task" entry?** Open an issue describing the task and the command in each shell.
- **Code changes:** fork the repo, make your change, bump the `sw.js` cache version, and open a pull request.

## License

No license has been chosen yet. Until one is added, all rights are reserved by the author.

---

<div align="center">
Made for everyone learning the command line. If STR helped you, consider giving it a ⭐
</div>
