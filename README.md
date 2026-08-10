# design-prototype starter

This project is powered by [sku](https://github.com/seek-oss/sku), [braid](https://github.com/seek-oss/braid-design-system) and built with [React](https://facebook.github.io/react).

## Getting Started

First of all, make sure you&#39;ve installed [npm](https://docs.npmjs.com/cli/configuring-npm/install).

Then, install dependencies:

```sh
$ npm i
```

After `npm start`, open the home page (`/`) or browse **UI templates** at `/templates`. Five FY27 prototype pages are included (talent search, screening, employer dashboard, job ad builder, candidate homepage).

## Workflow

Start a local development server:

```sh
$ npm run start
```

Run unit tests:

```sh
$ npm run test
```

Lint and format code:

```sh
$ npm run lint
$ npm run format
```

Build assets for production:

```sh
$ npm run build
```

## AI tooling (Cursor & Claude Code)

This starter is configured for **Cursor** and **Claude Code** without vendoring SEEK design documentation in the repo.

- **SEEK design guidance:** [the-phantom-markdown](https://github.com/seek-oss/the-phantom-markdown) — fetch the relevant markdown file when you need accessibility, content, visual, or systems guidance. Start from [`seek-design.md`](https://github.com/seek-oss/the-phantom-markdown/blob/master/seek-design.md).
- **Cursor:** Rules in [.cursor/rules/](.cursor/rules/) — `00-core.mdc` (prototype non-negotiables) and `05-seek-canonical-sources.mdc` (phantom-markdown URL index) are always loaded.
- **Claude Code:** Project memory is [CLAUDE.md](CLAUDE.md) — non-negotiable prototype rules plus phantom-markdown fetch URLs.

**Braid implementation:** fetch [`systems.md`](https://github.com/seek-oss/the-phantom-markdown/blob/master/systems/systems.md) from phantom-markdown; use [Braid docs](https://seek-oss.github.io/braid-design-system/) and `node_modules/braid-design-system/dist/lib/components/` for component APIs.
