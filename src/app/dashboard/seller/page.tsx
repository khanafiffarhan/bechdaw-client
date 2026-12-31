'use client';
import { orderColumns } from '@/components/Orders';
import { Bars, Donut, Overview, Stats } from '@/components/Overview';
import { Table } from '@/components/ui';
import { taka } from '@/lib/api';

export default function Page() {
  return <Overview path="/analytics/seller" title="Seller overview">{(d) => <>
    <Stats items={[['Total listings', d.totalListings], ['Orders received', d.totalOrders], ['Sales revenue', taka(d.totalRevenue)], ['Pending shipments', d.pendingShipments], ['Active', d.listingStatus.active ?? 0], ['Pending approval', d.listingStatus.pending ?? 0], ['Sold', d.listingStatus.sold ?? 0]]} />
    <div className="grid gap-4 xl:grid-cols-2"><Bars title="Monthly revenue" data={d.monthly} keys={['revenue']} /><Donut title="Listing status" data={d.listingStatus} /><Bars title="Monthly orders" data={d.monthly} keys={['orders']} /></div>
    <h2 className="font-bold">Recent orders</h2><Table rows={d.recentOrders} columns={orderColumns()} empty="No orders yet" />
  </>}</Overview>;
}
