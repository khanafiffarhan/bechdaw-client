'use client';
import { createAuthClient } from 'better-auth/react';
import { inferAdditionalFields, jwtClient } from 'better-auth/client/plugins';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';

export const authClient = createAuthClient({
  plugins: [
    jwtClient(),
    inferAdditionalFields({
      user: {
        role: { type: 'string', input: false },
        sellerStatus: { type: 'string', required: false, input: false },
        accountType: { type: 'string', required: false },
        businessName: { type: 'string', required: false },
        businessDescription: { type: 'string', required: false },
      },
    }),
  ],
});

let cached: { value: string; expires: number } | null = null;
export const clearToken = () => { cached = null; };

async function token() {
  if (cached && cached.expires > Date.now()) return cached.value;
  const { data } = await authClient.token();
  if (!data?.token) return null;
  cached = { value: data.token, expires: Date.now() + 10 * 60_000 };
  return cached.value;
}

export async function api<T = any>(path: string, options: { method?: string; body?: unknown; auth?: boolean } = {}): Promise<T> {
  const { method = 'GET', body, auth = true } = options;
  const isForm = body instanceof FormData;
  const jwt = auth ? await token() : null;
  const response = await fetch(`/api${path}`, {
    method,
    headers: { ...(jwt && { Authorization: `Bearer ${jwt}` }), ...(body && !isForm ? { 'Content-Type': 'application/json' } : {}) },
    body: isForm ? body : body ? JSON.stringify(body) : undefined,
  }).catch(() => null);
  if (!response) throw new Error('Cannot reach the server. Check your connection.');
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) clearToken();
    throw new Error(json.message || 'Something went wrong. Please try again.');
  }
  return json as T;
}

/** Loads data for a page. Pass null to wait. */
export function useApi<T = any>(path: string | null, auth = true) {
  const [state, setState] = useState<{ res?: T; error?: string; loading: boolean }>({ loading: true });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!path) return;
    let live = true;
    setState((s) => ({ res: s.res, loading: true }));
    api<T>(path, { auth })
      .then((res) => live && setState({ res, loading: false }))
      .catch((e) => live && setState({ error: e.message, loading: false }));
    return () => { live = false; };
  }, [path, auth, tick]);
  return { ...state, reload: useCallback(() => setTick((t) => t + 1), []) };
}

/** Runs a change and shows a toast. Returns true on success. */
export async function act(path: string, method: string, body?: unknown, success?: string) {
  try {
    const res = await api(path, { method, body });
    toast.success(success || res.message || 'Saved');
    return true;
  } catch (e) {
    toast.error((e as Error).message);
    return false;
  }
}

export async function uploadImage(file: File) {
  const form = new FormData();
  form.append('image', file);
  return (await api('/uploads', { method: 'POST', body: form, auth: false })).data.url as string;
}

export const taka = (n: number = 0) => `৳${n.toLocaleString('en-IN')}`;
export const day = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
