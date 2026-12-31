'use client';
import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';

export const Spinner = () => <div className="grid place-items-center py-16"><span className="loading loading-spinner loading-lg text-primary" aria-label="Loading" /></div>;

export const Empty = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="rounded-box border border-dashed border-base-300 p-10 text-center">
    <p className="font-semibold">{title}</p>
    {children && <div className="mt-3 text-sm">{children}</div>}
  </div>
);

export const Failed = ({ message, retry }: { message: string; retry?: () => void }) => (
  <div role="alert" className="alert alert-error alert-soft my-4">
    <span>{message}</span>
    {retry && <button className="btn btn-sm" onClick={retry}>Try again</button>}
    <Link href="/" className="btn btn-sm">Go home</Link>
  </div>
);

export const Badge = ({ value }: { value?: string }) => {
  const tone: Record<string, string> = {
    active: 'badge-success', approved: 'badge-success', paid: 'badge-success', delivered: 'badge-success',
    pending: 'badge-warning', unpaid: 'badge-warning', confirmed: 'badge-info', shipped: 'badge-info', sold: 'badge-neutral',
    rejected: 'badge-error', failed: 'badge-error', cancelled: 'badge-error', refunded: 'badge-error',
  };
  return <span className={`badge badge-soft capitalize ${tone[value ?? ''] ?? ''}`}>{value ?? '-'}</span>;
};

export const Title = ({ children, action }: { children: ReactNode; action?: ReactNode }) => (
  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
    <h1 className="text-2xl font-bold sm:text-3xl">{children}</h1>{action}
  </div>
);

export type Column = { label: string; cell: (row: any) => ReactNode };
export const Table = ({ columns, rows, empty = 'Nothing here yet' }: { columns: Column[]; rows: any[]; empty?: string }) =>
  rows.length === 0 ? <Empty title={empty} /> : (
    <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
      <table className="table">
        <thead className="bg-base-200"><tr>{columns.map((c) => <th key={c.label}>{c.label}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r._id}>{columns.map((c) => <td key={c.label}>{c.cell(r)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );

export const Pager = ({ meta, onPage }: { meta?: { page: number; totalPages: number }; onPage: (p: number) => void }) =>
  !meta || meta.totalPages < 2 ? null : (
    <div className="join mt-6 flex justify-center">
      <button className="btn join-item" disabled={meta.page <= 1} onClick={() => onPage(meta.page - 1)}>Previous</button>
      <span className="btn join-item pointer-events-none">{meta.page} / {meta.totalPages}</span>
      <button className="btn join-item" disabled={meta.page >= meta.totalPages} onClick={() => onPage(meta.page + 1)}>Next</button>
    </div>
  );

export function Confirm({ label, message, onConfirm, className = 'btn btn-sm' }: { label: string; message: string; onConfirm: () => unknown; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <button className={className} onClick={() => ref.current?.showModal()}>{label}</button>
      <dialog ref={ref} className="modal">
        <div className="modal-box text-left whitespace-normal">
          <p className="font-semibold">{message}</p>
          <div className="modal-action">
            <button className="btn btn-sm" onClick={() => ref.current?.close()}>Go back</button>
            <button className="btn btn-sm btn-primary" disabled={busy} onClick={async () => { setBusy(true); await onConfirm(); setBusy(false); ref.current?.close(); }}>{label}</button>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="modal modal-open" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal-box max-w-2xl">
        <div className="mb-3 flex items-center justify-between"><h3 className="text-lg font-bold">{title}</h3><button className="btn btn-sm" onClick={onClose}>Close</button></div>
        {children}
      </div>
    </div>
  );
}
