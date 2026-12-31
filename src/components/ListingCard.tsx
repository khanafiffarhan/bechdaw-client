import Link from 'next/link';
import { taka } from '@/lib/api';

export const ListingCard = ({ item }: { item: any }) => (
  <article className="card h-full overflow-hidden border border-base-300 bg-base-100 transition hover:-translate-y-1 hover:shadow-lg">
    <img src={item.images?.[0]} alt={item.title} className="aspect-[4/3] w-full object-cover" />
    <div className="card-body gap-2 p-4">
      <div className="flex justify-between gap-2 text-xs"><span>{item.category?.name}</span><span className="badge badge-sm badge-primary badge-outline capitalize">{item.condition}</span></div>
      <h3 className="line-clamp-1 text-lg font-bold">{item.title}</h3>
      <p className="line-clamp-2 min-h-10 text-sm opacity-80">{item.description}</p>
      <p className="text-sm">{item.location}</p>
      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
        <span className="tag">{taka(item.price)}</span>
        <Link href={`/listings/${item._id}`} className="btn btn-primary btn-sm">View details</Link>
      </div>
    </div>
  </article>
);

export const Grid = ({ items }: { items: any[] }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{items.map((i) => <ListingCard key={i._id} item={i} />)}</div>
);

export const Skeletons = ({ count = 4 }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: count }, (_, i) => <div key={i} className="skeleton h-96" />)}</div>
);
