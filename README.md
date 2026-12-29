# Locastle

Use Node 24.15 or later in the Node 24 series and pnpm 10.29.3.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Verification

```sh
pnpm check
pnpm lint
pnpm test:unit --run
pnpm exec playwright install chromium
pnpm test
```

The browser tests build the page and start the preview on port 4173.
Run `pnpm build` to generate the static site in `build/`.
