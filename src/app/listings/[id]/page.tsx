'use client';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Grid } from '@/components/ListingCard';
import { Failed, Spinner } from '@/components/ui';
import { act, authClient, day, taka, useApi } from '@/lib/api';

export default function Details() {
  const { id } = useParams<{ id: string }>();
  const { res, loading, error, reload } = useApi(`/listings/${id}`, false);
  const { data: session } = authClient.useSession();
  const router = useRouter();
  const [image, setImage] = useState(0);
  if (error) return <div className="wrap"><Failed message={error} retry={reload} /></div>;
  if (loading) return <Spinner />;
  const item = res.data;
  const mine = session?.user.id === item.sellerId;

  return (
    <div className="wrap py-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <img src={item.images[image]} alt={item.title} className="aspect-[4/3] w-full rounded-box object-cover" />
          <div className="mt-3 flex gap-2 overflow-x-auto">{item.images.length > 1 && item.images.map((src: string, i: number) => <button key={src} onClick={() => setImage(i)} aria-label={`Photo ${i + 1}`}><img src={src} alt="" className={`h-16 w-20 rounded-field object-cover ${i === image ? 'ring-2 ring-primary' : ''}`} /></button>)}</div>
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{item.title}</h1>
          <span className="tag text-2xl">{taka(item.price)}</span>
          <dl className="grid grid-cols-2 gap-2 text-sm">
            {[['Category', item.category?.name], ['Condition', item.condition], ['Location', item.location], ['Posted', day(item.createdAt)], ['Views', item.views]].map(([k, v]) => <div key={k}><dt className="opacity-70">{k}</dt><dd className="font-semibold capitalize">{v}</dd></div>)}
          </dl>
          <p className="whitespace-pre-wrap">{item.description}</p>
          <div className="rounded-box bg-base-200 p-4">
            <p className="font-bold">{item.seller?.businessName || item.seller?.name}</p>
            <p className="text-sm">{item.sellerRating.count ? `★ ${item.sellerRating.average.toFixed(1)} from ${item.sellerRating.count} reviews` : 'No reviews yet'}</p>
          </div>
          {item.status === 'sold' ? <p className="badge badge-neutral badge-lg">Sold</p> : mine ? <p>This is your listing.</p> : (
            <div className="flex gap-2">
              <button className="btn btn-primary" onClick={() => router.push(session ? `/checkout/${id}` : `/login?next=/checkout/${id}`)}>Buy now</button>
              {session && <button className="btn btn-outline" onClick={() => act(`/users/me/wishlist/${id}`, 'PUT')}>Save to wishlist</button>}
            </div>
          )}
        </div>
      </div>
      {item.related.length > 0 && <><h2 className="mt-14 mb-5 text-2xl font-bold">More in {item.category?.name}</h2><Grid items={item.related} /></>}
    </div>
  );
}
