'use client';
import { useState } from 'react';
import { DataList } from '@/components/DataList';
import { orderColumns } from '@/components/Orders';
import { Confirm, Modal } from '@/components/ui';
import { act, day } from '@/lib/api';

export default function Page() {
  const [view, setView] = useState<any>(null);
  return <>
    <DataList title="Manage orders" path="/admin/orders" filters={[{ name: 'search', label: 'Order ID or user' }, { name: 'status', label: 'Status', options: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled', 'refunded'] }, { name: 'paymentStatus', label: 'Payment', options: ['unpaid', 'paid', 'failed', 'refunded'] }, { name: 'from', label: 'From date', type: 'date' }, { name: 'to', label: 'To date', type: 'date' }, { name: 'refund', label: 'Refund', options: ['pending'] }]}
      columns={(reload) => {
        const refund = async (id: string, approve: boolean) => { if (await act(`/admin/orders/${id}/refund`, 'PATCH', { approve })) reload(); };
        return [...orderColumns(), { label: 'Buyer', cell: (o) => o.buyer?.name },
          { label: 'Actions', cell: (o) => <div className="flex gap-2">
            <button className="btn btn-sm" onClick={() => setView(o)}>View</button>
            {o.refundRequest?.status === 'pending' && <><Confirm label="Refund" message={`Approve refund? Reason: ${o.refundRequest.reason}`} onConfirm={() => refund(o._id, true)} /><Confirm label="Decline" message="Decline this refund request?" onConfirm={() => refund(o._id, false)} /></>}
          </div> }];
      }} />
    {view && <Modal title={`Order ${view._id}`} onClose={() => setView(null)}>
      <p>{view.listing.title}</p><p className="text-sm">Buyer: {view.buyer?.name}, {view.buyer?.email}<br />Seller: {view.seller?.name}, {view.seller?.email}<br />Ship to: {view.shippingAddress.address}, {view.shippingAddress.city}, {view.shippingAddress.phone}</p>
      <ul className="mt-3 text-sm capitalize">{view.timeline.map((t: any) => <li key={t.at}>{t.status}, {day(t.at)}</li>)}</ul>
    </Modal>}
  </>;
}
