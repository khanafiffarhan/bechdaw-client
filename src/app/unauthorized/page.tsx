import Link from 'next/link';
export default function Unauthorized() {
  return <div className="py-24 text-center"><h1 className="text-3xl font-bold">You do not have access to this page</h1><p className="my-4">Log in with an account that has the right role.</p><Link href="/" className="btn btn-primary">Go to homepage</Link></div>;
}
