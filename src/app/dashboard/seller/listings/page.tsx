'use client';
import Link from 'next/link';
import { DataList } from '@/components/DataList';
import { Badge, Confirm } from '@/components/ui';
import { act, day, taka } from '@/lib/api';

export default function Page() {
  return <DataList title="My listings" path="/listings/mine" empty="Create your first listing" action={<Link href="/dashboard/seller/listings/create" className="btn btn-primary btn-sm">Create listing</Link>}
    filters={[{ name: 'status', label: 'Status', options: ['pending', 'active', 'rejected', 'sold'] }]}
    columns={(reload) => [
      { label: 'Title', cell: (l) => l.title }, { label: 'Price', cell: (l) => taka(l.price) }, { label: 'Status', cell: (l) => <Badge value={l.status} /> },
      { label: 'Views', cell: (l) => l.views }, { label: 'Created', cell: (l) => day(l.createdAt) },
      { label: 'Actions', cell: (l) => <div className="flex gap-2">
        {l.status !== 'sold' && <Link className="btn btn-sm" href={`/dashboard/seller/listings/${l._id}/edit`}>Edit</Link>}
        <Confirm label="Delete" message={`Delete "${l.title}"? Past orders are kept.`} onConfirm={async () => { if (await act(`/listings/${l._id}`, 'DELETE')) reload(); }} />
      </div> },
    ]} />;
}
