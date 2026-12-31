'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { act, day, taka, useApi } from '@/lib/api';
import { DataList } from './DataList';
import { Badge, Confirm, Failed, Spinner, Table, Title } from './ui';

export const orderColumns = (base?: string) => [
  { label: 'Order ID', cell: (o: any) => base ? <Link className="link font-mono text-xs" href={`${base}/${o._id}`}>{o._id.slice(-8)}</Link> : <span className="font-mono text-xs">{o._id.slice(-8)}</span> },
  { label: 'Item', cell: (o: any) => o.listing.title },
  { label: 'Amount', cell: (o: any) => taka(o.amount) },
  { label: 'Payment', cell: (o: any) => <Badge value={o.paymentStatus} /> },
  { label: 'Status', cell: (o: any) => <Badge value={o.status} /> },
  { label: 'Date', cell: (o: any) => day(o.createdAt) },
];

export const BuyerOrders = ({ base }: { base: string }) => (
  <DataList title="My orders" path="/orders/mine" empty="You have not ordered anything yet" columns={() => [...orderColumns(base), { label: '', cell: (o) => <Link className="btn btn-sm" href={`${base}/${o._id}`}>View</Link> }]} />
);

export const Sales = () => (
  <DataList title="My sales" path="/orders/sales" empty="No orders for your listings yet" columns={(reload) => [
    ...orderColumns(),
    { label: 'Buyer', cell: (o) => <span className="text-xs">{o.buyer.name}<br />{o.shippingAddress.phone}<br />{o.shippingAddress.address}, {o.shippingAddress.city}</span> },
    { label: 'Action', cell: (o) => o.status === 'confirmed' ? <Confirm label="Mark shipped" message="Mark this order as shipped?" onConfirm={async () => { if (await act(`/orders/${o._id}/ship`, 'PATCH', undefined, 'Marked as shipped')) reload(); }} />
      : o.status === 'shipped' ? <Confirm label="Mark delivered" message="Has the buyer received the item?" onConfirm={async () => { if (await act(`/orders/${o._id}/deliver`, 'PATCH', undefined, 'Marked as delivered')) reload(); }} /> : null },
  ]} />
);

export function OrderDetails() {
  const { id } = useParams<{ id: string }>();
  const { res, loading, error, reload } = useApi(`/orders/${id}`);
  const [rating, setRating] = useState(5);
  if (error) return <Failed message={error} retry={reload} />;
  if (loading && !res) return <Spinner />;
  const o = res.data;
  const run = async (path: string, method: string, body: unknown, message: string) => { if (await act(path, method, body, message)) reload(); };
  const paid = o.paymentStatus === 'paid';

  return (
    <div className="max-w-2xl space-y-5">
      <Title>Order {o._id.slice(-8)}</Title>
      <div className="flex gap-4 rounded-box border border-base-300 p-4">
        <img src={o.listing.image} alt="" className="h-24 w-32 rounded-field object-cover" />
        <div><Link href={`/listings/${o.listingId}`} className="font-bold">{o.listing.title}</Link><p>{taka(o.amount)}</p><p className="text-sm">Seller: {o.seller.name}, {o.seller.email}</p></div>
      </div>
      <p className="flex gap-2">Payment <Badge value={o.paymentStatus} /> Order <Badge value={o.status} /></p>
      <p className="text-sm">Ships to {o.shippingAddress.name}, {o.shippingAddress.address}, {o.shippingAddress.city}</p>
      <ul className="steps steps-vertical">{o.timeline.map((t: any) => <li key={t.at} className="step step-primary capitalize">{t.status}, {day(t.at)}</li>)}</ul>
      {o.refundRequest && <p>Refund request: <Badge value={o.refundRequest.status} /></p>}
      <div className="flex flex-wrap gap-2">
        {o.status === 'shipped' && <Confirm className="btn btn-primary btn-sm" label="Mark as delivered" message="Have you received the item?" onConfirm={() => run(`/orders/${id}/deliver`, 'PATCH', undefined, 'Marked as delivered')} />}
        {o.status === 'pending' && !paid && <Confirm label="Cancel order" message="Cancel this unpaid order?" onConfirm={() => run(`/orders/${id}/cancel`, 'PATCH', undefined, 'Order cancelled')} />}
        {paid && <button className="btn btn-sm" onClick={() => window.print()}>Download receipt</button>}
      </div>
      {paid && !o.refundRequest && (
        <form className="no-print join w-full" onSubmit={(e) => { e.preventDefault(); run(`/orders/${id}/refund-request`, 'POST', Object.fromEntries(new FormData(e.currentTarget)), 'Refund requested'); }}>
          <input name="reason" required minLength={10} placeholder="Reason for a refund (10 characters or more)" aria-label="Refund reason" className="input input-sm join-item w-full" /><button className="btn btn-sm join-item">Request refund</button>
        </form>
      )}
      {o.status === 'delivered' && !o.review && (
        <form className="no-print space-y-2 rounded-box bg-base-200 p-4" onSubmit={(e) => { e.preventDefault(); run('/reviews', 'POST', { orderId: id, rating, comment: new FormData(e.currentTarget).get('comment') }, 'Review posted'); }}>
          <h2 className="font-bold">Leave a review</h2>
          <div className="rating">{[1, 2, 3, 4, 5].map((n) => <input key={n} type="radio" name="star" className="mask mask-star-2 bg-secondary" aria-label={`${n} star`} checked={rating === n} onChange={() => setRating(n)} />)}</div>
          <textarea name="comment" required minLength={5} className="textarea w-full" placeholder="How was the item and the seller?" aria-label="Comment" />
          <button className="btn btn-primary btn-sm">Post review</button>
        </form>
      )}
      {o.review && <p>Your review: {'★'.repeat(o.review.rating)} {o.review.comment}</p>}
    </div>
  );
}

export const Payments = ({ asSeller = false }) => (
  <DataList title="Payment history" path={`/payments/history${asSeller ? '?as=seller' : ''}`} empty="No payments yet" columns={() => [
    { label: 'Transaction', cell: (p) => <span className="font-mono text-xs">{p.transactionId}</span> },
    { label: 'Order', cell: (p) => p.orderId.slice(-8) },
    { label: 'Amount', cell: (p) => taka(p.amount) },
    { label: 'Status', cell: (p) => <Badge value={p.status} /> },
    { label: 'Date', cell: (p) => day(p.createdAt) },
  ]} />
);

export function MyReviews() {
  const { res, loading, error } = useApi('/reviews/mine');
  return <><Title>My reviews</Title>{error ? <Failed message={error} /> : loading ? <Spinner /> : <Table rows={res.data} empty="You have not reviewed anything yet" columns={[
    { label: 'Item', cell: (r) => r.listing?.title }, { label: 'Rating', cell: (r) => '★'.repeat(r.rating) }, { label: 'Comment', cell: (r) => r.comment }, { label: 'Date', cell: (r) => day(r.createdAt) },
  ]} />}</>;
}
