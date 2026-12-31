'use client';
import { useState } from 'react';
import { DataList } from '@/components/DataList';
import { orderColumns } from '@/components/Orders';
import { Badge, Confirm, Modal, Spinner, Table } from '@/components/ui';
import { act, useApi } from '@/lib/api';

function UserDetails({ id, onClose }: { id: string; onClose: () => void }) {
  const { res } = useApi(`/admin/users/${id}`);
  const u = res?.data;
  return <Modal title="User details" onClose={onClose}>{!u ? <Spinner /> : <>
    <p className="mb-3 text-sm">{u.name}, {u.email}<br />{u.phone || 'No phone'}, {u.address || 'No address'}</p>
    <Table rows={u.orders} columns={orderColumns()} empty="No orders" />
  </>}</Modal>;
}

export default function Page() {
  const [open, setOpen] = useState('');
  return <>
    <DataList title="Manage users" path="/admin/users" filters={[{ name: 'search', label: 'Name or email' }, { name: 'role', label: 'Role', options: ['admin', 'user', 'seller'] }]}
      columns={(reload) => {
        const run = async (path: string, body?: unknown) => { if (await act(path, 'PATCH', body)) reload(); };
        return [
          { label: 'Name', cell: (u) => u.name }, { label: 'Email', cell: (u) => u.email }, { label: 'Role', cell: (u) => u.role },
          { label: 'State', cell: (u) => <Badge value={u.isBanned ? 'rejected' : 'active'} /> },
          { label: 'Actions', cell: (u) => <div className="flex gap-2">
            <button className="btn btn-sm" onClick={() => setOpen(u._id)}>View</button>
            {u.role !== 'admin' && <Confirm label={u.isBanned ? 'Unban' : 'Ban'} message={`${u.isBanned ? 'Unban' : 'Ban'} ${u.name}?`} onConfirm={() => run(`/admin/users/${u._id}/ban`, { isBanned: !u.isBanned })} />}
            {u.role !== 'admin' && u.sellerStatus !== 'approved' && <Confirm label="Make seller" message={`Promote ${u.name} to seller?`} onConfirm={() => run(`/admin/users/${u._id}/promote`)} />}
          </div> },
        ];
      }} />
    {open && <UserDetails id={open} onClose={() => setOpen('')} />}
  </>;
}
