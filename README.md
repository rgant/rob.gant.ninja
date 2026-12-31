# rob.gant.ninja

Personal Website

[How I built this website](https://rob.gant.ninja/ninja-site/)

## Deployment

```sh
npm run deploy
```

### Setup

Install the command line tools that `Brewfile` names:

```sh
brew bundle
```

Install the Node version that `.nvmrc` names:

```sh
nvm install
```

Configure AWS: `aws configure --profile personal`. Use profiles, don't setup
default credentials. If you want to stop typing `--profile` then use `export
AWS_PROFILE=personal`.

Configure S3cmd: `s3cmd --configure`

## Linting

```sh
npm run lint
```

## Accessibility

`npm run lint:code` checks Astro markup as well as the TypeScript sources.
To scan the built pages, install Chromium once and run the tests after a build.

```sh
npx playwright install chromium
npm run build
npm test
```

The tests start a local Astro preview and stop it when finished. Each HTML
file in `dist/` gets its own axe scan. A failure lists the rule, affected
elements and a link to the rule's documentation.

## Local Server

```sh
npm run dev
```
