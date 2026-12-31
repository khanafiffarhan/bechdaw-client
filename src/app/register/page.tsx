'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { authClient, clearToken, uploadImage } from '@/lib/api';

export default function Register() {
  const router = useRouter();
  const [type, setType] = useState<'buy' | 'sell'>('buy');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const password = String(f.get('password'));
    if (password.length < 6 || !/[a-z]/.test(password) || !/[A-Z]/.test(password)) return setError('Password needs at least 6 characters, one uppercase and one lowercase letter.');
    setBusy(true); setError('');
    try {
      const image = await uploadImage(f.get('photo') as File);
      const { error } = await authClient.signUp.email({
        name: String(f.get('name')), email: String(f.get('email')), password, image, accountType: type,
        ...(type === 'sell' && { businessName: String(f.get('businessName')), businessDescription: String(f.get('businessDescription')) }),
      });
      if (error) throw new Error(error.message);
      clearToken(); toast.success(type === 'sell' ? 'Account created. Your seller request is pending.' : 'Account created');
      router.push('/dashboard');
    } catch (err) { setError((err as Error).message); setBusy(false); }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Create your account</h1>
      <form onSubmit={submit} className="space-y-3">
        <div className="join w-full" role="group" aria-label="I want to">
          {(['buy', 'sell'] as const).map((t) => <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={`btn join-item flex-1 ${type === t ? 'btn-primary' : ''}`}>I want to {t === 'buy' ? 'Buy' : 'Sell'}</button>)}
        </div>
        <input name="name" required minLength={2} placeholder="Name" aria-label="Name" className="input w-full" />
        <input name="email" type="email" required placeholder="Email" aria-label="Email" className="input w-full" />
        <input name="password" type="password" required placeholder="Password" aria-label="Password" autoComplete="new-password" className="input w-full" />
        <label className="block text-sm">Profile photo (under 2 MB)<input name="photo" type="file" required accept="image/png,image/jpeg,image/webp" className="file-input mt-1 w-full" /></label>
        {type === 'sell' && <>
          <input name="businessName" required minLength={2} placeholder="Business name" aria-label="Business name" className="input w-full" />
          <textarea name="businessDescription" required minLength={20} placeholder="What will you sell? (20 characters or more)" aria-label="Business description" className="textarea w-full" />
        </>}
        {error && <p role="alert" className="text-sm text-error">{error}</p>}
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : 'Create account'}</button>
      </form>
      <p className="mt-4 text-sm">Already registered? <Link className="link" href="/login">Log in</Link></p>
    </div>
  );
}
