import { API_BASE_URL } from '../config/constant';

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, { signal });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} — ${path}`);
  }

  return res.json() as Promise<T>;
}