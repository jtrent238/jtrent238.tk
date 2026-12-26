# SteamPortable Website v5

Multi-page static website for https://github.com/jtrent238/SteamPortable.

## Pages
- `index.html` — home
- `about.html` — project overview
- `downloads.html` — live latest release assets, release history, changelog, setup guidance
- `support.html` — issue reporting, documentation links, FAQ
- `site.js` — shared mobile navigation and GitHub API integration
- `favicon.svg` — project favicon

## Preview
Open `index.html` in a modern browser. For best local testing, run a static server from this folder:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## GitHub Pages deployment (recommended: GitHub Actions)
1. Upload the contents of this folder to the root of the repository.
2. Push the files to the `main` or `master` branch.
3. In GitHub, open **Settings → Pages** and set the build/deployment source to **GitHub Actions**.
4. The included `.github/workflows/pages.yml` workflow will publish the site on the next push (or from the Actions tab using **Run workflow**).

### Alternative: deploy from a branch
If you do not want to use the included workflow, remove or ignore it, then select **Deploy from a branch** in Settings → Pages and choose the branch and `/ (root)` folder containing the site files.

If using this as a subfolder within the SteamPortable application repository, publish the folder contents to the Pages source root or customize the workflow's upload path.

## Data and privacy
The downloads page fetches public release metadata from GitHub's REST API in the visitor's browser. No API key, database, cookies, analytics, or backend are used. GitHub unauthenticated API rate limits may apply; direct links remain available.

## Accuracy
SteamPortable is presented as a community project, not an official Valve product. Concept illustrations are labeled as such; do not interpret them as actual application screenshots.
