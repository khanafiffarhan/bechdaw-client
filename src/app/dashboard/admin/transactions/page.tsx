'use client';
import { DataList } from '@/components/DataList';
import { Stats } from '@/components/Overview';
import { Badge } from '@/components/ui';
import { day, taka } from '@/lib/api';

export default function Page() {
  return <DataList title="Transactions" path="/admin/transactions" filters={[{ name: 'status', label: 'Status', options: ['pending', 'paid', 'failed', 'refunded'] }]}
    extra={(res) => <div className="mb-4"><Stats items={[['Platform revenue', taka(res.totalRevenue)]]} /></div>}
    columns={() => [
      { label: 'Transaction', cell: (p) => <span className="font-mono text-xs">{p.transactionId}</span> }, { label: 'Order', cell: (p) => p.orderId.slice(-8) },
      { label: 'Buyer', cell: (p) => p.buyer?.name }, { label: 'Seller', cell: (p) => p.seller?.name }, { label: 'Amount', cell: (p) => taka(p.amount) },
      { label: 'Method', cell: (p) => p.method }, { label: 'Status', cell: (p) => <><Badge value={p.status} />{p.needsRefund && <span className="badge badge-error ml-1">needs refund</span>}</> }, { label: 'Date', cell: (p) => day(p.createdAt) },
    ]} />;
}
