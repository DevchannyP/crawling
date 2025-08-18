const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8080";

export type ApiError = { status: number; message: string; code?: string; details?: any };

export async function api<T>(
  path: string,
  init?: RequestInit & { parseAs?: "json" | "text" | "blob" }
): Promise<T> {
  const url = path.startsWith("http") ? path : `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      ...(init?.body ? { "content-type": "application/json" } : {}),
      ...(init?.headers || {})
    }
  });
  if (!res.ok) {
    let body: any; try { body = await res.json(); } catch {}
    const err: ApiError = { status: res.status, message: body?.message ?? res.statusText, code: body?.code, details: body?.details };
    throw err;
  }
  if (init?.parseAs === "text") return (await res.text()) as unknown as T;
  if (init?.parseAs === "blob") return (await res.blob()) as unknown as T;
  const json = await res.json();
  return (json && typeof json === "object" && "data" in json) ? (json.data as T) : (json as T);
}