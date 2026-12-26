# Release and verification

1. Verify the catalog has exactly 145 controls, its source directory has the same modules, and every module is an umbrella export.
2. Run static source checks, the complete six-group Chromium matrix and development dependency audit.
3. Produce 145 individual archives and one umbrella archive from a fresh output directory; install all 146 offline and compare distributed source bytes, names and versions against the repository.
4. Generate SHA-256 checksums and validate every archive before releasing a new immutable tag.
5. Publish the matching versions to GitHub Packages only, comparing SHA-512 dist integrity against each archive. Never overwrite mismatched versions.
6. Verify all package versions, the release's assets and successful GitHub Actions Pages deployment. Resolve any real issues before reporting completion.

The package scope is `@brajesh31-dev`. No npmjs staging or publishing is performed. No credential is embedded in source, archives, or configuration; GitHub Actions uses its ephemeral token.
