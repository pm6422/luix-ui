# @luixtech/ui

High-density React + Tailwind CSS v4 + shadcn/ui component library shared across Luix projects.

## Installation

```bash
npm install @luixtech/ui
```

## Setup (Tailwind CSS v4)

Import the design tokens and register the package as a Tailwind v4 `@source` in your app's `main.css`:

```css
@import "tailwindcss";
@import "@luixtech/ui/styles.css";
@source "../node_modules/@luixtech/ui/dist";
```

Wrap your app with `ThemeProvider` and `Toaster`:

```tsx
import { ThemeProvider, Toaster } from "@luixtech/ui";

export function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="ui-theme">
      {/* your app */}
      <Toaster />
    </ThemeProvider>
  );
}
```

## Icons

Components use [`@phosphor-icons/react`](https://www.npmjs.com/package/@phosphor-icons/react) (MIT), which npm installs as a peer dependency. `ThemeProvider` wraps children in `<IconContext.Provider value={{ weight: "fill" }}>`, so follow the shared weight convention:

- **`fill` (default)**: toolbars, tables, menus, form inputs, navigation items, selected indicators, and semantic status feedback (`Notice`, `ConfirmDialog`, `Toaster`, `CopyStatusIcon`, etc.).
- **`regular`**: pure linear/structural strokes (carets, arrows, `+`, `−`, `×`, checkmarks, spinners, magnifying glass, link, sort, fingerprint, waveform, list, drag handles) and unselected toggle states (e.g. unfavorited star).
- **`duotone`**: `EmptyState` icons and large hero badges (e.g. `LocalSignInCard`).
- **`bold`**: micro structural marks (dialog close `X`, numeric stepper `−` / `+`, checkmarks, `DotsThree`).
- **Add and create actions**: always `<PlusIcon weight="regular" size={16} />`, not `PlusCircleIcon` or `PlusSquareIcon`. Without `weight="regular"` the `fill` default draws a solid square.

```tsx
import { CaretRightIcon, UserIcon } from "@phosphor-icons/react";

<UserIcon size={18} />
<CaretRightIcon size={14} weight="regular" />
```

`EmptyState` and `MobileNav` natively accept Phosphor icons and apply `duotone` and `fill` respectively.

## Localization (i18n)

Wrap your app with `UILocaleProvider` to localize all built-in labels across custom components (`ThemeAppearancePicker`, `AccountMenu`, `ConfirmDialog`, `SimpleTable`, `FormDialog`, `FormErrors`, `DataTable`, `CrudPageLayout`, etc.). Built-in locales include `"en"` (default) and `"zh-CN"`, and partial overrides are also supported:

```tsx
import { UILocaleProvider, resolveUILocale } from "@luixtech/ui";

<UILocaleProvider locale={resolveUILocale(currentLang)}>
  <App />
</UILocaleProvider>
```

## Style check

`luix-style-lint [directory]` (default `src`) reports colors outside the design tokens, input fields and buttons with their own corners instead of the default ones, icons of other libraries, `PlusCircleIcon` and `PlusSquareIcon`, and line icons without a `weight`. `--warn` only lists them. A line with `luix-style-ignore` is skipped, and so is a file with it at the top.

```json
"lint:style": "luix-style-lint"
```

## Included Modules

- **Theme & Feedback**: `ThemeProvider`, `useTheme`, `Toaster`, `InlineLoading`, `RouteLoading`
- **Sign-in & Account**: `useSession` (current user, sign-in settings, end of the session, silent sign-in), `useSilentSignIn`, `usePendingNavigation` (loading state of sign-in links; hides the page first in apps on the iOS home screen), `leavePage` (leaves for another site with the same fade), `signInUrl`, `signOut`, `accountSwitcher`, `AuthErrorBanner`, `ServerUnreachable`, `LocalSignInCard`, `AccountMenu`, `AccountSettingsLayout`, `AccountAppearance`, `AccountHubPreferences`, `DisplayPreferencesForm`
- **Copying**: `CopyButton` (an icon, or a normal button when it has a text), `CopyStatusIcon` and `useCopied` for own buttons
- **Helpers**: `copyText` (returns whether it worked), `getErrorMessage(err, fallback?)`, `formatDateTime`, `formatUserTime(value, user, mode?)`
- **Dialogs**: `BaseDialog`, `FormDialog`, `FormError` (one message), `FormErrors` (all errors of the fields), `ConfirmDialog`, `ConfirmPopover`
- **Forms**: `LoadingButton`, `NumericStepperInput`, `MultiSelect`, `RequiredFormLabel`, `FormFieldInput`, `FormFieldSelect`, `FormFieldSwitch`, `FormFieldCombobox`, `FormFieldMultiSelect`
- **Navigation & Display**: `TopNav`, `MobileNav` (both take the router's `Link` as `linkComponent`), `BackButton`, `DateTimeDisplay`, `DetailCard`, `EmptyState` (instead of a list without entries; with `icon` for a page or section, only text for short lists), `Notice` (message inside a page or dialog; `tone`: `blue` explains, `emerald` success, `amber` warning, `rose` error), `StatusBadge`, `LuixTechFooter`
- **Data Table & CRUD (`@luixtech/ui/table`)**: `DataTable`, `CrudPageLayout`, `CrudTableToolbar`, `DataTableColumnHeader`, `DataTableFacetedFilter`, `DataTablePagination`, `DataTableRowActions`, `DataTableSortList`, `DataTableViewOptions`, `crudTableFeatures`
- **Base Primitives (`ui/*`)**: shadcn/ui + Radix primitives (`Button`, `Dialog`, `Input`, `Select`, `Table`, `Tabs`, `Tooltip`, etc.)

Do not style the shadcn files in `src/components/ui`; keep them as shadcn delivers them, so they can be updated. Our look belongs into a wrapper in `src/components/custom` (for inputs, selects, checkboxes, switches and menu marks: `form-field/controls.tsx`), which `src/index.ts` exports under the original name. Components of the library import the wrapper, not the original. `action-bar` and `input-group` are our own.

## Publishing

Push a `v*` tag (e.g. `git tag v0.1.0 && git push --tags`) to trigger `.github/workflows/publish.yml`, or run locally:

```bash
npm run build
npm publish --access public
```
