import { API_URL } from './config';

/** error: the service's own word for it ("taken", "wait"...), or "offline" when it could not be reached. */
export class ApiError extends Error {
  constructor(
    readonly error: string,
    readonly status = 0,
  ) {
    super(error);
  }
}

const TIMEOUT_MS = 15_000;

export async function api<T = unknown>(method: 'GET' | 'POST' | 'PUT' | 'DELETE', path: string, body?: object, token?: string): Promise<T> {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), TIMEOUT_MS);
  let status = 0;
  let data: { error?: string } | undefined;
  try {
    const res = await fetch(API_URL + path, {
      method,
      signal: stop.signal,
      headers: { ...(body && { 'Content-Type': 'application/json' }), ...(token && { Authorization: `Bearer ${token}` }) },
      body: body && JSON.stringify(body),
    });
    status = res.status;
    data = await res.json();
  } catch {
    throw new ApiError('offline', status);
  } finally {
    clearTimeout(timer);
  }
  if (status < 200 || status > 299) throw new ApiError(data?.error ?? 'offline', status);
  return data as T;
}
