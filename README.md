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

Pushes to `main` (or a manual run on `main`) build the site and deploy it to GitHub Pages through `.github/workflows/pages.yml`. Pull requests run the build only. A manual run of the workflow deploys only when it is started on `main`. Pull requests never deploy.
