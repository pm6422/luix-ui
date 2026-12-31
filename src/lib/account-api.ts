import type {
  DisplayPreferencesPayload,
  DisplayTimeFormat,
  TimeZoneOption,
} from "@/components/custom/display-preferences-form";

/** How to sign in, as the server answers it. */
export interface AuthConfig {
  mode: "oidc" | "local";
  /** Null in local mode. */
  oidcLoginUrl: string | null;
  /** Where the logo of the identity provider is. */
  oidcOrigin: string | null;
  /** The identity provider assigns the roles, so they cannot be edited here. */
  rolesManaged: boolean;
}

/** The signed-in user, as the server answers it. */
export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  picture: string | null;
  /** Null when times follow the browser. */
  timeZoneId: string | null;
  timeFormatId: DisplayTimeFormat;
  enabled: boolean;
  roleIds: string[];
  isAdmin: boolean;
}

/** The part of an axios client that is needed here. */
interface AccountHttpClient {
  get: <T>(
    url: string,
    config?: { validateStatus?: (status: number) => boolean },
  ) => Promise<{ status: number; data: T }>;
  post: (url: string, body?: unknown) => Promise<unknown>;
  patch: (url: string, body?: unknown) => Promise<unknown>;
}

export interface AccountApi<User, Config> {
  getConfig: () => Promise<Config>;
  /** Null when nobody is signed in, or somebody who may not use this application. */
  getCurrentUser: () => Promise<User | null>;
  /** Only in local mode. */
  login: (body: { username: string; password: string }) => Promise<void>;
  updatePreferences: (body: DisplayPreferencesPayload) => Promise<void>;
  getTimeZones: () => Promise<TimeZoneOption[]>;
}

/**
 * The requests for signing in and the own account, which are the same in all LuixTech apps.
 *
 * @param http an axios client with the base URL `/api`
 */
export function createAccountApi<
  User extends object = CurrentUser,
  Config extends object = AuthConfig,
>(http: AccountHttpClient): AccountApi<User, Config> {
  return {
    getConfig: async () => (await http.get<Config>("/auth/config")).data,
    getCurrentUser: async () => {
      const { status, data } = await http.get<User>("/users/me", {
        validateStatus: (code) => [200, 401, 403].includes(code),
      });
      return status === 200 ? data : null;
    },
    login: async (body) => {
      await http.post("/auth/login", body);
    },
    updatePreferences: async (body) => {
      await http.patch("/users/me", body);
    },
    getTimeZones: async () =>
      (await http.get<TimeZoneOption[]>("/time-zones")).data,
  };
}
