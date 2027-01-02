// Utilities
export { cn, toBase64 } from "@/lib/utils";
export {
  accountCenterUrl,
  signInUrl,
  switchAccountUrl,
  type AccountCenterSection,
  type AccountCenterUrlOptions,
} from "@/lib/sign-in-url";
export {
  accountCenterOpener,
  accountSwitcher,
  signOut,
} from "@/lib/sign-out";
export { leavePage } from "@/lib/leave-page";
export { copyText } from "@/lib/clipboard";
export { useCopied } from "@/hooks/use-copied";
export {
  createAccountApi,
  type AccountApi,
  type AuthConfig,
  type CurrentUser,
} from "@/lib/account-api";
export { useSession, type Session } from "@/hooks/use-session";
export { useTimeZones } from "@/hooks/use-time-zones";
export { usePendingNavigation, type PendingNavigation } from "@/hooks/use-pending-navigation";
export { useSilentSignIn } from "@/hooks/use-silent-sign-in";
export { getErrorMessage } from "@/lib/handle-error";
export { retryTemporaryError } from "@/lib/retry-temporary-error";
export {
  formatDateTime,
  formatUserTime,
  type DateTimeMode,
  type UserTimePreferences,
  DEFAULT_TIME_ZONE,
  DEFAULT_DATE_FORMAT,
  DEFAULT_TIME_FORMAT,
  DEFAULT_DATE_TIME_FORMAT,
} from "@/lib/date-time";

// Theme, Locale & Feedback
export {
  ThemeProvider,
  useTheme,
  type Theme,
  type ThemeProviderProps,
} from "@/components/theme-provider";
export {
  UILocaleProvider,
  useUILocale,
  useUILocaleTag,
  enLocale,
  zhCNLocale,
  resolveUILocale,
  type UILocale,
  type UILocaleTag,
  type UILocaleOverrides,
  type UILocaleProviderProps,
  type DeepPartial,
} from "@/components/ui-locale-provider";
export { Toaster } from "@/components/custom/toaster";
export { InlineLoading } from "@/components/custom/inline-loading";
export { default as RouteLoading } from "@/components/custom/route-loading";

// Custom High-Level Components
export {
  ActionIconButton,
  ActionTooltip,
  actionIconButtonClass,
  type ActionIconButtonProps,
  type ActionTooltipProps,
} from "@/components/custom/action-icon-button";
export {
  AccountHubGroup,
  AccountHubRow,
  AccountHubSignOut,
  type AccountHubGroupProps,
  type AccountHubRowProps,
  type AccountHubSignOutProps,
} from "@/components/custom/account-hub";
export {
  AccountIdentityCard,
  type AccountIdentityCardProps,
} from "@/components/custom/account-identity-card";
export {
  AccountAppearance,
  type AccountAppearanceProps,
  AccountHubPreferences,
  AccountSettingsLayout,
  type AccountHubPreferencesProps,
  type AccountSettingsLayoutProps,
} from "@/components/custom/account-settings";
export {
  ServerUnreachable,
  type ServerUnreachableProps,
} from "@/components/custom/server-unreachable";
export {
  SignInButton,
  type SignInButtonProps,
} from "@/components/custom/sign-in-button";
export {
  LocalSignInCard,
  type LocalSignInCardProps,
} from "@/components/custom/local-sign-in-card";
export { TopNav, type TopNavProps } from "@/components/custom/top-nav";
export {
  MobileNav,
  type MobileNavButtonItem,
  type MobileNavLinkItem,
  type MobileNavProps,
} from "@/components/custom/mobile-nav";
export { isNavActive, type NavItem, type NavLink } from "@/lib/nav";
export {
  StatusBadge,
  type BadgeTone,
  type StatusBadgeProps,
} from "@/components/custom/status-badge";
export {
  SideNavLayout,
  SideNavSection,
  type SideNavItem,
  type SideNavLayoutProps,
  type SideNavSectionProps,
} from "@/components/custom/side-nav-layout";
export {
  AccountMenu,
  type AccountMenuItem,
  type AccountMenuProps,
  type AccountMenuUser,
} from "@/components/custom/account-menu";
export {
  DefaultAvatar,
  type DefaultAvatarProps,
} from "@/components/custom/default-avatar";
export {
  AuthErrorBanner,
  type AuthErrorBannerProps,
} from "@/components/custom/auth-error-banner";
export {
  CopyButton,
  CopyStatusIcon,
  type CopyButtonProps,
  type CopyStatusIconProps,
} from "@/components/custom/copy-button";
export {
  DragHandleIcon,
  type DragHandleIconProps,
} from "@/components/custom/drag-handle-icon";
export { SearchInput, type SearchInputProps } from "@/components/custom/search-input";
export { ErrorText, type ErrorTextProps } from "@/components/custom/error-text";
export { EmptyState, type EmptyStateProps } from "@/components/custom/empty-state";
export {
  Notice,
  type NoticeProps,
  type NoticeTone,
} from "@/components/custom/notice";
export {
  BackButton,
  getBackButtonClassName,
  type BackButtonProps,
  type BackButtonVariant,
} from "@/components/custom/back-button";
export {
  DateTimeDisplay,
  type DateTimeDisplayProps,
} from "@/components/custom/date-time-display";
export {
  DisplayPreferencesForm,
  type DisplayPreferencesFormProps,
  type DisplayPreferencesPayload,
  type DisplayPreferencesUser,
  type DisplayTimeFormat,
  type TimeZoneOption,
} from "@/components/custom/display-preferences-form";
export {
  PageHeader,
  type PageHeaderProps,
} from "@/components/custom/page-header";
export {
  CheckboxCards,
  RadioCards,
  type CheckboxCardsProps,
  type ChoiceCardOption,
  type ChoiceCardTone,
  type RadioCardsProps,
} from "@/components/custom/choice-cards";
export {
  ThemeAppearancePicker,
  type ThemeAppearancePickerProps,
} from "@/components/custom/theme-appearance-picker";
export {
  ConfirmDialog,
  type ConfirmDialogProps,
  type ConfirmVariant,
} from "@/components/custom/confirm-dialog";
export { ConfirmPopover } from "@/components/custom/confirm-popover";
export {
  LoadingButton,
  type LoadingButtonProps,
} from "@/components/custom/loading-button";
export {
  LuixTechLogo,
  LuixTechBadge,
  LUIXTECH_PORTAL_URL,
  type LuixTechLogoProps,
  type LuixTechLogoSize,
  type LuixTechBadgeProps,
} from "@/components/custom/luixtech-logo";
export {
  LuixTechFooter,
  type LuixTechFooterProps,
  type LuixTechFooterLink,
} from "@/components/custom/luixtech-footer";
export {
  NumericStepperInput,
  type NumericStepperInputProps,
} from "@/components/custom/numeric-stepper-input";
export { DetailCard } from "@/components/custom/detail-card";
export { RequiredFormLabel } from "@/components/custom/required-form-label";
export {
  default as MultiSelect,
  type Option as SelectOption,
} from "@/components/custom/multi-select";
export {
  SimpleTable,
  type SimpleColumn,
  type SimpleTableProps,
  type ServerPagination,
} from "@/components/custom/simple-table";

