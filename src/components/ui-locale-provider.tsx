import { createContext, useContext, useMemo, type ReactNode } from "react";

export type UILocaleTag = "en" | "zh-CN";

export interface UILocale {
  loading: {
    text: string;
  };
  brand: {
    byLuixTech: string;
    productOf: string;
    visitPortal: string;
  };
  backButton: {
    label: string;
  };
  copyButton: {
    label: string;
    copied: string;
    failed: string;
  };
  dialog: {
    close: string;
  };
  errorText: {
    message: string;
    retryLabel: string;
  };
  serverUnreachable: {
    message: string;
    retryLabel: string;
  };
  signInButton: {
    label: string;
    pendingLabel: string;
  };
  localSignIn: {
    title: string;
    description: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    showPasswordLabel: string;
    hidePasswordLabel: string;
    submitLabel: string;
    failedMessage: string;
  };
  accountSettings: {
    title: string;
    description: string;
    hubTitle: string;
    displayPreferencesTitle: string;
    /** Shown below the title in the menu on a phone. */
    displayPreferencesHint: string;
    appearanceTitle: string;
    appearanceDescription: string;
    /** Shown below the title in the menu on a phone. */
    appearanceHint: string;
    accountCenterTitle: string;
    /** Shown below the title in the menu on a phone. */
    accountCenterHint: string;
  };
  themeAppearancePicker: {
    title: string;
    description: string;
    dark: string;
    light: string;
    system: string;
  };
  accountMenu: {
    manageAccountLabel: string;
    switchAccountLabel: string;
    switchAccountDescription: string;
    signOutDescription: string;
    menuAriaLabel: string;
    profileAlt: string;
    signOutLabel: string;
    signOutTitle: string;
    signOutMessage: string;
    /** Replaces signOutMessage where the sign-in is shared with other apps. */
    signOutEverywhereMessage: string;
    cancelText: string;
  };
  confirmDialog: {
    title: string;
    confirmText: string;
    cancelText: string;
  };
  confirmPopover: {
    confirmText: string;
    cancelText: string;
  };
  authErrorBanner: {
    accountDisabled: string;
    authenticationFailed: string;
  };
  formErrors: {
    title: string;
    required: (field: string) => string;
  };
  formDialog: {
    cancelText: string;
    saveText: string;
    savingText: string;
    viewTitle: (entity: string) => string;
    editTitle: (entity: string) => string;
    addTitle: (entity: string) => string;
    savingToast: (entity: string) => string;
    savedToast: (entity: string) => string;
  };
  simpleTable: {
    searchPlaceholder: string;
    emptyText: string;
    refreshLabel: string;
    clearSearchLabel: string;
    previousPageLabel: string;
    nextPageLabel: string;
    formatRange: (start: number, end: number, total: number) => string;
  };
  combobox: {
    placeholder: string;
    emptyText: string;
  };
  multiSelect: {
    placeholder: string;
    searchPlaceholder: string;
    emptyText: string;
    clearText: string;
    closeText: string;
  };
  displayPreferences: {
    saveLabel: string;
    savingLabel: string;
    successMessage: string;
    timeZoneLabel: string;
    timeFormatLabel: string;
    autoTimezone: (timeZone: string) => string;
    format24H: string;
    format12H: string;
    formatISO: string;
    adminRole: string;
    userRole: string;
    profileAlt: string;
    signedInWith: string;
    localAccount: string;
    verifiedByPassport: string;
  };
  dataTable: {
    noResults: string;
    noRecords: string;
    showingRange: (start: number, end: number, total: number) => string;
    rowsPerPage: string;
    pageOf: (page: number, totalPages: number) => string;
    firstPage: string;
    previousPage: string;
    nextPage: string;
    lastPage: string;
    asc: string;
    desc: string;
    hide: string;
    view: string;
    toggleColumns: string;
    sort: string;
    sortBy: string;
    addSort: string;
    resetSorting: string;
    selectedCount: (count: number) => string;
    clearFilters: string;
    clearFilterAria: (title: string) => string;
    deleteConfirm: string;
    checkingUsage: string;
    deleting: (entity: string) => string;
    deleted: (entity: string) => string;
    deleteLabel: string;
  };
  crudTable: {
    searchPlaceholder: string;
    searchEntity: (entity: string) => string;
    resetLabel: string;
    clearSearchLabel: string;
    refreshLabel: string;
    moreLabel: string;
    updateStatus: (count: number) => string;
    enable: string;
    disable: string;
    deleteCount: (count: number) => string;
    batchDeleteTitle: string;
    batchDeleteMessage: (count: number, entity: string) => string;
    deleteConfirmText: string;
    deleted: (entity: string) => string;
    batchDeleted: (count: number, entity: string) => string;
  };
}

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends (...args: never[]) => unknown
    ? T[K]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

