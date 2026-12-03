# mish4ry.github.io

Personal portfolio of Misha, a computer science student focused on web
development and cybersecurity.

**Status:** a maintenance page is live while version 2 is being built.

## Stack

- Plain HTML5, CSS3 and vanilla JavaScript. No framework, no build step,
  no dependency.
- Hosted on GitHub Pages, served from the `main` branch.

## Design

- Palette: accent colours from [Catppuccin Mocha](https://catppuccin.com/palette)
  on a dark background.
- Typography: Tanker (headings), Satoshi (body) and a system monospace stack.
  Font licences are kept next to the font files.

## Security

Everything is served from the same origin. The Content Security Policy is set
with a `<meta>` tag on every page:


cd "$DL" && ls -A && wc -l 404.html LICENSE
cat > README.md <<'EOF'
# mish4ry.github.io

Personal portfolio of Misha, a computer science student focused on web
development and cybersecurity.

**Status:** a maintenance page is live while version 2 is being built.

## Stack

- Plain HTML5, CSS3 and vanilla JavaScript. No framework, no build step,
  no dependency.
- Hosted on GitHub Pages, served from the `main` branch.

## Design

- Palette: accent colours from [Catppuccin Mocha](https://catppuccin.com/palette)
  on a dark background.
- Typography: Tanker (headings), Satoshi (body) and a system monospace stack.
  Font licences are kept next to the font files.

## Security

Everything is served from the same origin. The Content Security Policy is set
with a `<meta>` tag on every page:

```
default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self';
font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self';
form-action 'none'
```

- No inline scripts or styles, no third-party scripts, fonts or trackers.
- External links use `rel="noopener noreferrer"`.
- Referrer policy: `strict-origin-when-cross-origin`.

Limits: GitHub Pages does not allow custom HTTP headers, so protections that
need a header (for example `frame-ancestors` or HSTS preload) cannot be set
from this repository.

## Structure

```
.
├── index.html       Home page
├── 404.html         Error page (absolute paths, works at any URL depth)
├── style.css        Styles
├── script.js        Behaviour (added with v2)
├── asset/
│   ├── img/         Images (WebP, lowercase names)
│   └── font/        Fonts (woff2) and their licences (added with v2)
├── .nojekyll        Disables Jekyll processing on GitHub Pages
├── .gitignore
├── LICENSE
└── README.md
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## License

Source code (`*.html`, `*.css`, `*.js`) is under the MIT License. Personal
content and images (`/asset/img/`, texts) are All Rights Reserved. Fonts keep
their own licences. See [LICENSE](LICENSE).

## Contact

[github.com/Mish4ry](https://github.com/Mish4ry)
