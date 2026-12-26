# Testing and release gates

## Development

```bash
npm install --ignore-scripts
npx playwright install --with-deps --only-shell chromium
npm run check
npm test
```

The runtime has no dependencies; Playwright is for development only.

| Gate | Verification |
|---|---|
| Static source | Exact correspondence between catalog, source files and exports; syntax checks; no runtime imports or external URLs |
| Browser | All control routes, actual interactions and form reset, no page errors or external requests, no horizontal overflow |
| Viewports | 930px, 390px and 320px |
| Motion matrix | Normal motion and reduced motion at each viewport |
| Package integrity | Fresh local archives, SHA-256 checksums, offline installation of all individual packages and umbrella, byte equality with source |
| Security | npm audit of development toolchain; no runtime dependencies |
| Deployment | GitHub Actions artifact and Pages deployment |
| Registry | GitHub Packages only, exact SHA-512 integrity for every immutable version |

For incremental development, the optional `GLINT_PACK_REUSE=1` mode can reuse previous individual archives in the destination. It still installs every archive and verifies the source bytes, package name and version. If a previous source changed, remove its cached archive before reusing. The release runs from an empty destination with reuse disabled.

Release tags and package versions are immutable: use a new version when correcting an already published release. Never replace mismatched package content.
