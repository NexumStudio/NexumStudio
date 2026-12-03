# Nexum Studio website

A plain HTML, CSS and JavaScript site. No build step, no database. It runs as-is on GitHub Pages.

## Files

```
index.html            The page content
css/styles.css        All styling (colours are at the top, in :root)
js/scene.js           The 3D orb, alien, intro and tab-click warp
js/cursor.js          The pulsing amber cursor (desktop only)
js/copy.js            Copy buttons in the domain guide
js/styles-page.js     The Styles page: palettes, fonts and little 3D models
js/reveal.js          Scroll reveal effects and the active nav tab
assets/               Images (RK Cleaning logo)
.nojekyll             Tells GitHub to serve the files exactly as they are
```

## Put it on GitHub Pages

1. Create a GitHub account or organisation, then a new repository (public).
2. Click **Add file, Upload files**. Drag in the **contents** of this folder, so `index.html` sits at the top level of the repository, not inside another folder. Keep the `css`, `js` and `assets` folders. Click **Commit changes**.
3. Open the repository's **Settings, Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. After a few minutes GitHub shows the site's address at the top of that page.

Check GitHub's current Pages terms and plan limits before relying on it for a business.

## Before you tell customers about it

- [ ] Replace the placeholder `nexumstudio.github.io` with your real GitHub address (search for it in `index.html`). It appears five times, all in the domain guide section.
- [ ] Check every price, the FAQ answers and the "about two weeks" timing are what you want to promise.
- [ ] Replace or remove the two "In progress" cards in Recent work.
- [ ] Open the site on a few real phones, including an older one, and test the WhatsApp links.
- [ ] Have written terms ready before taking any money.
- [ ] Buy your own domain for Nexum Studio, then connect it (GitHub Settings, Pages, Custom domain).

## Editing tips

- **Colours:** top of `css/styles.css`.
- **Styles page palettes and fonts:** the list at the top of `js/styles-page.js`.
- **WhatsApp number:** search for `447944888125` and `07944 888125`.
- **Orb and alien timing:** `js/scene.js`.

Do not put passwords or secret keys in this repository. The Stripe server code is a separate project and does not belong here.
