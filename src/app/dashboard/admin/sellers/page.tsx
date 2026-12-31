'use client';
import { useState } from 'react';
import { DataList } from '@/components/DataList';
import { orderColumns } from '@/components/Orders';
import { Badge, Confirm, Modal, Spinner, Table } from '@/components/ui';
import { act, day, taka, useApi } from '@/lib/api';

function SellerDetails({ id, onClose }: { id: string; onClose: () => void }) {
  const { res } = useApi(`/admin/sellers/${id}`);
  return <Modal title={res?.data.seller.name ?? 'Seller'} onClose={onClose}>{!res ? <Spinner /> : <>
    <h4 className="my-2 font-bold">Listings</h4>
    <Table rows={res.data.listings} empty="No listings" columns={[{ label: 'Title', cell: (l) => l.title }, { label: 'Price', cell: (l) => taka(l.price) }, { label: 'Status', cell: (l) => <Badge value={l.status} /> }]} />
    <h4 className="my-2 font-bold">Sales</h4><Table rows={res.data.sales} columns={orderColumns()} empty="No sales" />
  </>}</Modal>;
}

export default function Page() {
  const [open, setOpen] = useState('');
  const [version, setVersion] = useState(0);
  return <div className="space-y-10">
    <DataList title="Seller applications" path="/admin/applications" empty="No applications" filters={[{ name: 'status', label: 'Status', options: ['pending', 'approved', 'rejected'] }]}
      columns={(reload) => {
        const review = async (id: string, status: string) => { if (await act(`/admin/applications/${id}`, 'PATCH', { status })) { reload(); setVersion((v) => v + 1); } };
        return [
          { label: 'Applicant', cell: (a) => <>{a.user?.name}<br /><span className="text-xs">{a.user?.email}</span></> },
          { label: 'Business', cell: (a) => <><b>{a.businessName}</b><p className="max-w-xs text-xs">{a.businessDescription}</p></> },
          { label: 'Document', cell: (a) => a.nidOrDocument ? <a className="link" href={a.nidOrDocument} target="_blank" rel="noreferrer">View</a> : 'Not uploaded' },
          { label: 'Date', cell: (a) => day(a.createdAt) }, { label: 'Status', cell: (a) => <Badge value={a.status} /> },
          { label: 'Review', cell: (a) => a.status === 'pending' && <div className="flex gap-2"><Confirm label="Approve" message="Approve this seller?" onConfirm={() => review(a._id, 'approved')} /><Confirm label="Reject" message="Reject this application?" onConfirm={() => review(a._id, 'rejected')} /></div> },
        ];
      }} />
    <DataList key={version} title="Sellers" path="/admin/sellers" filters={[{ name: 'status', label: 'Seller status', options: ['pending', 'approved', 'rejected'] }]}
      columns={(reload) => [
        { label: 'Name', cell: (s) => s.name }, { label: 'Business', cell: (s) => s.businessName }, { label: 'Status', cell: (s) => <Badge value={s.isBanned ? 'rejected' : s.sellerStatus} /> },
        { label: 'Actions', cell: (s) => <div className="flex gap-2">
          <button className="btn btn-sm" onClick={() => setOpen(s._id)}>Listings and sales</button>
          {s.role === 'seller' && s.sellerStatus === 'approved' && <Confirm label="Suspend" message={`Suspend ${s.name}?`} onConfirm={async () => { if (await act(`/admin/sellers/${s._id}/suspend`, 'PATCH')) reload(); }} />}
          <Confirm label={s.isBanned ? 'Unban' : 'Ban'} message={`${s.isBanned ? 'Unban' : 'Ban'} ${s.name}?`} onConfirm={async () => { if (await act(`/admin/users/${s._id}/ban`, 'PATCH', { isBanned: !s.isBanned })) reload(); }} />
          {s.sellerStatus === 'rejected' && <Confirm label="Approve" message={`Approve ${s.name}?`} onConfirm={async () => { if (await act(`/admin/users/${s._id}/promote`, 'PATCH')) reload(); }} />}
        </div> },
      ]} />
    {open && <SellerDetails id={open} onClose={() => setOpen('')} />}
  </div>;
}
