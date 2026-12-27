import { useCallback, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSilentSignIn } from "@/hooks/use-silent-sign-in";

/** The part of an axios client that is needed here. */
interface SessionHttpClient {
  interceptors: {
    response: {
      use: (
        onFulfilled: undefined,
        onRejected: (error: unknown) => unknown,
      ) => number;
      eject: (id: number) => void;
    };
  };
}

interface SessionOptions<
  Config extends { oidcLoginUrl: string | null },
  User extends object,
> {
  getConfig: () => Promise<Config>;
  /** Null when nobody is signed in. Fails when the server cannot be reached. */
  getCurrentUser: () => Promise<User | null>;
  /** When one of its requests gets a 401, the user is asked for again. */
  http?: SessionHttpClient;
}

export interface Session<Config, User> {
  /** True until both are known, and while the browser leaves for the sign-in. */
  loading: boolean;
  /** Undefined while loading, and when the server cannot be reached. */
  config: Config | undefined;
  /** Null for a guest; undefined while loading, and when the server cannot be reached. */
  user: User | null | undefined;
  /** Why the server cannot be reached. */
  error: Error | null;
  /** Asks for the user again, as after signing in or changing the preferences. */
  refetch: () => void;
  /** Asks for everything again after a failure. */
  retry: () => void;
}

/**
 * Who is signed in, and how to sign in. Notices when the session ends, also in another tab or by
 * signing out of another LuixTech app, and signs in without a click when another app is signed in.
 */
export function useSession<
  Config extends { oidcLoginUrl: string | null },
  User extends object,
>({
  getConfig,
  getCurrentUser,
  http,
}: SessionOptions<Config, User>): Session<Config, User> {
  const config = useQuery({
    queryKey: ["auth", "config"],
    queryFn: getConfig,
    staleTime: Number.POSITIVE_INFINITY,
  });
  const account = useQuery({
    queryKey: ["account", "current"],
    queryFn: getCurrentUser,
    // The session may have ended in another tab.
    refetchOnWindowFocus: "always",
  });
  const { data: user, refetch: refetchUser } = account;
  const { refetch: refetchConfig } = config;

  const refetch = useCallback(() => void refetchUser(), [refetchUser]);
  const retry = useCallback(() => {
    void refetchConfig();
    void refetchUser();
  }, [refetchConfig, refetchUser]);

  useEffect(() => {
    if (!http) return;
    const id = http.interceptors.response.use(undefined, (error: unknown) => {
      const status = (error as { response?: { status?: number } } | null)
        ?.response?.status;
      if (status === 401) refetch();
      return Promise.reject(error);
    });
    return () => http.interceptors.response.eject(id);
  }, [http, refetch]);

  // Local mode has no address to sign in at, so nobody is asked there.
  const leaving = useSilentSignIn(
    user === undefined ? undefined : user !== null,
    config.data?.oidcLoginUrl ?? undefined,
  );

  return {
    loading: config.isPending || account.isPending || leaving,
    config: config.data,
    user,
    error: config.error ?? account.error,
    refetch,
    retry,
  };
}
