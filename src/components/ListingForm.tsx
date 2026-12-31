'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { act, uploadImage, useApi } from '@/lib/api';
import { Title } from './ui';

export function ListingForm({ listing }: { listing?: any }) {
  const router = useRouter();
  const categories = useApi('/categories', false);
  const [images, setImages] = useState<string[]>(listing?.images ?? []);
  const [busy, setBusy] = useState(false);

  const addImages = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const files = [...(input.files ?? [])].slice(0, 6 - images.length);
    setBusy(true);
    try { for (const file of files) { const url = await uploadImage(file); setImages((list) => [...list, url]); } }
    catch (err) { toast.error((err as Error).message); }
    input.value = ''; setBusy(false);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    delete body.files;
    if (!images.length) return void toast.error('Add at least one image');
    setBusy(true);
    const ok = await act(listing ? `/listings/${listing._id}` : '/listings', listing ? 'PUT' : 'POST', { ...body, images });
    setBusy(false);
    if (ok) router.push('/dashboard/seller/listings');
  };

  return (
    <div className="max-w-2xl">
      <Title>{listing ? 'Edit listing' : 'Create listing'}</Title>
      <form key={categories.loading ? 'loading' : 'ready'} onSubmit={submit} className="space-y-3">
        <input name="title" required minLength={5} maxLength={120} defaultValue={listing?.title} placeholder="Title" aria-label="Title" className="input w-full" />
        <textarea name="description" required minLength={20} rows={5} defaultValue={listing?.description} placeholder="Description, including any faults (20 characters or more)" aria-label="Description" className="textarea w-full" />
        <div className="grid gap-3 sm:grid-cols-2">
          <select name="categoryId" required defaultValue={listing?.categoryId ?? ''} aria-label="Category" className="select w-full"><option value="" disabled>Select a category</option>{categories.res?.data.map((c: any) => <option key={c._id} value={c._id}>{c.name}</option>)}</select>
          <select name="condition" required defaultValue={listing?.condition ?? 'used'} aria-label="Condition" className="select w-full">{['new', 'like-new', 'used', 'refurbished'].map((c) => <option key={c}>{c}</option>)}</select>
          <input name="price" type="number" required min={10} max={500000} defaultValue={listing?.price} placeholder="Price in BDT" aria-label="Price" className="input w-full" />
          <input name="location" required minLength={2} defaultValue={listing?.location} placeholder="Location" aria-label="Location" className="input w-full" />
        </div>
        <div className="flex flex-wrap gap-2">{images.map((src) => <div key={src} className="relative"><img src={src} alt="" className="h-20 w-24 rounded-field object-cover" /><button type="button" className="btn btn-xs btn-circle absolute -top-2 -right-2" aria-label="Remove image" onClick={() => setImages(images.filter((i) => i !== src))}>×</button></div>)}</div>
        <label className="block text-sm">Images (up to 6, under 2 MB each)<input name="files" type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={addImages} disabled={busy || images.length >= 6} className="file-input mt-1 w-full" /></label>
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Please wait…' : listing ? 'Save changes' : 'Submit for approval'}</button>
      </form>
    </div>
  );
}
