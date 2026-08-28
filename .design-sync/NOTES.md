# px-ui design-sync notes

## Repo shape

- **Storybook is NOT installed.** `.storybook/` dirs at the repo root and in
  `packages/core` + `packages/forms`, plus 26 `*.stories.tsx`, are orphaned
  leftovers. Commit `176b76e` ("Integrate fumadocs", 2025-12-08) removed
  Storybook 8.6.12 from the root `package.json` and replaced it with
  `apps/docs` (fumadocs). `pnpm-lock.yaml` has zero storybook entries.
  → `shape: "package"` is pinned in config. Do not let auto-detection flip it
  back: `[DETECT]` still finds `packages/core/.storybook` and guesses
  `shape=storybook` on every build; the `[CONFIG]` line confirms the override.

- **Multi-package DS.** One converter run covers three workspace packages:
  `@px-ui/core` (the `pkg`), with `@px-ui/forms` and `@px-ui/ai` merged into
  `window.PxUi` via `extraEntries` package-relative paths
  (`../forms/dist/index.js`, `../ai/dist/index.js`).

## Gotchas worth knowing before the next sync

- **Namespace re-exports are invisible to `.d.ts` component discovery.**
  `core/src/index.ts` uses `export * as Dialog from "./components/dialog"` for
  16 components. `exportedNames()` only sees value declarations, so those
  components silently vanished from the roster (first build found 33, not 49).
  → Every one of them is pinned explicitly in `cfg.componentSrcMap`. **If a new
  compound component is added upstream as `export * as X`, it will NOT appear
  until it is added to `componentSrcMap`.** This is the single most likely way
  a future sync silently under-reports.

- **`cssEntry` is bounded to the package dir.** A path resolving outside
  `packages/core` is silently skipped with a `!` warn (not an error), and the
  build still exits 0 — leaving `_ds_bundle.css` as vendored third-party CSS
  only, with every preview unstyled. Watch for the
  `css: dist/px-ui-compiled.css (113 KB, appended)` line; its absence means
  the styling is gone.

- **The DS ships tokens, not utilities.** `packages/core/dist/index.css` is a
  4.2 KB Tailwind v4 `@theme` block — CSS custom properties only, zero compiled
  utility classes. Components style themselves with utilities that consuming
  apps compile. design-sync therefore compiles its own stylesheet:
  `.design-sync/tailwind.css` → `packages/core/dist/px-ui-compiled.css`
  (113 KB, 807 utility rules, 203 tokens), via a `@tailwindcss/cli` pinned to
  the repo's `4.1.18` in the isolated `.ds-sync/`. `core/` and `ai/` each
  declare their own `@source` globs inside their `index.css`, so importing
  those covers them; `forms` has no `index.css` and needs its explicit
  `@source` line. **Pin the CLI version** — an unpinned `^4.1.18` installed
  4.3.3, which is a different compiler.
  `.design-sync/node_modules` → `../.ds-sync/node_modules` symlink is required
  for `@import "tailwindcss"` to resolve; it is gitignored, so recreate it on
  a fresh clone.

- **Excluded from the roster** via `componentSrcMap: null`: 16 icon exports
  (`FileIcon`, `PdfIcon`, …) and `AvatarImpl` — internals, not card-worthy;
  still importable from the bundle. Also excluded:
  - `Toast` — the package exports only the lowercase `toast()` /
    `anchoredToast()` functions and `ToastProvider`; there is no `Toast`
    component export, so pinning it fails `[BUNDLE_EXPORT]`.
  - `OTPInput` — the third-party `input-otp` package re-exported via
    `export * from "input-otp"`. px-ui's own `OtpInput` is separate and kept.

- **`cfg.provider` = `PXUIProvider`.** Takes children only, no required props.
  It wraps `ToastProvider` + `AnchoredToastProvider`, which toast-dependent
  components need.

