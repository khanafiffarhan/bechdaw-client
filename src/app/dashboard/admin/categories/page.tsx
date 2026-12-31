'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { Badge, Confirm, Failed, Modal, Spinner, Table, Title } from '@/components/ui';
import { act, uploadImage, useApi } from '@/lib/api';

export default function Page() {
  const { res, loading, error, reload } = useApi('/categories/all');
  const [edit, setEdit] = useState<any>(null);
  const [busy, setBusy] = useState(false);

  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    try {
      const file = f.get('photo') as File;
      const image = file.size ? await uploadImage(file) : edit.image;
      const body = { name: f.get('name'), description: f.get('description'), image, isActive: f.has('isActive') };
      if (await act(edit._id ? `/categories/${edit._id}` : '/categories', edit._id ? 'PATCH' : 'POST', body, 'Category saved')) { setEdit(null); reload(); }
    } catch (err) { toast.error((err as Error).message); }
    setBusy(false);
  };

  return <>
    <Title action={<button className="btn btn-primary btn-sm" onClick={() => setEdit({ isActive: true })}>Add category</button>}>Manage categories</Title>
    {error ? <Failed message={error} retry={reload} /> : loading && !res ? <Spinner /> : <Table rows={res.data} columns={[
      { label: 'Image', cell: (c) => <img src={c.image} alt="" className="h-10 w-10 rounded-field object-cover" /> },
      { label: 'Name', cell: (c) => c.name }, { label: 'Description', cell: (c) => c.description }, { label: 'Active listings', cell: (c) => c.listingCount },
      { label: 'State', cell: (c) => <Badge value={c.isActive ? 'active' : 'rejected'} /> },
      { label: 'Actions', cell: (c) => <div className="flex gap-2"><button className="btn btn-sm" onClick={() => setEdit(c)}>Edit</button><Confirm label="Delete" message={`Delete ${c.name}?`} onConfirm={async () => { if (await act(`/categories/${c._id}`, 'DELETE')) reload(); }} /></div> },
    ]} />}
    {edit && <Modal title={edit._id ? 'Edit category' : 'Add category'} onClose={() => setEdit(null)}>
      <form onSubmit={save} className="space-y-3">
        <input name="name" required minLength={2} defaultValue={edit.name} placeholder="Name" aria-label="Name" className="input w-full" />
        <textarea name="description" defaultValue={edit.description} placeholder="Description" aria-label="Description" className="textarea w-full" />
        <input name="photo" type="file" required={!edit.image} accept="image/png,image/jpeg,image/webp" aria-label="Image" className="file-input w-full" />
        <label className="flex gap-2"><input name="isActive" type="checkbox" defaultChecked={edit.isActive} className="checkbox" />Active</label>
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save category'}</button>
      </form>
    </Modal>}
  </>;
}
