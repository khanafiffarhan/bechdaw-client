'use client';
import Link from 'next/link';
import { motion } from 'motion/react';
import { FiCheckCircle, FiCreditCard, FiEdit3, FiMessageCircle, FiPackage, FiShield, FiStar, FiUserPlus } from 'react-icons/fi';
import { Grid, Skeletons } from '@/components/ListingCard';
import { Empty, Failed } from '@/components/ui';
import { useApi } from '@/lib/api';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="wrap mt-20"><h2 className="mb-6 text-3xl font-bold">{title}</h2>{children}</section>
);

const steps = [[FiUserPlus, 'Create your account', 'Join as a buyer or a seller.'], [FiEdit3, 'List or browse', 'Post what you no longer need, or find what you want.'], [FiCreditCard, 'Pay securely', 'Check out through SSLCommerz.'], [FiPackage, 'Receive and review', 'Confirm delivery and rate the seller.']] as const;
const reasons = [[FiCheckCircle, 'Verified sellers', 'An admin approves each seller.'], [FiShield, 'Moderated listings', 'Nothing goes live unchecked.'], [FiCreditCard, 'Secure payments', 'Every payment is verified on our server.'], [FiStar, 'Community reviews', 'Ratings come from delivered orders only.'], [FiMessageCircle, 'AI shopping assistant', 'Describe what you need and get real listings.']] as const;

export default function Home() {
  const featured = useApi('/listings/featured', false);
  const categories = useApi('/categories', false);
  const reviews = useApi('/reviews/testimonials', false);

  return (
    <>
      <section className="bg-base-200">
        <div className="wrap grid items-center gap-8 py-14 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl leading-tight font-extrabold sm:text-6xl">Your old things are someone’s next find</h1>
            <p className="my-6 max-w-lg text-lg">Buy and sell pre-owned phones, furniture, books and more from checked sellers, and pay safely online.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/become-seller" className="btn btn-primary btn-lg">Start selling</Link>
              <Link href="/listings" className="btn btn-outline btn-lg">Explore listings</Link>
            </div>
          </motion.div>
          <img src="/hero.svg" alt="A market stall with a radio, books and a lamp for sale" className="mx-auto w-full max-w-lg" />
        </div>
      </section>

      <Section title="Featured listings">
        {featured.loading ? <Skeletons /> : featured.error ? <Failed message={featured.error} retry={featured.reload} /> : featured.res.data.length ? <Grid items={featured.res.data} /> : <Empty title="No featured listings yet"><Link className="link" href="/listings">Browse all listings</Link></Empty>}
      </Section>

      <Section title="How Bechedaw.com works">
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([Icon, title, text], i) => (
            <li key={title} className="border-t-4 border-primary pt-4"><Icon className="mb-3 text-3xl text-primary" /><h3 className="font-bold">{i + 1}. {title}</h3><p className="text-sm">{text}</p></li>
          ))}
        </ol>
      </Section>

      <Section title="Popular categories">
        {categories.error && <Failed message={categories.error} retry={categories.reload} />}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.loading ? Array.from({ length: 6 }, (_, i) => <div key={i} className="skeleton h-40" />) : categories.res?.data.map((c: any) => (
            <Link key={c._id} href={`/listings?category=${c._id}`} className="overflow-hidden rounded-box border border-base-300 text-center transition hover:-translate-y-1 hover:border-primary">
              <img src={c.image} alt="" className="aspect-square w-full object-cover" /><p className="p-2 font-semibold">{c.name}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Why choose Bechedaw.com?">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map(([Icon, title, text]) => <li key={title} className="rounded-box bg-base-200 p-5"><Icon className="mb-3 text-2xl text-primary" /><h3 className="font-bold">{title}</h3><p className="text-sm">{text}</p></li>)}
        </ul>
      </Section>

      {reviews.res?.data.length > 0 && (
        <Section title="What buyers say">
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.res.data.map((r: any) => (
              <figure key={r._id} className="rounded-box border border-base-300 p-5"><p className="text-secondary" aria-label={`${r.rating} out of 5`}>{'★'.repeat(r.rating)}</p><blockquote className="my-3">{r.comment}</blockquote><figcaption className="text-sm font-semibold">{r.reviewer?.name}</figcaption></figure>
            ))}
          </div>
        </Section>
      )}

      <section className="wrap mt-20 rounded-box bg-primary px-6 py-12 text-center text-primary-content">
        <h2 className="text-3xl font-bold">Have something you no longer use?</h2>
        <p className="my-4">List it today and let a neighbour put it to work.</p>
        <Link href="/become-seller" className="btn btn-secondary">Start selling</Link>
      </section>
    </>
  );
}
