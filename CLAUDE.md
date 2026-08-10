# design-prototype starter — Claude Code memory

SEEK Jobs prototype on `sku` + `vite` + React 19, using the [Braid Design System](https://seek-oss.github.io/braid-design-system/) with the `seekJobs` theme. App entry: `src/App/App.tsx`.

## Run commands

| Command          | Purpose                               |
| ---------------- | ------------------------------------- |
| `npm start`      | Local dev server (`sku start`)        |
| `npm test`       | Vitest run (`sku test --run`)         |
| `npm run lint`   | Lint the project (`sku lint`)         |
| `npm run format` | Format the project (`sku format`)     |
| `npm run build`  | Build production assets (`sku build`) |

## Non-negotiable rules

- Use `BraidProvider` with the `seekJobs` theme (already wired in `src/App/App.tsx`). Do not switch themes.
- Always import `'braid-design-system/reset';` first in the entry file.
- Prefer Braid components and theme tokens over custom CSS. Never use `style={{ ... }}`.
- Apply all spacing through layout primitives: `Stack`, `Inline`, `Columns`, `Tiles`, `Box`, `ContentBlock`, `PageBlock`, `Bleed`. Components do not own surrounding whitespace.
- All spacing is on the **4px grid** (`xxsmall`…`xxxlarge`). All colours are Braid `tone` / `background` / `foreground` tokens — never raw hex codes.
- Custom CSS, when truly required, lives in `*.css.ts` (vanilla-extract) and uses `vars` from `braid-design-system/css`.
- Accessible by default: keep `:focus-visible`, label `Checkbox` / `RadioGroup` / `RadioItem`, never render a `disabled` Button.
- At most **one** `brandAccent` hero action per screen. Primary actions = `formAccent`; secondary = `neutral`.
- Do not invent component names — verify against `node_modules/braid-design-system/dist/lib/components/`.

## Design guidance — phantom-markdown only

There is **no local design documentation** in this repo. SEEK design guidance lives in [the-phantom-markdown](https://github.com/seek-oss/the-phantom-markdown). Fetch the relevant file with the web tool when the task needs accessibility, content, visual, or systems guidance.

**Repository:** https://github.com/seek-oss/the-phantom-markdown  
**Raw base:** `https://raw.githubusercontent.com/seek-oss/the-phantom-markdown/refs/heads/master`

### Start here

| Topic           | Fetch URL                                                                                                        |
| --------------- | ---------------------------------------------------------------------------------------------------------------- |
| Hub (index)     | https://raw.githubusercontent.com/seek-oss/the-phantom-markdown/refs/heads/master/seek-design.md                 |
| Accessibility   | https://raw.githubusercontent.com/seek-oss/the-phantom-markdown/refs/heads/master/accessibility/accessibility.md |
| Content & voice | https://raw.githubusercontent.com/seek-oss/the-phantom-markdown/refs/heads/master/content/content.md             |
| Design systems  | https://raw.githubusercontent.com/seek-oss/the-phantom-markdown/refs/heads/master/systems/systems.md             |
| Visual design   | https://raw.githubusercontent.com/seek-oss/the-phantom-markdown/refs/heads/master/visual/visual.md               |

### On demand

| Topic                  | Fetch URL                                                                                                 |
| ---------------------- | --------------------------------------------------------------------------------------------------------- |
| Accessibility review   | https://raw.githubusercontent.com/seek-oss/the-phantom-markdown/refs/heads/master/accessibility/review.md |
| Email                  | https://raw.githubusercontent.com/seek-oss/the-phantom-markdown/refs/heads/master/systems/email.md        |
| Native (iOS / Android) | https://raw.githubusercontent.com/seek-oss/the-phantom-markdown/refs/heads/master/systems/native.md       |
| Custom elements        | https://raw.githubusercontent.com/seek-oss/the-phantom-markdown/refs/heads/master/systems/custom.md       |

### Braid detail

`systems.md` covers Braid usage for SEEK Jobs (tokens, spacing, components, responsive, do's/don'ts). `visual.md` is still a placeholder upstream.

- **Component APIs:** https://seek-oss.github.io/braid-design-system/
- **Installed source:** `node_modules/braid-design-system/dist/lib/components/`
- **Snippet templates:** search `node_modules/braid-design-system` for `*.snippets.tsx` (e.g. under `playroom/templates/`)

`BraidProvider` with `seekJobs` is already in `src/App/App.tsx` — do not add another provider.

Do not re-fetch the same phantom-markdown URL multiple times in one session — cache it in your reasoning context.
