'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { toast } from 'sonner';
import { authClient, clearToken } from '@/lib/api';

function Login() {
  const router = useRouter();
  const next = useSearchParams().get('next');
  // only allow redirects inside this site
  const target = next && /^\/(?![/\\])/.test(next) ? next : '/dashboard';
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true); setError('');
    const f = new FormData(e.currentTarget);
    const { error } = await authClient.signIn.email({ email: String(f.get('email')), password: String(f.get('password')) });
    if (error) { setError(error.message || 'Wrong email or password'); setBusy(false); return; }
    clearToken(); toast.success('Logged in'); router.push(target);
  };

  return (
    <div className="mx-auto max-w-sm px-4 py-14">
      <h1 className="mb-6 text-3xl font-bold">Log in</h1>
      <form onSubmit={submit} className="space-y-3">
        <input name="email" type="email" required placeholder="Email" aria-label="Email" autoComplete="email" className="input w-full" />
        <input name="password" type="password" required placeholder="Password" aria-label="Password" autoComplete="current-password" className="input w-full" />
        {error && <p role="alert" className="text-sm text-error">{error}</p>}
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : 'Log in'}</button>
      </form>
      {process.env.NEXT_PUBLIC_GOOGLE_AUTH === 'true' && <button className="btn btn-outline mt-3 w-full" onClick={() => authClient.signIn.social({ provider: 'google', callbackURL: target })}>Continue with Google</button>}
      <p className="mt-4 text-sm">New here? <Link className="link" href="/register">Create an account</Link></p>
    </div>
  );
}
export default function Page() { return <Suspense><Login /></Suspense>; }
