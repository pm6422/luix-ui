import { createContext, useContext, type ReactNode } from "react";
import {
  GearSixIcon,
  PaletteIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";
import { AccountHubGroup, AccountHubRow } from "@/components/custom/account-hub";
import {
  SideNavLayout,
  SideNavSection,
  type SideNavItem,
} from "@/components/custom/side-nav-layout";
import {
  ThemeAppearancePicker,
  type ThemeAppearancePickerProps,
} from "@/components/custom/theme-appearance-picker";
import { useTheme } from "@/components/theme-provider";
import { useUILocale, useUILocaleTag } from "@/components/ui-locale-provider";
import { leavePage } from "@/lib/leave-page";
import { accountCenterUrl } from "@/lib/sign-in-url";

interface AccountContextValue {
  onNavigate: (href: string) => void;
  oidcOrigin?: string | null;
}

const AccountContext = createContext<AccountContextValue | null>(null);

function useAccountContext() {
  const ctx = useContext(AccountContext);
  if (!ctx) {
    throw new Error("Must be used inside AccountSettingsLayout");
  }
  return ctx;
}

export interface AccountSettingsLayoutProps {
  /** The current address, for example from `useLocation()`. */
  pathname: string;
  onNavigate: (href: string) => void;
  /** Takes the place of `/account` on small screens. */
  mobileHub: ReactNode;
  /** Identity provider origin (e.g. `https://passport.example.com`) to show the Account Center link. */
  oidcOrigin?: string | null;
  /** Pages of this app, after "Display Preferences" and "Appearance". */
  items?: SideNavItem[];
  className?: string;
  children: ReactNode;
}

/**
 * The frame of the account pages. The addresses are the same in all apps: `/account` and
 * `/account/settings` for the display preferences, `/account/appearance` for the theme.
 */
export function AccountSettingsLayout({
  pathname,
  onNavigate,
  mobileHub,
  oidcOrigin,
  items = [],
  className,
  children,
}: AccountSettingsLayoutProps) {
  const locale = useUILocale().accountSettings;
  const { theme } = useTheme();
  const lang = useUILocaleTag();
  const isHub = /^\/account\/?$/.test(pathname);
  const isPrefs =
    pathname === "/account" ||
    pathname === "/account/" ||
    pathname === "/account/settings";
  const isAppearance = pathname === "/account/appearance";
  const accountUrl = accountCenterUrl(oidcOrigin, { theme, lang });

  return (
    <AccountContext.Provider value={{ onNavigate, oidcOrigin }}>
      <SideNavLayout
        title={locale.title}
        description={locale.description}
        items={[
          {
            title: locale.displayPreferencesTitle,
            href: "/account",
            aliases: ["/account/", "/account/settings"],
            icon: <GearSixIcon size={18} weight={isPrefs ? "fill" : "regular"} />,
          },
          {
            title: locale.appearanceTitle,
            href: "/account/appearance",
            icon: (
              <PaletteIcon
                size={18}
                weight={isAppearance ? "fill" : "regular"}
              />
            ),
          },
          ...items,
          ...(accountUrl
            ? [
                {
                  title: locale.accountCenterTitle,
                  href: accountUrl,
                  icon: <ShieldCheckIcon size={18} weight="regular" />,
                  external: true,
                },
              ]
            : []),
        ]}
        pathname={pathname}
        onNavigate={onNavigate}
        mobileHub={isHub && mobileHub}
        mobileNav={false}
        className={className}
      >
        {children}
      </SideNavLayout>
    </AccountContext.Provider>
  );
}

export interface AccountAppearanceProps {
  /** The look of the theme picker, see `ThemeAppearancePicker`. */
  themePicker?: ThemeAppearancePickerProps["variant"];
}

/** The page `/account/appearance`, inside an `AccountSettingsLayout`. */
export function AccountAppearance({ themePicker }: AccountAppearanceProps) {
  const locale = useUILocale().accountSettings;
  const { onNavigate: navigate } = useAccountContext();

  return (
    <SideNavSection
      title={locale.appearanceTitle}
      description={locale.appearanceDescription}
      onBack={() => navigate("/account")}
    >
      <ThemeAppearancePicker variant={themePicker} />
    </SideNavSection>
  );
}

export interface AccountHubPreferencesProps {
  /** Overrides the `oidcOrigin` passed to `AccountSettingsLayout`. */
  oidcOrigin?: string | null;
  /** Rows of this app, after "Display Preferences" and "Appearance". */
  children?: ReactNode;
}

/** The links to the account pages on a phone, inside the `mobileHub` of an `AccountSettingsLayout`. */
export function AccountHubPreferences({
  oidcOrigin,
  children,
}: AccountHubPreferencesProps) {
  const locale = useUILocale().accountSettings;
  const { theme } = useTheme();
  const lang = useUILocaleTag();
  const ctx = useAccountContext();
  const navigate = ctx.onNavigate;
  const resolvedOrigin = oidcOrigin ?? ctx.oidcOrigin;
  const hasAccountCenter = Boolean(resolvedOrigin?.trim());

  return (
    <AccountHubGroup title={locale.hubTitle}>
      <AccountHubRow
        title={locale.displayPreferencesTitle}
        description={locale.displayPreferencesHint}
        icon={<GearSixIcon size={18} weight="regular" />}
        onClick={() => navigate("/account/settings")}
      />
      <AccountHubRow
        title={locale.appearanceTitle}
        description={locale.appearanceHint}
        icon={<PaletteIcon size={18} weight="regular" />}
        onClick={() => navigate("/account/appearance")}
      />
      {children}
      {hasAccountCenter && (
        <AccountHubRow
          title={locale.accountCenterTitle}
          description={locale.accountCenterHint}
          icon={<ShieldCheckIcon size={18} weight="regular" />}
          onClick={() => {
            const url = accountCenterUrl(resolvedOrigin, { theme, lang });
            if (url) leavePage(url);
          }}
        />
      )}
    </AccountHubGroup>
  );
}
