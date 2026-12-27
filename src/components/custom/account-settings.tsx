import { createContext, useContext, type ReactNode } from "react";
import {
  PaletteIcon as PaletteBoldDuotone,
  SettingsIcon as SettingsBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { AccountHubGroup, AccountHubRow } from "@/components/custom/account-hub";
import {
  SideNavLayout,
  SideNavSection,
  type SideNavItem,
} from "@/components/custom/side-nav-layout";
import { ThemeAppearancePicker } from "@/components/custom/theme-appearance-picker";
import { useUILocale } from "@/components/ui-locale-provider";

const NavigateContext = createContext<((href: string) => void) | null>(null);

function useAccountNavigate() {
  const navigate = useContext(NavigateContext);
  if (!navigate) {
    throw new Error("Must be used inside AccountSettingsLayout");
  }
  return navigate;
}

export interface AccountSettingsLayoutProps {
  /** The current address, for example from `useLocation()`. */
  pathname: string;
  onNavigate: (href: string) => void;
  /** Takes the place of `/account` on small screens. */
  mobileHub: ReactNode;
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
  items = [],
  className,
  children,
}: AccountSettingsLayoutProps) {
  const locale = useUILocale().accountSettings;
  const isHub = /^\/account\/?$/.test(pathname);

  return (
    <NavigateContext.Provider value={onNavigate}>
      <SideNavLayout
        title={locale.title}
        description={locale.description}
        items={[
          {
            title: locale.displayPreferencesTitle,
            href: "/account",
            aliases: ["/account/", "/account/settings"],
            icon: <SettingsBoldDuotone size={18} />,
          },
          {
            title: locale.appearanceTitle,
            href: "/account/appearance",
            icon: <PaletteBoldDuotone size={18} />,
          },
          ...items,
        ]}
        pathname={pathname}
        onNavigate={onNavigate}
        mobileHub={isHub && mobileHub}
        mobileNav={false}
        className={className}
      >
        {children}
      </SideNavLayout>
    </NavigateContext.Provider>
  );
}

/** The page `/account/appearance`, inside an `AccountSettingsLayout`. */
export function AccountAppearance() {
  const locale = useUILocale().accountSettings;
  const navigate = useAccountNavigate();

  return (
    <SideNavSection
      title={locale.appearanceTitle}
      description={locale.appearanceDescription}
      onBack={() => navigate("/account")}
    >
      <ThemeAppearancePicker />
    </SideNavSection>
  );
}

export interface AccountHubPreferencesProps {
  /** Rows of this app, after "Display Preferences" and "Appearance". */
  children?: ReactNode;
}

/** The links to the account pages on a phone, inside the `mobileHub` of an `AccountSettingsLayout`. */
export function AccountHubPreferences({ children }: AccountHubPreferencesProps) {
  const locale = useUILocale().accountSettings;
  const navigate = useAccountNavigate();

  return (
    <AccountHubGroup title={locale.hubTitle}>
      <AccountHubRow
        title={locale.displayPreferencesTitle}
        description={locale.displayPreferencesHint}
        icon={<SettingsBoldDuotone size={18} />}
        onClick={() => navigate("/account/settings")}
      />
      <AccountHubRow
        title={locale.appearanceTitle}
        description={locale.appearanceHint}
        icon={<PaletteBoldDuotone size={18} />}
        onClick={() => navigate("/account/appearance")}
      />
      {children}
    </AccountHubGroup>
  );
}
