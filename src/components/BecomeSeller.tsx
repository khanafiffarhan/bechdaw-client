'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { act, uploadImage, useApi } from '@/lib/api';
import { Badge, Failed, Spinner, Title } from './ui';

export function BecomeSeller() {
  const { res, loading, error, reload } = useApi('/sellers/me');
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  const approved = res?.sellerStatus === 'approved';
  useEffect(() => { if (approved) router.replace('/dashboard/seller'); }, [approved, router]);
  if (error) return <Failed message={error} retry={reload} />;
  if (loading || approved) return <Spinner />;
  const application = res.data;
  // sellers who registered directly still need to upload a document
  const showForm = !application || application.status === 'rejected' || !application.nidOrDocument;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    try {
      const nidOrDocument = await uploadImage(f.get('document') as File);
      if (await act('/sellers', 'POST', { businessName: f.get('businessName'), businessDescription: f.get('businessDescription'), nidOrDocument })) reload();
    } catch (err) { toast.error((err as Error).message); }
    setBusy(false);
  };

  return (
    <div className="max-w-lg">
      <Title>Become a seller</Title>
      {application && <p className="mb-4">Application status: <Badge value={application.status} /></p>}
      {showForm ? (
        <form onSubmit={submit} className="space-y-3">
          <input name="businessName" required minLength={2} defaultValue={application?.businessName} placeholder="Business name" aria-label="Business name" className="input w-full" />
          <textarea name="businessDescription" required minLength={20} defaultValue={application?.businessDescription} placeholder="Describe what you sell (20 characters or more)" aria-label="Business description" className="textarea w-full" />
          <label className="block text-sm">NID or other document (photo, under 2 MB)<input name="document" type="file" required accept="image/png,image/jpeg,image/webp" className="file-input mt-1 w-full" /></label>
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Sending…' : 'Submit application'}</button>
        </form>
      ) : <p>An admin is reviewing your application. You will get a notification. <Link className="link" href="/listings">Keep browsing</Link></p>}
    </div>
  );
}
