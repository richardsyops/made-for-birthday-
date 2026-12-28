# Made for Birthday

A reusable, dependency-free birthday microsite template built with HTML, CSS and vanilla JavaScript.

## Personalize it

Edit `config.js`:

- `recipientName` — the person being celebrated.
- `senderName` — the person sending the greeting.
- `intro` — the short introduction under the heading.
- `note` — the message revealed by the main button.
- `memories` — up to six short title/detail cards.

The page inserts these values with `textContent`, so custom copy is displayed as text rather than interpreted as HTML. No visitor data is collected and no third-party scripts are loaded.

## Preview locally

Open `index.html` directly, or run a local server:

```bash
python3 -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000).

## Verify

Node.js 20 or newer:

```bash
npm run check
```

The GitHub Actions workflow runs the same dependency-free JavaScript syntax checks on pushes and pull requests to `main`.
