# mish4ry.github.io

Personal portfolio of **Misha**, a 4th-year secondary computer science student in Belgium seeking a cybersecurity internship.

Live site: [https://mish4ry.github.io/](https://mish4ry.github.io/)

## Stack & Design

- **Core**: Vanilla HTML5, CSS3, and JavaScript — no frameworks, bundlers, or external CDNs.
- **Typography**: Self-hosted `Tanker` and `Satoshi` (`woff2` with `font-display: swap`) plus system monospace.
- **Palette**: Dark surface tones (`#121217`, `#1a1a24`, `#242434`) with Catppuccin Mocha accents (`#a6e3a1`, `#89b4fa`, `#f9e2af`).

## Offline T-Rex runner

- `dino/` contains the Chromium T-Rex runner, playable offline through a small service worker (`dino/sw.js`) that caches the game after the first visit.
- Catppuccin Mocha and Latte themes switch every 700 points, or with the `T` key.
- The game itself is third-party code (see License).

## Security & Hosting

- Hosted on GitHub Pages (`main` branch, static root with `.nojekyll`).
- Strict `Content-Security-Policy` enforced via `<meta>` tag (`default-src 'self'`, `connect-src 'none'`, `object-src 'none'`, `form-action 'none'`).
- Note: GitHub Pages does not support custom HTTP response headers (such as `frame-ancestors` or HSTS `preload` directives) from static repositories.
- All external links use `rel="noopener noreferrer"`, and project images are stripped of EXIF metadata.

## License

- **Source code** (`*.html`, `*.css`, `*.js`): [MIT License](LICENSE).
- **Personal content & media** (`asset/img/`): All Rights Reserved — Misha, 2026.
- **Fonts** (`asset/font/`): Distributed under their respective Fontshare Free Licenses (`satoshi-ffl.txt`, `tanker-ffl.txt`).
- **T-Rex runner** (`dino/offline.js`, `dino/offline.css`, sprites): Copyright The Chromium Authors, BSD 3-Clause (full text in [LICENSE](LICENSE)).
