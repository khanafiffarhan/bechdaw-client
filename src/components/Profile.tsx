'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { act, authClient, uploadImage, useApi } from '@/lib/api';
import { Failed, Spinner, Title } from './ui';

export function Profile() {
  const { res, error, reload } = useApi('/users/me');
  const session = authClient.useSession();
  const [busy, setBusy] = useState(false);
  if (error) return <Failed message={error} retry={reload} />;
  if (!res) return <Spinner />;
  const u = res.data;
  const seller = u.role === 'seller';

  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    try {
      const photo = f.get('photo') as File;
      f.delete('photo');
      const body = Object.fromEntries([...f].filter(([k, v]) => v || k === 'address'));
      if (photo.size) body.image = await uploadImage(photo);
      if (await act('/users/me', 'PATCH', body)) { reload(); session.refetch(); }
    } catch (err) { toast.error((err as Error).message); }
    setBusy(false);
  };

  return (
    <div className="max-w-lg">
      <Title>Profile settings</Title>
      <div className="mb-5 flex items-center gap-4">{u.image && <img src={u.image} alt="" className="h-16 w-16 rounded-full object-cover" />}<div><p className="font-bold">{u.name}</p><p className="text-sm">{u.email}</p></div></div>
      <form onSubmit={save} className="space-y-3">
        <label className="block text-sm">Name<input name="name" defaultValue={u.name} required minLength={2} className="input mt-1 w-full" /></label>
        <label className="block text-sm">Phone<input name="phone" defaultValue={u.phone} pattern="\+?[0-9]{7,15}" title="7 to 15 digits" className="input mt-1 w-full" /></label>
        <label className="block text-sm">Address<input name="address" defaultValue={u.address} className="input mt-1 w-full" /></label>
        {seller && <>
          <label className="block text-sm">Business name<input name="businessName" defaultValue={u.businessName} minLength={2} className="input mt-1 w-full" /></label>
          <label className="block text-sm">Business description<textarea name="businessDescription" defaultValue={u.businessDescription} className="textarea mt-1 w-full" /></label>
        </>}
        <label className="block text-sm">New profile photo<input name="photo" type="file" accept="image/png,image/jpeg,image/webp" className="file-input mt-1 w-full" /></label>
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
      </form>
    </div>
  );
}
