'use client';
import Link from 'next/link';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="py-24 text-center"><h1 className="mb-4 text-3xl font-bold">This page could not load</h1><button className="btn btn-primary mr-2" onClick={reset}>Try again</button><Link href="/" className="btn">Go to homepage</Link></div>;
}
