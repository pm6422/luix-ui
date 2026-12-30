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

Components use [`@solar-icons/react`](https://www.npmjs.com/package/@solar-icons/react), which npm installs as a peer dependency. Import only the style you need, and keep the style in the name so it stays visible in JSX:

```tsx
import { UserIcon as UserBoldDuotone } from "@solar-icons/react/bold-duotone";
```

The library code is MIT; the artwork is **Solar Icons by [480 Design](https://www.figma.com/community/file/1166831539721848736), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**. Applications must include this credit, for example in their README.

### Upgrading from 0.3.x

`solar-icon-set` (GPL-3.0) is no longer used. After moving your own imports, check these differences:

- `size` now takes precedence over `size-*`, `w-*` and `h-*` classes, including the 16px default inside buttons and menus.
- Colour classes such as `text-emerald-500` on the icon now take effect.
- `stroke-*` classes now change the line width of Linear icons.
- Icons are `display: block` under Tailwind's base styles instead of `inline-block`.
- Some names differ: `Magnifer` → `Magnifier`, `CPU` → `Cpu`, `Plain` → `Plane`, `BellBing` → `BellRing`.

## Localization (i18n)

Wrap your app with `UILocaleProvider` to localize all built-in labels across custom components (`ThemeAppearancePicker`, `AccountMenu`, `ConfirmDialog`, `SimpleTable`, `FormDialog`, `FormErrors`, `DataTable`, `CrudPageLayout`, etc.). Built-in locales include `"en"` (default) and `"zh-CN"`, and partial overrides are also supported:

```tsx
import { UILocaleProvider, resolveUILocale } from "@luixtech/ui";

<UILocaleProvider locale={resolveUILocale(currentLang)}>
  <App />
</UILocaleProvider>
```

## Style check

`luix-style-lint [directory]` (default `src`) reports colors outside the design tokens, and input fields and buttons with their own corners instead of the default ones. `--warn` only lists them. A line with `luix-style-ignore` is skipped, and so is a file with it at the top.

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
