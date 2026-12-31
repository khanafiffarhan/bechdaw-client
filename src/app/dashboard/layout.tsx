'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Guard } from '@/components/Guard';
import { authClient } from '@/lib/api';

const menus: Record<string, [string, string][]> = {
  user: [['', 'Overview'], ['/orders', 'My orders'], ['/payments', 'Payments'], ['/reviews', 'My reviews'], ['/wishlist', 'Wishlist'], ['/become-seller', 'Become a seller'], ['/profile', 'Profile']],
  seller: [['', 'Overview'], ['/listings', 'My listings'], ['/listings/create', 'Create listing'], ['/sales', 'My sales'], ['/purchases', 'My purchases'], ['/payments', 'Payments'], ['/wishlist', 'Wishlist'], ['/profile', 'Profile']],
  admin: [['', 'Overview'], ['/users', 'Users'], ['/sellers', 'Sellers'], ['/listings', 'Listings'], ['/categories', 'Categories'], ['/orders', 'Orders'], ['/transactions', 'Transactions'], ['/reviews', 'Reviews'], ['/profile', 'Profile']],
};

function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { data } = authClient.useSession();
  const user = data!.user;
  const section = path.split('/')[2] ?? 'user';
  const base = `/dashboard/${section}`;
  const pending = section === 'seller' && user.sellerStatus !== 'approved';

  return (
    <div className="flex min-h-[80vh] flex-col bg-base-200 md:flex-row">
      <aside className="no-print min-w-0 border-b border-base-300 bg-base-100 md:w-56 md:shrink-0 md:border-r md:border-b-0">
        <nav className="flex gap-1 overflow-x-auto p-2 md:flex-col" aria-label="Dashboard">
          {(pending ? [['', 'Status']] : menus[section] ?? []).map(([to, label]) => <Link key={to} href={base + to} className={`btn btn-sm shrink-0 justify-start ${path === base + to ? 'btn-primary' : 'btn-ghost'}`}>{label}</Link>)}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="no-print flex items-center justify-end gap-3 border-b border-base-300 bg-base-100 px-4 py-2 text-sm">
          <span className="text-right"><b>{user.name}</b><br /><span className="capitalize">{user.role}</span></span>
          {user.image && <img src={user.image} alt="" className="h-9 w-9 rounded-full object-cover" />}
        </header>
        <div className="p-4 sm:p-6">
          {pending ? (
            <div className="rounded-box bg-base-100 p-8"><h1 className="text-2xl font-bold">{user.sellerStatus === 'rejected' ? 'Your seller account was not approved' : 'Your seller account is waiting for approval'}</h1><p className="my-3">You can still buy. Add your NID or document so an admin can review you.</p><Link href="/become-seller" className="btn btn-primary">Check application</Link></div>
          ) : children}
        </div>
      </div>
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const role = usePathname().split('/')[2];
  return <Guard roles={role ? [role] : undefined}><Shell>{children}</Shell></Guard>;
}
