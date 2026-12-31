'use client';
import { DataList } from '@/components/DataList';
import { Confirm } from '@/components/ui';
import { act, day } from '@/lib/api';

export default function Page() {
  return <DataList title="Manage reviews" path="/admin/reviews" empty="No reviews yet" columns={(reload) => [
    { label: 'Reviewer', cell: (r) => r.reviewer?.name }, { label: 'Item', cell: (r) => r.listing?.title }, { label: 'Rating', cell: (r) => '★'.repeat(r.rating) },
    { label: 'Comment', cell: (r) => r.comment }, { label: 'Date', cell: (r) => day(r.createdAt) },
    { label: '', cell: (r) => <Confirm label="Remove" message="Remove this review?" onConfirm={async () => { if (await act(`/admin/reviews/${r._id}`, 'DELETE')) reload(); }} /> },
  ]} />;
}
