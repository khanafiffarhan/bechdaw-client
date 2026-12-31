'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { FiBell, FiMenu, FiSearch, FiX } from 'react-icons/fi';
import { act, authClient, clearToken, useApi } from '@/lib/api';

const links = [['/', 'Home'], ['/listings', 'Browse listings'], ['/categories', 'Categories'], ['/about', 'About us'], ['/contact', 'Contact']];

export const Logo = () => <Link href="/" className="brand flex items-center gap-2 text-base font-extrabold sm:text-xl"><span className="tag">৳</span>Bechedaw.com</Link>;

function Bell() {
  const { res, reload } = useApi('/notifications');
  return (
    <div className="dropdown dropdown-end">
      <button tabIndex={0} className="btn btn-ghost btn-circle indicator" aria-label="Notifications">
        <FiBell size={20} />{res?.unread > 0 && <span className="badge badge-secondary badge-xs indicator-item">{res.unread}</span>}
      </button>
      <div tabIndex={0} className="dropdown-content z-50 max-h-96 w-72 overflow-y-auto rounded-box border border-base-300 bg-base-100 p-3 shadow-xl">
        {res?.unread > 0 && <button className="btn btn-xs mb-2" onClick={async () => { if (await act('/notifications/read-all', 'PATCH', undefined, 'Marked as read')) reload(); }}>Mark all read</button>}
        {res?.data.length ? res.data.map((n: any) => (
          <Link key={n._id} href={n.link || '/dashboard'} className={`block border-b border-base-300 py-2 text-sm ${n.isRead ? 'opacity-70' : ''}`}><b>{n.title}</b><br />{n.message}</Link>
        )) : <p className="text-sm">No notifications</p>}
      </div>
    </div>
  );
}

export function Navbar() {
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const path = usePathname();
  const role = user?.role ?? 'user';
  const orders = role === 'seller' ? (user?.sellerStatus === 'approved' ? '/dashboard/seller/purchases' : '/dashboard/seller') : role === 'admin' ? '/dashboard/admin/orders' : '/dashboard/user/orders';

  const search = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get('q') ?? '');
    setOpen(false);
    router.push(`/listings?search=${encodeURIComponent(q)}`);
  };
  const logout = async () => { await authClient.signOut(); clearToken(); router.push('/'); };
  const searchForm = (
    <form onSubmit={search} className="join w-full">
      <input name="q" className="input input-sm join-item w-full" placeholder="Search products" aria-label="Search products" />
      <button className="btn btn-sm btn-primary join-item" aria-label="Search"><FiSearch /></button>
    </form>
  );

  return (
    <header className="no-print sticky top-0 z-40 border-b border-base-300 bg-base-100">
      <div className="wrap flex h-16 items-center gap-4">
        <Logo />
        <nav className="hidden gap-4 text-sm font-medium xl:flex">{links.map(([h, l]) => <Link key={h} href={h} className={path === h ? 'text-primary underline underline-offset-8' : 'hover:text-primary'}>{l}</Link>)}</nav>
        <div className="ml-auto hidden w-56 md:block">{searchForm}</div>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          {isPending ? <span className="loading loading-dots" /> : user ? (
            <>
              <Bell />
              <div className="dropdown dropdown-end">
                <button tabIndex={0} className="avatar btn btn-ghost btn-circle" aria-label="Account menu">
                  {user.image ? <img src={user.image} alt="" className="h-9 w-9 rounded-full object-cover" /> : <b>{user.name[0]}</b>}
                </button>
                <ul tabIndex={0} className="menu dropdown-content z-50 w-52 rounded-box border border-base-300 bg-base-100 shadow-xl" onClick={() => (document.activeElement as HTMLElement)?.blur()}>
                  <li><Link href={`/dashboard/${role}`}>Dashboard</Link></li>
                  {role === 'seller' && <li><Link href="/dashboard/seller/listings">My listings</Link></li>}
                  <li><Link href={orders}>My orders</Link></li>
                  <li><Link href={`/dashboard/${role}/profile`}>Profile settings</Link></li>
                  <li><button onClick={logout}>Log out</button></li>
                </ul>
              </div>
            </>
          ) : (
            <><Link href="/login" className="btn btn-sm btn-ghost">Login</Link><Link href="/register" className="btn btn-sm btn-primary hidden sm:inline-flex">Register</Link></>
          )}
          <button className="btn btn-ghost btn-circle xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <FiX /> : <FiMenu />}</button>
        </div>
      </div>
      {open && (
        <div className="wrap space-y-2 pb-4 xl:hidden">
          <div className="md:hidden">{searchForm}</div>
          {links.map(([h, l]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="block py-1">{l}</Link>)}
          {!user && <Link href="/register" onClick={() => setOpen(false)} className="btn btn-sm btn-primary sm:hidden">Register</Link>}
        </div>
      )}
    </header>
  );
}
