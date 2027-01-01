# cankode

The home page for cankode: the apps it publishes, their privacy policies, and the open-source projects behind them. Live at https://anderscan.github.io/cankode/.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). Pages are Markdown in `src/content/docs/`. The sidebar is set in `astro.config.mjs`.

What comes next is in the [roadmap](docs/ROADMAP.md).

## Preview

```sh
pnpm install
pnpm dev
```

To check the production build under the `/cankode` base path, run `pnpm build && pnpm preview`.

## Build

```sh
pnpm build
```

Output goes to `dist/`.

## Deploy

A push to `main`, or a manual run on `main`, builds the site and deploys it to GitHub Pages through `.github/workflows/pages.yml`. A later push or manual run on `main` cancels a run that is still going, so the older one may not deploy. A pull request, or a manual run on another branch, only builds. A push to a branch without a pull request does not start a build.
