# HmnDev-Tech.github.io

Two Next.js static sites in one repo, deployed together to GitHub Pages.

| Folder | URL | What |
| --- | --- | --- |
| [`profile/`](profile) | https://hmndev-tech.github.io/ | Main profile site (hamondev / HmnDev-Tech) |
| [`shevery/`](shevery) | https://hmndev-tech.github.io/shevery/ | Shevery landing page (built with `BASE_PATH=/shevery`) |

```
cd profile && pnpm install && pnpm dev
cd shevery && pnpm install && pnpm dev
```

`.github/workflows/pages.yml` builds both and assembles them into one artifact on every push to `main`.

## Artwork

- Profile avatar from the [public GitHub profile](https://github.com/HmnDev-Tech).
- Kazakhstan outline from [Natural Earth data via world.geo.json](https://github.com/johan/world.geo.json).
- Shevery screenshots from the [Shevery repository](https://github.com/HmnDev-Tech/shevery/tree/main/screenshots), converted to WebP for the site.
- Shevery site icon from the [Android launcher resources](https://github.com/HmnDev-Tech/shevery/blob/main/manager/src/main/res/mipmap-xxxhdpi/ic_launcher.webp).
