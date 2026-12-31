'use client';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { Guard } from '@/components/Guard';
import { Failed, Spinner } from '@/components/ui';
import { api, authClient, taka, useApi } from '@/lib/api';

function Checkout() {
  const { id } = useParams<{ id: string }>();
  const { res, loading, error } = useApi(`/listings/${id}`, false);
  const { data } = authClient.useSession();
  const [busy, setBusy] = useState(false);
  if (error) return <Failed message={error} />;
  if (loading) return <Spinner />;

  const pay = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    try {
      const out = await api('/payments/checkout', { method: 'POST', body: { listingId: id, ...Object.fromEntries(new FormData(e.currentTarget)) } });
      window.location.href = out.data.url;
    } catch (err) { toast.error((err as Error).message); setBusy(false); }
  };

  return (
    <div className="grid gap-8 py-10 md:grid-cols-2">
      <form onSubmit={pay} className="space-y-3">
        <h1 className="text-3xl font-bold">Shipping details</h1>
        <input name="name" required minLength={2} defaultValue={data?.user.name} placeholder="Full name" aria-label="Full name" className="input w-full" />
        <input name="phone" required pattern="\+?[0-9]{7,15}" title="7 to 15 digits" placeholder="Phone number" aria-label="Phone number" className="input w-full" />
        <input name="address" required minLength={5} placeholder="Street address" aria-label="Street address" className="input w-full" />
        <input name="city" required minLength={2} placeholder="City" aria-label="City" className="input w-full" />
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : `Pay ${taka(res.data.price)}`}</button>
      </form>
      <aside className="h-fit rounded-box bg-base-200 p-5"><img src={res.data.images[0]} alt="" className="mb-3 aspect-video w-full rounded-field object-cover" /><p className="font-bold">{res.data.title}</p><p className="tag mt-2">{taka(res.data.price)}</p></aside>
    </div>
  );
}

export default function Page() { return <div className="wrap max-w-4xl"><Guard><Checkout /></Guard></div>; }
