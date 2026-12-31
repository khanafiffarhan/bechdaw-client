'use client';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { authClient } from '@/lib/api';

function Result() {
  const { result } = useParams<{ result: string }>();
  const order = useSearchParams().get('order');
  const { data } = authClient.useSession();
  const seller = data?.user.role === 'seller' && data.user.sellerStatus === 'approved';
  const href = `/dashboard/${seller ? 'seller/purchases' : 'user/orders'}${order ? `/${order}` : ''}`;
  const text = ({ success: ['Payment received', 'Open your order to see its status.'], cancel: ['Payment cancelled', 'You were not charged.'] } as Record<string, string[]>)[result] ?? ['Payment failed', 'The payment was not completed. You can try again.'];
  return <div className="py-24 text-center"><h1 className="text-3xl font-bold">{text[0]}</h1><p className="my-4">{text[1]}</p><Link href={href} className="btn btn-primary mr-2">View order</Link><Link href="/" className="btn">Go to homepage</Link></div>;
}
export default function Page() { return <Suspense><Result /></Suspense>; }
