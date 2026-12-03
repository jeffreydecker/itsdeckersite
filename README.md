# itsdeckersite

Portfolio and app-highlights website for **It's Decker LLC**, hosted on GitHub Pages at `https://jeffreydecker.github.io/itsdeckersite/`.

## Pages

- `https://jeffreydecker.github.io/itsdeckersite/` (`index.html`) — It's Decker studio portfolio, apps, and creator links
- `https://jeffreydecker.github.io/itsdeckersite/pastagain/` (`pastagain/index.html`) — Pastagain overview
- `https://jeffreydecker.github.io/itsdeckersite/pastagain/privacy/` (`pastagain/privacy/index.html`) — Pastagain Privacy Policy
- `https://jeffreydecker.github.io/itsdeckersite/pastagain/terms/` (`pastagain/terms/index.html`) — Pastagain Terms of Service
- `https://jeffreydecker.github.io/itsdeckersite/keys-ai/` (`keys-ai/index.html`) — Keys AI overview
- `https://jeffreydecker.github.io/itsdeckersite/keys-ai/privacy/` (`keys-ai/privacy/index.html`) — Keys AI Privacy Policy
- `https://jeffreydecker.github.io/itsdeckersite/keys-ai/terms/` (`keys-ai/terms/index.html`) — Keys AI Terms and Conditions

## Local preview

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Optional: pointing `itsdecker.com` later

Links in the HTML files use relative paths so they work both under `/itsdeckersite/` and at a domain root. When you're ready to move `itsdecker.com` off WordPress:

1. Add a `CNAME` file containing `itsdecker.com`.
2. Update your DNS records (`@` `A` records to `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`, and optional `www` `CNAME` to `jeffreydecker.github.io`).
3. Enable **Enforce HTTPS** in GitHub **Settings → Pages**.
