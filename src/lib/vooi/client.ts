const BASE = process.env.NEXT_PUBLIC_VOOI_API_URL ?? "https://perps-api.vooi.io";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("vooi_session_token");
}

export async function vooiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const url = path.startsWith("http") ? path : `${BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { message?: string }).message ?? res.statusText);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export function setSessionToken(token: string) {
  if (typeof window !== "undefined") localStorage.setItem("vooi_session_token", token);
}

export function clearSessionToken() {
  if (typeof window !== "undefined") localStorage.removeItem("vooi_session_token");
}

export function hasSessionToken(): boolean {
  return !!getToken();
}
