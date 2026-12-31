'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { authClient } from '@/lib/api';
import { Spinner } from './ui';

/** Waits for the session before deciding, so refreshing a private page never logs you out. */
export function Guard({ roles, children }: { roles?: string[]; children: ReactNode }) {
  const { data, isPending } = authClient.useSession();
  const router = useRouter();
  const path = usePathname();
  const allowed = data && (!roles || roles.includes(data.user.role ?? 'user'));

  useEffect(() => {
    if (isPending || allowed) return;
    router.replace(data ? '/unauthorized' : `/login?next=${encodeURIComponent(path)}`);
  }, [isPending, allowed, data, path, router]);

  return allowed ? <>{children}</> : <Spinner />;
}
