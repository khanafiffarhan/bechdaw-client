'use client';
import { useState, type ReactNode } from 'react';
import { useApi } from '@/lib/api';
import { Failed, Pager, Spinner, Table, Title, type Column } from './ui';

export type Filter = { name: string; label: string; options?: string[]; type?: string };
type Props = {
  title: string; path: string; filters?: Filter[]; action?: ReactNode; empty?: string;
  columns: (reload: () => void) => Column[];
  extra?: (res: any) => ReactNode;
};

/** A searchable, filterable, paginated table backed by one API endpoint. */
export function DataList({ title, path, filters = [], action, empty, columns, extra }: Props) {
  const [query, setQuery] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);
  const url = `${path}${path.includes('?') ? '&' : '?'}${new URLSearchParams({ ...query, page: String(page) })}`;
  const { res, loading, error, reload } = useApi(url);

  return (
    <>
      <Title action={action}>{title}</Title>
      {filters.length > 0 && (
        <form className="mb-4 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setPage(1); setQuery(Object.fromEntries([...new FormData(e.currentTarget)].filter(([, v]) => v)) as Record<string, string>); }}>
          {filters.map((f) => f.options
            ? <select key={f.name} name={f.name} aria-label={f.label} className="select select-sm w-auto"><option value="">{f.label}: all</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
            : <input key={f.name} name={f.name} type={f.type ?? 'text'} aria-label={f.label} title={f.label} placeholder={f.label} className="input input-sm w-auto" />)}
          <button className="btn btn-sm btn-primary">Search</button>
        </form>
      )}
      {error ? <Failed message={error} retry={reload} /> : !res ? <Spinner /> : (
        <div className={loading ? 'opacity-60' : ''}>
          {extra?.(res)}
          <Table columns={columns(reload)} rows={res.data} empty={empty} />
          <Pager meta={res.meta} onPage={setPage} />
        </div>
      )}
    </>
  );
}
