'use client';
import { Bars, Donut, Overview, Stats } from '@/components/Overview';
import { taka } from '@/lib/api';

export default function Page() {
  return <Overview path="/analytics/admin" title="Platform overview">{(d) => <>
    <Stats items={[['Total users', d.totalUsers], ['Total sellers', d.totalSellers], ['Total orders', d.totalOrders], ['Total revenue', taka(d.totalRevenue)], ['Active listings', d.listingStatus.active ?? 0], ['Pending listings', d.listingStatus.pending ?? 0], ['Sold listings', d.listingStatus.sold ?? 0], ['Pending applications', d.applications.pending ?? 0]]} />
    <div className="grid gap-4 xl:grid-cols-2">
      <Bars title="Monthly orders" data={d.monthlyOrders} keys={['orders']} /><Bars title="Monthly revenue" data={d.monthlyOrders} keys={['revenue']} />
      <Bars title="Monthly listings" data={d.monthlyListings} keys={['listings']} /><Bars title="Popular categories" data={d.popularCategories} x="name" keys={['count']} />
      <Bars title="Seller applications" data={d.applicationTrend} keys={['submitted', 'approved']} /><Donut title="Listing status" data={d.listingStatus} />
    </div>
  </>}</Overview>;
}
