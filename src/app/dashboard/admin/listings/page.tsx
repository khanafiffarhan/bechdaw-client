'use client';
import Link from 'next/link';
import { useState } from 'react';
import { DataList } from '@/components/DataList';
import { Badge, Confirm, Modal } from '@/components/ui';
import { act, taka } from '@/lib/api';

export default function Page() {
  const [view, setView] = useState<any>(null);
  return <>
    <DataList title="Manage listings" path="/admin/listings" filters={[{ name: 'search', label: 'Title' }, { name: 'status', label: 'Status', options: ['pending', 'active', 'rejected', 'sold'] }, { name: 'sort', label: 'Sort', options: ['newest', 'price_asc', 'price_desc', 'popular'] }]}
      columns={(reload) => {
        const run = async (path: string, method: string, body?: unknown) => { if (await act(path, method, body)) reload(); };
        return [
          { label: 'Title', cell: (l) => <button className="link text-left" onClick={() => setView(l)}>{l.title}</button> },
          { label: 'Seller', cell: (l) => l.seller?.name }, { label: 'Price', cell: (l) => taka(l.price) }, { label: 'Status', cell: (l) => <Badge value={l.status} /> },
          { label: 'Actions', cell: (l) => <div className="flex gap-2">
            {l.status === 'pending' && <><Confirm label="Approve" message="Publish this listing?" onConfirm={() => run(`/admin/listings/${l._id}/status`, 'PATCH', { status: 'approved' })} /><Confirm label="Reject" message="Reject this listing?" onConfirm={() => run(`/admin/listings/${l._id}/status`, 'PATCH', { status: 'rejected' })} /></>}
            {l.status === 'active' && <button className="btn btn-sm" onClick={() => run(`/admin/listings/${l._id}/feature`, 'PATCH', { isFeatured: !l.isFeatured })}>{l.isFeatured ? 'Unfeature' : 'Feature'}</button>}
            <Confirm label="Remove" message={`Remove "${l.title}"?`} onConfirm={() => run(`/admin/listings/${l._id}`, 'DELETE')} />
          </div> },
        ];
      }} />
    {view && <Modal title={view.title} onClose={() => setView(null)}>
      <div className="flex gap-2 overflow-x-auto">{view.images.map((src: string) => <img key={src} src={src} alt="" className="h-40 rounded-field" />)}</div>
      <p className="my-3 whitespace-pre-wrap">{view.description}</p><p className="text-sm">{view.category?.name}, {view.condition}, {view.location}</p>
      {view.status === 'active' && <Link className="link" href={`/listings/${view._id}`}>Open public page</Link>}
    </Modal>}
  </>;
}
