# itsdeckersite

Static website for **It's Decker LLC** (`https://itsdecker.com`), hosted on GitHub Pages.

## Pages

- `/` (`index.html`) — It's Decker LLC homepage
- `/pastagain/` (`pastagain/index.html`) — Pastagain overview
- `/pastagain/privacy` (`pastagain/privacy/index.html`) — Pastagain Privacy Policy
- `/pastagain/terms` (`pastagain/terms/index.html`) — Pastagain Terms of Service

## Local preview

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Pointing `itsdecker.com` from WordPress to GitHub Pages

1. In your domain registrar's DNS settings for `itsdecker.com`, remove the old WordPress `A` / `CNAME` records for `@` and `www`.
2. Add four `A` records for `@` pointing to GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Optionally add a `CNAME` record for `www` pointing to `jeffreydecker.github.io`.
4. In GitHub **Settings → Pages**, verify **Custom domain** is `itsdecker.com` and enable **Enforce HTTPS** once DNS finishes propagating.