export type UILocaleOverrides = DeepPartial<UILocale>;

export const enLocale: UILocale = {
  loading: {
    text: "Loading...",
  },
  brand: {
    byLuixTech: "by LuixTech",
    productOf: "A LuixTech Product",
    visitPortal: "Visit LuixTech",
  },
  backButton: {
    label: "Back",
  },
  copyButton: {
    label: "Copy",
    copied: "Copied to clipboard",
    failed: "Copy failed. Please copy manually.",
  },
  dialog: {
    close: "Close",
  },
  errorText: {
    message: "Something went wrong.",
    retryLabel: "Try again",
  },
  serverUnreachable: {
    message: "The server cannot be reached.",
    retryLabel: "Try again",
  },
  signInButton: {
    label: "Sign In",
    pendingLabel: "Signing In...",
  },
  localSignIn: {
    title: "Sign In",
    description: "Sign in with the local account of this application.",
    usernameLabel: "Username",
    usernamePlaceholder: "Enter username",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter password",
    showPasswordLabel: "Show password",
    hidePasswordLabel: "Hide password",
    submitLabel: "Sign In",
    failedMessage: "Signing in failed. Please try again.",
  },
  accountSettings: {
    title: "Account Settings",
    description: "Update your account, preferences, and appearance.",
    hubTitle: "Settings & Preferences",
    displayPreferencesTitle: "Display Preferences",
    displayPreferencesHint: "Time zone & time format",
    appearanceTitle: "Appearance",
    appearanceDescription: "Customize the appearance of the application.",
    appearanceHint: "Dark / light / system mode",
    accountCenterTitle: "Account & Security",
    accountCenterHint: "Password, MFA, Passkeys & sessions",
  },
  themeAppearancePicker: {
    title: "Theme",
    description: "Select a theme.",
    dark: "Dark",
    light: "Light",
    system: "System",
  },
  accountMenu: {
    manageAccountLabel: "Account & Security",
    switchAccountLabel: "Switch Account",
    switchAccountDescription: "Sign in with a different account",
    signOutDescription: "Log out from this device securely",
    menuAriaLabel: "Account menu",
    profileAlt: "Profile",
    signOutLabel: "Sign Out",
    signOutTitle: "Sign Out?",
    signOutMessage: "Are you sure you want to log out from this account?",
    signOutEverywhereMessage:
      "This will sign you out of all apps that use Luix Passport in this browser.",
    cancelText: "Cancel",
  },
  confirmDialog: {
    title: "Confirm Action",
    confirmText: "Confirm",
    cancelText: "Cancel",
  },
  confirmPopover: {
    confirmText: "Yes",
    cancelText: "No",
  },
  authErrorBanner: {
    accountDisabled:
      "Your account is pending administrator approval or has been disabled.",
    authenticationFailed:
      "Sign-in failed. Please try again or contact an administrator.",
  },
  formErrors: {
    title: "Please fix the following errors",
    required: (field) => `${field} is required`,
  },
  formDialog: {
    cancelText: "Cancel",
    saveText: "Save",
    savingText: "Saving",
    viewTitle: (entity) => `View ${entity}`,
    editTitle: (entity) => `Edit ${entity}`,
    addTitle: (entity) => `Add ${entity}`,
    savingToast: (entity) => `Saving ${entity}...`,
    savedToast: (entity) => `Successfully saved ${entity}`,
  },
  simpleTable: {
    searchPlaceholder: "Search...",
    emptyText: "No records found.",
    refreshLabel: "Refresh",
    clearSearchLabel: "Clear search",
    previousPageLabel: "Previous page",
    nextPageLabel: "Next page",
    formatRange: (start, end, total) => `${start}–${end} of ${total}`,
  },
  combobox: {
    placeholder: "Select...",
    emptyText: "No option found.",
  },
  multiSelect: {
    placeholder: "Select...",
    searchPlaceholder: "Search...",
    emptyText: "No results found.",
    clearText: "Clear",
    closeText: "Close",
  },
  displayPreferences: {
    saveLabel: "Save",
    savingLabel: "Saving...",
    successMessage: "Preferences saved",
    timeZoneLabel: "Time Zone",
    timeFormatLabel: "Time Format",
    autoTimezone: (timeZone) => `Auto (Browser · ${timeZone})`,
    format24H: "24-hour (14:05:30)",
    format12H: "12-hour (02:05:30 PM)",
    formatISO: "ISO 8601 (UTC)",
    adminRole: "ADMIN",
    userRole: "USER",
    profileAlt: "Profile",
    signedInWith: "Signed in with",
    localAccount: "Local account",
    verifiedByPassport: "Verified by Luix Passport",
  },
  dataTable: {
    noResults: "No results.",
    noRecords: "No records found",
    showingRange: (start, end, total) =>
      `Showing ${start} to ${end} of ${total} row(s)`,
    rowsPerPage: "Rows per page",
    pageOf: (page, totalPages) => `Page ${page} of ${totalPages}`,
    firstPage: "Go to first page",
    previousPage: "Go to previous page",
    nextPage: "Go to next page",
    lastPage: "Go to last page",
    asc: "Asc",
    desc: "Desc",
    hide: "Hide",
    view: "View",
    toggleColumns: "Toggle columns",
    sort: "Sort",
    sortBy: "Sort by",
    addSort: "Add sort",
    resetSorting: "Reset sorting",
    selectedCount: (count) => `${count} selected`,
    clearFilters: "Clear filters",
    clearFilterAria: (title) => `Clear ${title} filter`,
    deleteConfirm: "Are you sure to delete it?",
    checkingUsage: "Checking usage...",
    deleting: (entity) => `Deleting ${entity}...`,
    deleted: (entity) => `Deleted ${entity}`,
    deleteLabel: "Delete",
  },
  crudTable: {
    searchPlaceholder: "Search...",
    searchEntity: (entity) => `Search ${entity.toLowerCase()}s...`,
    resetLabel: "Reset",
    clearSearchLabel: "Clear search",
    refreshLabel: "Refresh",
    moreLabel: "More",
    updateStatus: (count) => `Update Status (${count})`,
    enable: "Enable",
    disable: "Disable",
    deleteCount: (count) => `Delete (${count})`,
    batchDeleteTitle: "Delete Selected Items",
    batchDeleteMessage: (count, entity) =>
      `Are you sure you want to delete ${count} selected ${entity.toLowerCase()}(s)? This action cannot be undone.`,
    deleteConfirmText: "Delete",
    deleted: (entity) => `${entity} deleted`,
    batchDeleted: (count, entity) =>
      `Deleted ${count} ${entity.toLowerCase()}(s)`,
  },
};

