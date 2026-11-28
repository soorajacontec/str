# STR · Shell Terminal Reference

**PowerShell, CMD, Bash, WSL, Cygwin, Git, Nushell and Python, explained visually.** Watch real commands type themselves and run, see what flows through a pipeline, then practise in a safe sandbox that can't touch your files.

**Live app:** <https://soorajacontec.github.io/str/>

STR is a single-page Progressive Web App (PWA). It has no build step, no backend and no dependencies. Nothing you type runs on your real computer: every command is simulated inside the page.

## Features

- **Live demo terminal**: types and runs real commands by itself, cycling through all eight shells.
- **Learn by watching**: animated lessons with flow diagrams. Each lesson has its own example terminal, and finished lessons are ticked off.
- **Playground**: a free practice terminal with Tab completion and command history.
- **Same Task, All Shells**: 165 everyday tasks shown side by side in every shell.
- **Extras**: quiz, 100 interview questions with answers, favourites, history and global search.
- **Shell switcher**: choose a shell and the lessons, playground and examples all switch to it.
- **Themes and music**: light/dark mode, ambient music and seasonal effects (snow, petals, leaves, fireworks).
- **Guided tour and help**: a searchable in-app guide plus a quick tour of every control.
- **Installable and offline**: install it as an app. A service worker caches it so it works without a connection.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `?` | Open the guide |
| `Q` | Quick tour |
| `M` | Music on or off |
| `T` | Light or dark |
| `/` | Jump to the playground |
| `Tab` | Complete a name |
| `↑` / `↓` | Command history |
| `Ctrl` + `L` | Clear the terminal |
| `Esc` | Close the guide |

## Getting started

STR is static files only. Serve the folder with any web server:

```bash
git clone https://github.com/soorajacontec/str.git
cd str
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

> Opening `index.html` directly (`file://`) also works, but the service worker and app install need `http://localhost` or HTTPS.

## Deploying to GitHub Pages

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Source**, pick **Deploy from a branch**, then choose `main` and `/ (root)`.
4. The site is published at <https://soorajacontec.github.io/str/>.

Every path in the app is relative (`./`), so it works from a sub-path like this without changes.

## Project structure

```
STR/
├── index.html             # The whole app: markup, styles, lessons, terminal emulator
├── extras.js              # Extra tasks, quiz, interview Q&A, favourites, history, search
├── sw.js                  # Service worker (offline cache)
├── manifest.webmanifest   # PWA manifest
├── icon.svg               # App icon (vector)
├── icon-maskable.svg      # Maskable icon source
├── icon-192.png           # App icon 192×192
├── icon-512.png           # App icon 512×512
└── icon-maskable-512.png  # Maskable icon 512×512
```

## Updating the app

The service worker caches every file. After changing any file, bump the cache version at the top of `sw.js` so returning visitors get the new version:

```js
const CACHE='str-v20';   // → 'str-v21'
```

If you add a new file, add it to the `ASSETS` list in `sw.js` too.

## Tech

- Plain HTML, CSS and JavaScript, with no frameworks and no build tools
- Fonts: [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts
- Settings and progress are saved in `localStorage`

## Contributing

Issues and pull requests are welcome. To suggest a new lesson or a new "Same Task" entry, open an issue that describes the command in each shell.

## License

No license has been chosen yet. Add a `LICENSE` file (for example MIT) before publishing if you want others to be able to reuse the code.
