'use client';
import { orderColumns } from '@/components/Orders';
import { Bars, Overview, Stats } from '@/components/Overview';
import { Table } from '@/components/ui';
import { taka } from '@/lib/api';

export default function Page() {
  return <Overview path="/analytics/user" title="Overview">{(d) => <>
    <Stats items={[['Total orders', d.totalOrders], ['Total spent', taka(d.totalSpent)], ['Wishlist', d.wishlistCount]]} />
    <Bars title="Orders by month" data={d.monthly} keys={['orders']} />
    <h2 className="font-bold">Recent orders</h2><Table rows={d.recentOrders} columns={orderColumns('/dashboard/user/orders')} empty="No orders yet" />
    <h2 className="font-bold">Recent reviews</h2><Table rows={d.recentReviews} empty="No reviews yet" columns={[{ label: 'Rating', cell: (r) => '★'.repeat(r.rating) }, { label: 'Comment', cell: (r) => r.comment }]} />
  </>}</Overview>;
}
