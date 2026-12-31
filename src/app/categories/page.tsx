'use client';
import Link from 'next/link';
import { Empty, Failed, Spinner } from '@/components/ui';
import { useApi } from '@/lib/api';

export default function Categories() {
  const { res, loading, error, reload } = useApi('/categories', false);
  return (
    <div className="wrap py-10">
      <h1 className="mb-6 text-3xl font-bold">Categories</h1>
      {loading ? <Spinner /> : error ? <Failed message={error} retry={reload} /> : !res.data.length ? <Empty title="No categories yet" /> : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {res.data.map((c: any) => (
            <Link key={c._id} href={`/listings?category=${c._id}`} className="card h-full overflow-hidden border border-base-300 transition hover:-translate-y-1 hover:shadow-lg">
              <img src={c.image} alt="" className="aspect-video w-full object-cover" />
              <div className="p-4"><h2 className="text-xl font-bold">{c.name}</h2><p className="text-sm">{c.description}</p><p className="mt-2 text-sm font-semibold text-primary">{c.listingCount} listings</p></div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
