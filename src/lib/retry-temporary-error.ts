/** The parts of a failed request that are used here. */
interface RequestError {
  isAxiosError?: boolean;
  code?: string;
  /** The status of the answer in an error class of the app, 0 without an answer. */
  status?: unknown;
  response?: { status?: number };
}

/** Answers of a proxy or server that may be different a moment later, such as during a deployment. */
const TEMPORARY = new Set([502, 503, 504]);

/**
 * The `retry` option of TanStack Query for all queries of an app: asks once more when there was no
 * answer or a temporary error. Any other answer does not get better by asking again.
 */
export function retryTemporaryError(failureCount: number, error: unknown): boolean {
  if (failureCount >= 1 || !(error instanceof Error)) return false;
  const { isAxiosError, code, status, response } = error as RequestError;
  if (code === "ERR_CANCELED") return false;
  const answer = isAxiosError ? (response?.status ?? 0) : status;
  return answer === 0 || (typeof answer === "number" && TEMPORARY.has(answer));
}
