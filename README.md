# Espframe documentation

Documentation snapshot from [jtenniswood/espframe](https://github.com/jtenniswood/espframe/tree/cfe13174/docs).

## Build

Use Node.js 24 and Python 3.

```sh
npm ci
npm run check:pr
npm run docs:dev
```

To build for a custom domain, set its HTTPS root URL before building:

```sh
DOCS_SITE_URL=https://docs.example.com/ npm run docs:build
```

Publish `docs/.vitepress/dist` at the root of the custom domain with clean URL
support, so a route such as `/install` serves `install.html`. Without
`DOCS_SITE_URL`, canonical URLs point to the existing public documentation.

Firmware manifests and downloads resolve on the existing Espframe firmware
host. The star badge reads the public Espframe project on GitHub.

## GitHub Pages

GitHub requires a plan that supports Pages for private repositories. In the
docs repository, select **Settings → Pages → Build and deployment → GitHub
Actions**. The deployment workflow publishes from `main` and derives the
site URL from Pages, including the default `/espframe-docs/` project path or
a custom domain configured on this repository. The workflow validates the
build before publishing.
