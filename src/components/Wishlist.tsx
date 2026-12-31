'use client';
import { act, useApi } from '@/lib/api';
import { ListingCard } from './ListingCard';
import { Empty, Failed, Spinner, Title } from './ui';

export function Wishlist() {
  const { res, loading, error, reload } = useApi('/users/me/wishlist');
  return (
    <>
      <Title>Wishlist</Title>
      {error ? <Failed message={error} retry={reload} /> : loading ? <Spinner /> : !res.data.length ? <Empty title="Save listings to see them here" /> : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{res.data.map((i: any) => <div key={i._id} className="space-y-2"><ListingCard item={i} /><button className="btn btn-sm w-full" onClick={async () => { if (await act(`/users/me/wishlist/${i._id}`, 'DELETE')) reload(); }}>Remove</button></div>)}</div>
      )}
    </>
  );
}