export const zhCNLocale: UILocale = {
  loading: {
    text: "加载中...",
  },
  brand: {
    byLuixTech: "LuixTech 出品",
    productOf: "LuixTech 旗下产品",
    visitPortal: "访问 LuixTech 官网",
  },
  backButton: {
    label: "返回",
  },
  copyButton: {
    label: "复制",
    copied: "已复制到剪贴板",
    failed: "复制失败，请手动复制",
  },
  dialog: {
    close: "关闭",
  },
  errorText: {
    message: "出错了。",
    retryLabel: "重试",
  },
  serverUnreachable: {
    message: "无法连接服务器。",
    retryLabel: "重试",
  },
  signInButton: {
    label: "登录",
    pendingLabel: "正在跳转...",
  },
  localSignIn: {
    title: "登录",
    description: "使用本应用的本地账号登录。",
    usernameLabel: "用户名",
    usernamePlaceholder: "请输入用户名",
    passwordLabel: "密码",
    passwordPlaceholder: "请输入密码",
    showPasswordLabel: "显示密码",
    hidePasswordLabel: "隐藏密码",
    submitLabel: "登录",
    failedMessage: "登录失败，请重试。",
  },
  accountSettings: {
    title: "账号设置",
    description: "管理你的账号、显示偏好与外观。",
    hubTitle: "设置与偏好",
    displayPreferencesTitle: "显示偏好",
    displayPreferencesHint: "时区与时间格式",
    appearanceTitle: "外观",
    appearanceDescription: "自定义应用的外观。",
    appearanceHint: "深色 / 浅色 / 跟随系统",
    accountCenterTitle: "账户与安全",
    accountCenterHint: "密码、MFA、通行密钥与会话",
  },
  themeAppearancePicker: {
    title: "外观主题",
    description: "选择显示主题。",
    dark: "深色",
    light: "浅色",
    system: "跟随系统",
  },
  accountMenu: {
    manageAccountLabel: "账户与安全",
    switchAccountLabel: "切换账号",
    switchAccountDescription: "使用其他账号登录",
    signOutDescription: "安全退出当前设备",
    menuAriaLabel: "账号菜单",
    profileAlt: "头像",
    signOutLabel: "退出登录",
    signOutTitle: "确认退出登录？",
    signOutMessage: "确定要退出当前账号吗？",
    signOutEverywhereMessage:
      "将退出此浏览器中所有使用 Luix Passport 登录的应用。",
    cancelText: "取消",
  },
  confirmDialog: {
    title: "确认操作",
    confirmText: "确认",
    cancelText: "取消",
  },
  confirmPopover: {
    confirmText: "确定",
    cancelText: "取消",
  },
  authErrorBanner: {
    accountDisabled: "您的账号正在等待管理员审批或已被停用。",
    authenticationFailed: "登录失败，请重试或联系管理员。",
  },
  formErrors: {
    title: "请修正以下错误",
    required: (field) => `${field}为必填项`,
  },
  formDialog: {
    cancelText: "取消",
    saveText: "保存",
    savingText: "保存中",
    viewTitle: (entity) => `查看${entity}`,
    editTitle: (entity) => `编辑${entity}`,
    addTitle: (entity) => `新增${entity}`,
    savingToast: (entity) => `正在保存${entity}...`,
    savedToast: (entity) => `已保存${entity}`,
  },
  simpleTable: {
    searchPlaceholder: "搜索...",
    emptyText: "暂无数据",
    refreshLabel: "刷新",
    clearSearchLabel: "清空搜索",
    previousPageLabel: "上一页",
    nextPageLabel: "下一页",
    formatRange: (start, end, total) => `第 ${start}–${end} 条，共 ${total} 条`,
  },
  combobox: {
    placeholder: "请选择...",
    emptyText: "未找到匹配选项。",
  },
  multiSelect: {
    placeholder: "请选择...",
    searchPlaceholder: "搜索...",
    emptyText: "暂无匹配结果。",
    clearText: "清空",
    closeText: "关闭",
  },
  displayPreferences: {
    saveLabel: "保存",
    savingLabel: "保存中...",
    successMessage: "偏好设置已保存",
    timeZoneLabel: "时区",
    timeFormatLabel: "时间格式",
    autoTimezone: (timeZone) => `自动（浏览器 · ${timeZone}）`,
    format24H: "24 小时制（14:05:30）",
    format12H: "12 小时制（02:05:30 PM）",
    formatISO: "ISO 8601（UTC）",
    adminRole: "管理员",
    userRole: "用户",
    profileAlt: "头像",
    signedInWith: "登录方式",
    localAccount: "本地账号",
    verifiedByPassport: "已通过 Luix Passport 验证",
  },
  dataTable: {
    noResults: "暂无结果。",
    noRecords: "暂无数据",
    showingRange: (start, end, total) =>
      `第 ${start}–${end} 条，共 ${total} 条`,
    rowsPerPage: "每页条数",
    pageOf: (page, totalPages) => `第 ${page} / ${totalPages} 页`,
    firstPage: "首页",
    previousPage: "上一页",
    nextPage: "下一页",
    lastPage: "末页",
    asc: "升序",
    desc: "降序",
    hide: "隐藏列",
    view: "视图",
    toggleColumns: "显示列",
    sort: "排序",
    sortBy: "排序规则",
    addSort: "添加排序",
    resetSorting: "重置排序",
    selectedCount: (count) => `已选 ${count} 项`,
    clearFilters: "清空筛选",
    clearFilterAria: (title) => `清除${title}筛选`,
    deleteConfirm: "确定要删除吗？",
    checkingUsage: "正在检查引用...",
    deleting: (entity) => `正在删除${entity}...`,
    deleted: (entity) => `已删除${entity}`,
    deleteLabel: "删除",
  },
  crudTable: {
    searchPlaceholder: "搜索...",
    searchEntity: (entity) => `搜索${entity}...`,
    resetLabel: "重置",
    clearSearchLabel: "清空搜索",
    refreshLabel: "刷新",
    moreLabel: "更多",
    updateStatus: (count) => `更新状态（${count}）`,
    enable: "启用",
    disable: "禁用",
    deleteCount: (count) => `删除（${count}）`,
    batchDeleteTitle: "删除所选项",
    batchDeleteMessage: (count, entity) =>
      `确定要删除所选的 ${count} 项${entity}吗？此操作无法撤销。`,
    deleteConfirmText: "删除",
    deleted: (entity) => `已删除${entity}`,
    batchDeleted: (count, entity) => `已删除 ${count} 项${entity}`,
  },
};

