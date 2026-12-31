'use client';
import { useParams } from 'next/navigation';
import { ListingForm } from '@/components/ListingForm';
import { Failed, Spinner } from '@/components/ui';
import { useApi } from '@/lib/api';

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const { res, error } = useApi(`/listings/mine/${id}`);
  return error ? <Failed message={error} /> : res ? <ListingForm listing={res.data} /> : <Spinner />;
}
