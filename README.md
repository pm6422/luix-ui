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

Icons come from [`@phosphor-icons/react`](https://www.npmjs.com/package/@phosphor-icons/react) (MIT), a peer dependency. `ThemeProvider` sets the default weight `fill`:

| Weight | Use |
| :--- | :--- |
| `fill` (default) | Actions, menus, navigation, status |
| `regular` | Line icons (arrows, carets, `+`, `−`, `×`, check marks, spinners, search, link, sort, lists, drag handles) and toggles that are off |
| `bold` | Very small marks, such as the `X` of dialogs |
| `duotone` | Large icons; `EmptyState` sets it itself |

Buttons that add something use `<PlusIcon weight="regular" size={16} />`. With `fill` it would be a solid square.

## Languages

Built-in texts are in English (default) and Chinese (`zh-CN`); single texts can be overridden:

```tsx
<UILocaleProvider locale={resolveUILocale(currentLang)}>
  <App />
</UILocaleProvider>
```

## Style check

`luix-style-lint [directory]` (default `src`) reports:

- colors outside the design tokens
- input fields and buttons with their own corners
- icons of other libraries, `PlusCircleIcon` and `PlusSquareIcon`, and line icons without a `weight`

`--warn` only lists them. `luix-style-ignore` in a line skips the line, at the top of a file the whole file.

## Components

- **Theme & Feedback**: `ThemeProvider`, `useTheme`, `Toaster`, `InlineLoading`, `RouteLoading`
- **Sign-in & Account**: `createAccountApi(http)` (requests for signing in and the own account; own fields with `createAccountApi<User, Config>`), `useTimeZones(accountApi)`, `useSession` (current user, sign-in settings, end of the session, silent sign-in), `useSilentSignIn`, `usePendingNavigation` (loading state of sign-in links; hides the page first in apps on the iOS home screen), `leavePage` (leaves for another site with the same fade), `signInUrl`, `signOut`, `accountSwitcher`, `AuthErrorBanner`, `ServerUnreachable`, `SignInButton` (small link at the top of a start page; takes the result of `usePendingNavigation`), `LocalSignInCard`, `AccountMenu`, `AccountSettingsLayout`, `AccountAppearance`, `AccountHubPreferences`, `DisplayPreferencesForm`
- **Copying**: `CopyButton` (an icon, or a normal button when it has a text), `CopyStatusIcon` and `useCopied` for own buttons
- **Helpers**: `copyText` (returns whether it worked), `getErrorMessage(err, fallback?)`, `retryTemporaryError` (`retry` of the `QueryClient`: once more without an answer or after 502, 503 and 504), `formatDateTime`, `formatUserTime(value, user, mode?)`
- **Dialogs**: `BaseDialog`, `FormDialog`, `FormError` (one message), `FormErrors` (all errors of the fields), `ConfirmDialog`, `ConfirmPopover`
- **Forms**: `LoadingButton`, `NumericStepperInput`, `MultiSelect`, `RequiredFormLabel`, `FormFieldInput`, `FormFieldSelect`, `FormFieldSwitch`, `FormFieldCombobox`, `FormFieldMultiSelect`
- **Navigation & Display**: `TopNav`, `MobileNav` (both take the router's `Link` as `linkComponent`; an item of `MobileNav` with `onSelect` instead of `href` is a button, e.g. for a sheet with more pages), `BackButton`, `DateTimeDisplay`, `DragHandleIcon` (six dots, for entries that can be reordered), `DetailCard`, `EmptyState` (instead of a list without entries; with `icon` for a page or section, only text for short lists), `ErrorText` (instead of content that could not be loaded; `onRetry` adds a button), `Notice` (message inside a page or dialog; `tone`: `blue` explains, `emerald` success, `amber` warning, `rose` error), `StatusBadge`, `LuixTechFooter`
- **Data Table & CRUD (`@luixtech/ui/table`)**: `DataTable`, `CrudPageLayout`, `CrudTableToolbar`, `DataTableColumnHeader`, `DataTableFacetedFilter`, `DataTablePagination`, `DataTableRowActions`, `DataTableSortList`, `DataTableViewOptions`, `crudTableFeatures`, `useClientCrudTable`
- **Base Primitives (`ui/*`)**: shadcn/ui + Radix primitives (`Button`, `Dialog`, `Input`, `Select`, `Table`, `Tabs`, `Tooltip`, etc.)

## Development

Do not style the shadcn files in `src/components/ui`, so they can be updated. Our look belongs into a wrapper in `src/components/custom` (for inputs, selects, checkboxes, switches and menu marks: `form-field/controls.tsx`), which `src/index.ts` exports under the original name. Components of the library import the wrapper. `action-bar` and `input-group` are our own.

```bash
npm run typecheck
npm run build
```

To publish, raise the version and push its tag; GitHub Actions does the rest:

```bash
npm version patch
git push --follow-tags
```
