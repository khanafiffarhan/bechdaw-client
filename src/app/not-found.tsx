import Link from 'next/link';
export default function NotFound() {
  return <div className="py-24 text-center"><h1 className="text-6xl font-extrabold">404</h1><p className="my-4">We could not find that page.</p><Link href="/" className="btn btn-primary">Go to homepage</Link></div>;
}
