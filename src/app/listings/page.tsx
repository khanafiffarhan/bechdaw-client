'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Grid, Skeletons } from '@/components/ListingCard';
import { Empty, Failed, Pager } from '@/components/ui';
import { useApi } from '@/lib/api';

function Browse() {
  const params = useSearchParams();
  const router = useRouter();
  const { res, loading, error, reload } = useApi(`/listings?${params.toString()}`, false);
  const categories = useApi('/categories', false);
  const get = (k: string) => params.get(k) ?? '';

  const apply = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const entries = [...new FormData(e.currentTarget)].filter(([, v]) => v) as [string, string][];
    router.push(`/listings?${new URLSearchParams(entries)}`);
  };
  const goTo = (page: number) => { const q = new URLSearchParams(params.toString()); q.set('page', String(page)); router.push(`/listings?${q}`); };

  return (
    <div className="wrap py-10">
      <h1 className="mb-6 text-3xl font-bold">Browse listings</h1>
      <form key={params.toString() + categories.loading} onSubmit={apply} className="mb-8 grid gap-3 rounded-box bg-base-200 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input name="search" defaultValue={get('search')} placeholder="Title or description" aria-label="Search" className="input w-full" />
        <select name="category" defaultValue={get('category')} aria-label="Category" className="select w-full"><option value="">All categories</option>{categories.res?.data.map((c: any) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>
        <select name="condition" defaultValue={get('condition')} aria-label="Condition" className="select w-full"><option value="">Any condition</option>{['new', 'like-new', 'used', 'refurbished'].map((c) => <option key={c}>{c}</option>)}</select>
        <input name="location" defaultValue={get('location')} placeholder="Location" aria-label="Location" className="input w-full" />
        <input name="minPrice" type="number" min={0} defaultValue={get('minPrice')} placeholder="Minimum price" aria-label="Minimum price" className="input w-full" />
        <input name="maxPrice" type="number" min={0} defaultValue={get('maxPrice')} placeholder="Maximum price" aria-label="Maximum price" className="input w-full" />
        <select name="sort" defaultValue={get('sort') || 'newest'} aria-label="Sort by" className="select w-full"><option value="newest">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option><option value="popular">Most viewed</option></select>
        <div className="flex gap-2"><button className="btn btn-primary flex-1">Apply filters</button><button type="button" className="btn" onClick={() => router.push('/listings')}>Clear</button></div>
      </form>
      {loading ? <Skeletons count={8} /> : error ? <Failed message={error} retry={reload} /> : !res.data.length ? <Empty title="No listings match">Try a wider price range or fewer filters.</Empty> : <><Grid items={res.data} /><Pager meta={res.meta} onPage={goTo} /></>}
    </div>
  );
}

export default function Page() { return <Suspense fallback={<Skeletons count={8} />}><Browse /></Suspense>; }
