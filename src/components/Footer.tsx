'use client';
import Link from 'next/link';
import { FaFacebook, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import { toast } from 'sonner';
import { Logo } from './Navbar';

export const Footer = () => (
  <footer className="no-print mt-20 bg-neutral text-neutral-content">
    <div className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-3"><Logo /><p className="text-sm">A community marketplace for pre-owned goods, with checked sellers and secure payment.</p></div>
      <nav className="flex flex-col gap-2 text-sm" aria-label="Footer">
        {[['/listings', 'Browse listings'], ['/categories', 'Categories'], ['/about', 'About us'], ['/contact', 'Contact'], ['/terms', 'Terms']].map(([h, l]) => <Link key={h} href={h} className="hover:text-secondary">{l}</Link>)}
      </nav>
      <div className="space-y-2 text-sm">
        <p>support@bechedaw.com</p><p>+880 1700-000000</p><p>Khulna, Bangladesh</p>
        <div className="flex gap-3 pt-2 text-xl">
          <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
          <a href="https://x.com" aria-label="X"><FaXTwitter /></a>
          <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
        </div>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); toast.success('Subscribed'); }} className="space-y-2">
        <label htmlFor="news" className="font-semibold">Get new listings by email</label>
        <input id="news" type="email" required placeholder="Your email" className="input input-sm w-full text-base-content" />
        <button className="btn btn-sm btn-secondary">Subscribe</button>
      </form>
    </div>
    <p className="border-t border-white/15 py-4 text-center text-sm">© {new Date().getFullYear()} Bechedaw.com. All rights reserved.</p>
  </footer>
);
