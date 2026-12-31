'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Spinner } from '@/components/ui';
import { authClient } from '@/lib/api';

export default function Dashboard() {
  const role = authClient.useSession().data?.user.role;
  const router = useRouter();
  useEffect(() => { if (role) router.replace(`/dashboard/${role}`); }, [role, router]);
  return <Spinner />;
}