/**
 * Resolves a BCP 47 tag to a built-in UI locale bundle (defaults to English).
 */
export function resolveUILocale(tag?: string | null): UILocale {
  if (!tag) return enLocale;
  const normalized = tag.trim().toLowerCase().replace(/_/g, "-");
  if (normalized === "zh" || normalized.startsWith("zh-")) {
    return zhCNLocale;
  }
  return enLocale;
}

function mergeLocale(base: UILocale, overrides?: UILocaleOverrides): UILocale {
  if (!overrides) return base;
  const result: Record<string, Record<string, unknown>> = {};
  for (const key of Object.keys(base) as Array<keyof UILocale>) {
    const baseSection = base[key] as unknown as Record<string, unknown>;
    const overrideSection = overrides[key] as unknown as
      | Record<string, unknown>
      | undefined;
    result[key] = overrideSection
      ? { ...baseSection, ...overrideSection }
      : baseSection;
  }
  return result as unknown as UILocale;
}

const UILocaleContext = createContext<UILocale>(enLocale);
const UILocaleTagContext = createContext<string | undefined>(undefined);

function readDocumentLang(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const lang = document.documentElement.lang.trim();
  return lang || undefined;
}

export interface UILocaleProviderProps {
  /** Built-in locale tag ("en" | "zh-CN"), full UILocale, or partial overrides merged onto English defaults. */
  locale?: UILocaleTag | UILocaleOverrides;
  children: ReactNode;
}

export function UILocaleProvider({
  locale = "en",
  children,
}: UILocaleProviderProps) {
  const value = useMemo<UILocale>(() => {
    if (typeof locale === "string") {
      return resolveUILocale(locale);
    }
    return mergeLocale(enLocale, locale);
  }, [locale]);
  const tag = typeof locale === "string" ? locale : undefined;

  return (
    <UILocaleContext.Provider value={value}>
      <UILocaleTagContext.Provider value={tag}>
        {children}
      </UILocaleTagContext.Provider>
    </UILocaleContext.Provider>
  );
}

export function useUILocale(): UILocale {
  return useContext(UILocaleContext);
}

export function useUILocaleTag(): string | undefined {
  return useContext(UILocaleTagContext) ?? readDocumentLang();
}