// Dialog System
export {
  BaseDialog,
  type BaseDialogProps,
  type BaseDialogSize,
} from "@/components/custom/dialog/base-dialog";
export {
  default as FormDialog,
  type FormDialogProps,
} from "@/components/custom/dialog/form-dialog";
export { FormError, type FormErrorProps } from "@/components/custom/dialog/form-error";
export {
  default as FormErrors,
  type FormErrorsProps,
} from "@/components/custom/dialog/form-errors";

// Form Fields
export { formControlClassName } from "@/components/custom/form-field/control-styles";
export { default as FormFieldInput } from "@/components/custom/form-field/input";
export { default as FormFieldSelect } from "@/components/custom/form-field/select";
export { default as FormFieldSwitch } from "@/components/custom/form-field/switch";
export { default as FormFieldCombobox } from "@/components/custom/form-field/combobox";
export { default as FormFieldMultiSelect } from "@/components/custom/form-field/multi-select";

// The shadcn components with our look; these win over the originals of the same name below.
export {
  Checkbox,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  Input,
  RadioGroupItem,
  SelectItem,
  SelectTrigger,
  Switch,
  Textarea,
} from "@/components/custom/form-field/controls";

// Base UI Primitives (shadcn/ui); keep these files as shadcn delivers them.
export * from "@/components/ui/action-bar";
export * from "@/components/ui/alert";
export * from "@/components/ui/alert-dialog";
export * from "@/components/ui/avatar";
export * from "@/components/ui/badge";
export * from "@/components/custom/button";
export * from "@/components/ui/card";
export * from "@/components/ui/checkbox";
export * from "@/components/ui/collapsible";
export * from "@/components/ui/command";
export * from "@/components/ui/context-menu";
export * from "@/components/ui/dialog";
export * from "@/components/ui/dropdown-menu";
export * from "@/components/ui/form";
export * from "@/components/ui/input";
export * from "@/components/ui/input-group";
export * from "@/components/ui/label";
export * from "@/components/ui/pagination";
export * from "@/components/ui/popover";
export * from "@/components/ui/progress";
export * from "@/components/ui/radio-group";
export * from "@/components/ui/scroll-area";
export * from "@/components/ui/select";
export * from "@/components/ui/separator";
export * from "@/components/ui/sheet";
export * from "@/components/ui/sidebar";
export * from "@/components/ui/skeleton";
export * from "@/components/ui/switch";
export * from "@/components/ui/table";
export * from "@/components/ui/tabs";
export * from "@/components/ui/textarea";
export * from "@/components/ui/tooltip";
