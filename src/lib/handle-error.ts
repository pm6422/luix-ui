import { z } from "zod";

/** The parts of an Axios error that are used here. */
interface HttpError extends Error {
  isAxiosError?: boolean;
  code?: string;
  response?: { data?: { message?: unknown } };
}

/**
 * The text to show for an error: the `message` of the server's answer if there is one.
 *
 * @param fallback shown when the server gives no reason, instead of the technical text of the error
 */
export function getErrorMessage(err: unknown, fallback?: string): string {
  if (err instanceof z.ZodError) {
    return err.issues.map((issue) => issue.message).join("\n");
  }
  if (err instanceof Error) {
    const { isAxiosError, code, response } = err as HttpError;
    const message = response?.data?.message;
    if (typeof message === "string" && message) return message;
    if (!isAxiosError) return err.message || fallback || UNKNOWN_ERROR;
    if (!response && code !== "ERR_CANCELED") {
      return "The server cannot be reached.";
    }
    return fallback ?? err.message;
  }
  return fallback ?? UNKNOWN_ERROR;
}

const UNKNOWN_ERROR = "Something went wrong, please try again later.";
