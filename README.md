# jtrent238.tk

The source for [jtrent238.tk](https://jtrent238-tk.onrender.com/), a personal static website featuring an embedded YouTube channel feed and links to projects and resources.

## Features

- Embedded YouTube channel feed on the homepage
- Shared favicon and CSS assets
- Standalone Minecraft and modpack downloads
- Promotional and utility HTML pages
- SteamPortable pages with live GitHub release information
- Custom error pages and domain configuration

## Repository layout

- `index.html` - Main website page
- `assets/` - Shared styles, favicons, and image assets
- `freeps5/` - Free PS5 promotional standalone page
- `minecraft/` - Minecraft datapacks and modpack downloads
- `steamportable/` - Multi-page SteamPortable project site
- `98/` - Additional standalone page
- `*.html` - Standalone pages, abuse reporting, and HTTP status examples
- `CNAME` - Custom GitHub Pages domain configuration
- `ads.txt` - Authorized digital seller declarations
- `.github/workflows/` - Jekyll build and GitHub Pages workflows

## Local preview

Run a local HTTP server from the repository root:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

To preview a nested project, serve the repository root rather than opening an HTML file directly. This preserves relative asset paths and links.

## Deployment

The repository includes a GitHub Actions Jekyll workflow that builds the site on pushes and pull requests to `master`.

The custom domain is configured with `CNAME`. GitHub Pages and Jekyll do not require a build step for ordinary static files, but the workflow provides build validation on each push and pull request.

## Editing

- Keep shared assets in `assets/`.
- Preserve relative paths when adding pages to subdirectories.
- Test page links, favicons, and embedded content at multiple viewport sizes.
- Keep third-party scripts and analytics configuration in the relevant page head section.
- When changing the custom domain, update `CNAME` and the site's external URLs together.

## Contributing

Contributions should be limited to the relevant page or asset area and should avoid unrelated formatting changes. Before submitting a change:

1. Start a local preview server.
2. Check affected pages on desktop and mobile widths.
3. Verify internal links and asset paths.
4. Confirm that any new external resources use HTTPS.
