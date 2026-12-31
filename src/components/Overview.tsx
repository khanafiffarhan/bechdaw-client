'use client';
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApi } from '@/lib/api';
import { Empty, Failed, Spinner, Title } from './ui';

const colors = ['#0f5c4d', '#f2a900', '#c8553d', '#1d5f99', '#12262b', '#6b8f84'];

export const Stats = ({ items }: { items: [string, React.ReactNode][] }) => (
  <dl className="grid grid-cols-2 gap-4 xl:grid-cols-4">{items.map(([label, value]) => <div key={label} className="rounded-box border border-base-300 bg-base-100 p-4"><dt className="text-sm">{label}</dt><dd className="mt-1 text-2xl font-bold text-primary">{value}</dd></div>)}</dl>
);

const Panel = ({ title, empty, children }: { title: string; empty: boolean; children: React.ReactElement }) => (
  <section className="rounded-box border border-base-300 bg-base-100 p-4">
    <h2 className="mb-3 font-bold">{title}</h2>
    {empty ? <Empty title="No data yet" /> : <ResponsiveContainer width="100%" height={240}>{children}</ResponsiveContainer>}
  </section>
);

export const Bars = ({ title, data = [], x = 'month', keys }: { title: string; data?: any[]; x?: string; keys: string[] }) => (
  <Panel title={title} empty={!data.length}>
    <BarChart data={data}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey={x} fontSize={12} /><YAxis allowDecimals={false} fontSize={12} width={45} /><Tooltip /><Legend />
      {keys.map((k, i) => <Bar key={k} dataKey={k} fill={colors[i]} />)}
    </BarChart>
  </Panel>
);

export const Donut = ({ title, data = {} }: { title: string; data?: Record<string, number> }) => {
  const rows = Object.entries(data).map(([name, value]) => ({ name, value }));
  return (
    <Panel title={title} empty={!rows.length}>
      <PieChart><Pie data={rows} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>{rows.map((r, i) => <Cell key={r.name} fill={colors[i % colors.length]} />)}</Pie><Tooltip /><Legend /></PieChart>
    </Panel>
  );
};

export function Overview({ path, title, children }: { path: string; title: string; children: (data: any) => React.ReactNode }) {
  const { res, loading, error, reload } = useApi(path);
  return <><Title>{title}</Title>{error ? <Failed message={error} retry={reload} /> : loading || !res ? <Spinner /> : <div className="space-y-6">{children(res.data)}</div>}</>;
}