- **`react-hook-form` must be resolvable from `packages/core/node_modules`.**
  `FormInput` / `FormTextarea` / `FormCheckbox` previews import it, but it is a
  peer dep installed only under `packages/forms/node_modules`, and the preview
  compiler resolves from the `--node-modules` path (core's). Fresh-clone step:
  ```
  ln -sfn ../../forms/node_modules/react-hook-form packages/core/node_modules/react-hook-form
  ```
  Not tracked by git and pnpm may drop it on install — recreate when
  `Could not resolve "react-hook-form"` appears in the build log.

- **Previews must import everything from `@px-ui/core`, never `@px-ui/forms`
  or `@px-ui/ai`.** Only the main `pkg` specifier is redirected to the global.
  forms/ai components ARE on `window.PxUi` (merged via `extraEntries`), so
  `import { PhoneInput, Xandi } from "@px-ui/core"` resolves correctly, while
  importing from their real package name fails with `Could not resolve`.

- **Async components need the QueryClientProvider from the BUNDLE's own
  react-query instance.** `Combobox`'s async/infinite variants use
  `@tanstack/react-query` internally. Importing react-query inside a preview
  file creates a *second* copy with its own context, so the component still
  throws `No QueryClient set` even though a provider is visibly mounted.
  The fix is `.design-sync/preview-query.ts`, bundled via `extraEntries`, with
  `cfg.provider` mounting it by `$ref`:
  ```json
  "provider": {"component": "QueryClientProvider",
               "props": {"client": {"$ref": "previewQueryClient"}},
               "inner": {"component": "PXUIProvider"}}
  ```
  Do not "fix" a react-query error by wrapping cells inside a preview file.

- **`cardMode: "column"`** is set for BlockCheckboxGroup, BlockRadioGroup,
  Collapsible, Input, OtpInput, SegmentedControl, Tooltip (stories wider than a
  grid cell), and **`cardMode: "single"`** for Dialog (open overlay).

- **Tailwind only emits utilities it sees used — safelist the token surface.**
  Designs built on this DS load the static CSS closure and never re-run
  Tailwind, so a class that isn't in `_ds_bundle.css` silently does nothing.
  Before the safelist, `bg-ppx-yellow-3`, `text-ppx-neutral-15`,
  `bg-ppx-green-7`, `text-ppx-h2`, `text-ppx-xxs`, `rounded-ppx-xl` and
  `border-ppx-primary-3` were all absent even though their tokens exist —
  meaning `conventions.md` would have documented dead class names.
  `.design-sync/tailwind.css` now carries `@source inline(...)` blocks covering
  the full `ppx-` matrix (113 KB → 258 KB). **Anything newly documented in
  `conventions.md` must be spot-checked against
  `packages/core/dist/px-ui-compiled.css`, not just against the `@theme`
  tokens.**

- **`OtpInput` has no `lg` size.** `otpInputSlotVariants` defines only
  `default` and `sm`; passing `lg` falls through cva to no size classes and the
  slots collapse. (Cost one preview iteration.)

- **JSX comments**: a `//` comment placed directly among JSX children renders
  as visible text. Use `{/* */}` or put the comment above the component.

## Action required — a real bug, not a sync artifact

- **`PhoneInput` crashes at render inside the design-sync bundle.**
  `window.PxUi.PhoneInput` is a function, but rendering it throws
  `Element type is invalid: ... got: object` from its own render method.
  Cause: `react-phone-input-2` is CJS whose `module.exports` is
  `{ default: fn, __esModule: true }`. The converter inlines it and the
  `__toESM(require_lib(), 1)` interop leaves `import_react_phone_input_2.default`
  as an object rather than the component, so px-ui's `PhoneInput` renders an
  object as an element.
  → Shipped as a **floor card** (typographic, does not mount, so it cannot
  crash a card). It remains exported on `window.PxUi`, so a design that uses
  `PhoneInput` will still break until the interop is fixed upstream.
  Worth verifying whether the same interop path affects consuming apps.

## Known render warns (triaged — not new)

- `[TOKENS_MISSING]` for 9 custom properties: `--toast-index`,
  `--collapsible-panel-height`, `--active-tab-width`, `--active-tab-left`,
  `--toast-height`, `--toast-swipe-movement-x`, `--toast-swipe-movement-y`,
  `--toast-offset-y`, and one more. These are injected at runtime by Base UI
  (`@base-ui/react`) via inline styles for animation/measurement. They are
  correctly absent from static stylesheets. **Do not chase.**

- `[RENDER_THIN]` on `Spinner` — a spinner genuinely is a few px tall with no
  text. Legitimate.

- `[RENDER_THIN]` on `Dialog` and `XMessageActions` — both render real content
  (confirmed in the review screenshots); the measured height collapses to 0
  because the content is `position: fixed` / portalled. Benign.

## Build commands

```
pnpm -F "@px-ui/core..." -F "@px-ui/forms..." -F "@px-ui/ai..." build \
  && ./.ds-sync/node_modules/.bin/tailwindcss -i .design-sync/tailwind.css \
     -o packages/core/dist/px-ui-compiled.css

node .ds-sync/package-build.mjs --config .design-sync/config.json \
  --node-modules packages/core/node_modules \
  --entry packages/core/dist/index.js --out ./ds-bundle
node .ds-sync/package-validate.mjs ./ds-bundle
```

`packages/*/dist/` is gitignored, so writing the compiled CSS there is safe.

- **`Field.Root orientation="horizontal"` squeezes its label column when the
  control is a full-width `Input`.** In the repo's own `field-horizontal-demo`
  (which already sets `max-w-2xl`), the first row's "Full Name" label wraps and
  its description renders one word per line; the second row, whose control is a
  fixed-width `Switch`, lays out correctly. Reproduced faithfully in the
  preview and graded `close` rather than neutralised. Worth confirming on the
  live docs site and fixing upstream.

## Re-sync risks — what to watch next time

- **New `export * as X` components will silently not appear.** The roster comes
  from `componentSrcMap` pins for all 16 namespace exports. Diff
  `packages/core/src/index.ts` against `componentSrcMap` before trusting the
  component count. Same for anything added to `@px-ui/forms` / `@px-ui/ai`.

- **Two fresh-clone setup steps are gitignored and will be missing:**
  `ln -sfn ../.ds-sync/node_modules .design-sync/node_modules` (so
  `@import "tailwindcss"` resolves) and
  `ln -sfn ../../forms/node_modules/react-hook-form packages/core/node_modules/react-hook-form`
  (so the Form* previews compile). pnpm install may also drop the second one.

- **`conventions.md` documents ~90 utility class names.** They only resolve
  because of the `@source inline(...)` safelist in `.design-sync/tailwind.css`.
  If that file is edited, re-verify the documented classes against
  `packages/core/dist/px-ui-compiled.css` — a dropped safelist line turns
  documented vocabulary into silently dead classes.

- **Previews were machine-ported from `apps/docs/src/components/*-demo.tsx`**
  via `.design-sync/.gen-previews.py`. They are now owned files and will NOT
  pick up upstream demo changes. If the docs demos are revised meaningfully,
  re-run the generator (it skips nothing — it overwrites) and re-grade.
  Hand-authored, generator-unsafe previews to preserve: `Button`,
  `Breadcrumbs`, `Dialog`, `OtpInput`, `FileUploadField`, `PXUIProvider`, and
  all 10 `X*`/`Xandi*` AI previews.

- **Only partially verified:** `Menu`, `Popover`, `Tooltip` and `Select` cards
  show closed triggers only — their popups are click/hover-driven and cannot
  render statically, so the popup styling is NOT covered by any grade.

- **Build assumptions:** node v24.14.0, pnpm 10.15.0, `@tailwindcss/cli`
  pinned to 4.1.18 in `.ds-sync/` (an unpinned range installs 4.3.x, a
  different compiler). `Avatar` previews load remote images — grading those
  cards needs network egress.

- **`_ds_sync.json` is now the anchor.** A re-sync should fetch it from the
  project and pass `--remote`; only changed components will re-verify.
