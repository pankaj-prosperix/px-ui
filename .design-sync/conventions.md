## Building with PX UI

Every component ships from `@px-ui/core` on `window.PxUi`. `@px-ui/forms`
(Field, SelectField, CurrencySelectField, FileUploadField, PhoneInput,
FormInput/FormTextarea/FormCheckbox) and `@px-ui/ai` (Xandi and the `X*` chat
components) are merged into the same global — import everything from
`@px-ui/core`.

### Wrap the app in PXUIProvider

`PXUIProvider` is the root wrapper. It supplies the toast context
(`ToastProvider` + `AnchoredToastProvider`); without it, anything that raises a
toast throws. It takes only `children`.

```tsx
import { PXUIProvider, Button } from "@px-ui/core";

<PXUIProvider>
  <Button variant="primary">Send invite</Button>
</PXUIProvider>
```

Components that load options asynchronously — `Combobox`'s infinite/searchable
variants, anything built on `defineLoadOptions` — additionally need a
`@tanstack/react-query` `QueryClientProvider` above them, or they throw
"No QueryClient set". Mount it outside `PXUIProvider`.

### Compound components use a namespace API

18 components are namespaces, not single elements. Reach for `.Root` and its
parts rather than props: `Dialog`, `Popover`, `Combobox`, `Select`, `Menu`,
`Progress`, `InputGroup`, `SegmentedControl`, `Tabs`, `Tooltip`,
`BlockCheckboxGroup`, `BlockRadioGroup`, `Breadcrumbs`, `RadioGroup`,
`Collapsible`, `Field`, `FileUpload`, `XMessageActions`.

```tsx
<Dialog.Root>
  <Dialog.Trigger render={(props) => <Button {...props}>Open</Button>} />
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.HeaderContent>
        <Dialog.Title>Account Settings</Dialog.Title>
        <Dialog.Description>Update your details.</Dialog.Description>
      </Dialog.HeaderContent>
    </Dialog.Header>
    <Dialog.Footer>
      <Dialog.Close render={(props) => <Button {...props} variant="outline">Cancel</Button>} />
      <Button variant="primary">Save</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

Note the `render={(props) => ...}` slot pattern (Base UI) for triggers and
closes — do not nest a `<Button>` inside `Dialog.Trigger` directly.

### Styling idiom: Tailwind utilities on a `ppx-` preset

This is a Tailwind v4 design system. Style your own layout glue with these
families — **never invent colour names**; only `ppx-`prefixed values resolve.

| Family | Utilities | Values |
|---|---|---|
| Neutrals | `bg-ppx-neutral-*`, `text-ppx-neutral-*`, `border-ppx-neutral-*` | `1`–`18` (1 lightest) |
| Brand green | `bg-ppx-green-*`, `text-ppx-green-*` | `1`–`7` |
| Primary | `bg-ppx-primary-*`, `bg-ppx-primary-b-*`, `outline-ppx-primary-focus` | `1`–`7` |
| Danger | `bg-ppx-red-*`, `text-ppx-red-*`, `border-ppx-red-*` | `1`–`7` |
| Warning | `bg-ppx-yellow-*` | `1`–`7` |
| Semantic | `bg-ppx-background`, `text-ppx-foreground`, `text-ppx-muted-foreground`, `border-ppx-border` | — |
| Type scale | `text-ppx-h1`, `text-ppx-h2`, `text-ppx-h3`, `text-ppx-h4`, `text-ppx-base`, `text-ppx-sm`, `text-ppx-xs`, `text-ppx-xxs` | — |
| Fonts | `font-sans` (Lato R), `font-sans-light`, `font-sans-sb`, `font-sans-b` | — |
| Radius | `rounded-ppx-xs`, `rounded-ppx-s`, `rounded-ppx-m`, `rounded-ppx-l`, `rounded-ppx-xl`, `rounded-input`, `rounded-input-s` | — |
| Control sizing | `h-input`, `h-input-s`, `min-w-input`, `p-input` | — |
| Breakpoints | `ppx-sm:`, `ppx-md:`, `ppx-lg:`, `ppx-xl:`, `ppx-2xl:` | — |

Standard Tailwind spacing/flex/grid utilities (`flex`, `gap-4`, `px-3`,
`w-full`) work normally. Use `text-ppx-*` for type rather than `text-sm`.

### Where the truth lives

Read `_ds/<folder>/styles.css` and the `_ds_bundle.css` it imports for the real
compiled utilities and token values, and each component's `<Name>.prompt.md`
and `<Name>.d.ts` for its exact API before using it.

### An idiomatic composition

```tsx
<PXUIProvider>
  <div className="flex w-full max-w-sm flex-col gap-3">
    <Field.Root>
      <Field.Content>
        <Field.Title>Work email</Field.Title>
        <Field.Description>We'll send the invite here.</Field.Description>
      </Field.Content>
      <Input placeholder="you@company.com" />
    </Field.Root>
    <p className="text-ppx-neutral-11 text-ppx-xs">Invites expire after 7 days.</p>
    <Button variant="primary">Send invite</Button>
  </div>
</PXUIProvider>
```

`Button` variants: `default`, `primary`, `outline`, `primary-outline`, `ghost`,
`link`, `destructive`. Sizes: `default`, `sm`, `lg`, `icon`, `icon-sm`.

**Known gap:** `PhoneInput` currently crashes at render in this bundle (a CJS
interop problem in its `react-phone-input-2` dependency). Do not use it.
