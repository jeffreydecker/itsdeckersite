# itsdeckersite

Portfolio and app website for **It's Decker LLC**, hosted on GitHub Pages at `https://itsdecker.com/`.

## Pages

- `https://itsdecker.com/` (`index.html`) — It's Decker portfolio, apps, and creator links
- `https://itsdecker.com/pastagain/` (`pastagain/index.html`) — Pastagain product page
- `https://itsdecker.com/pastagain/privacy/` (`pastagain/privacy/index.html`) — Pastagain Privacy Policy
- `https://itsdecker.com/pastagain/terms/` (`pastagain/terms/index.html`) — Pastagain Terms of Service
- `https://itsdecker.com/keys-ai/` (`keys-ai/index.html`) — Keys AI product page
- `https://itsdecker.com/keys-ai/privacy/` (`keys-ai/privacy/index.html`) — Keys AI Privacy Policy
- `https://itsdecker.com/keys-ai/terms/` (`keys-ai/terms/index.html`) — Keys AI Terms and Conditions

## Local preview

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Custom domain setup

The repo includes a `CNAME` file for `itsdecker.com`. To complete setup after updating DNS:

1. Point `@` `A` records to GitHub Pages (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` `CNAME` to `jeffreydecker.github.io`.
2. In GitHub **Settings → Pages**, confirm `itsdecker.com` and enable **Enforce HTTPS** once the certificate is provisioned.
