export interface Me {
  email: string;
  role: 'owner' | 'staff';
  mustChange: boolean;
  totpEnabled: boolean;
}

let csrf = '';

/** Calls the API and throws an Error with a message that can be shown. */
export async function call<T = { ok: true }>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch(`/api/admin${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf },
    body: method === 'GET' || method === 'DELETE' ? undefined : JSON.stringify(body ?? {}),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && path !== '/login' && path !== '/me') window.location.reload();
    throw new Error(data.error ?? 'Something went wrong. Please try again.');
  }
  if (typeof data.csrf === 'string') csrf = data.csrf;
  return data as T;
}
