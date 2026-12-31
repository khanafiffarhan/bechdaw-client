'use client';
export default function Contact() {
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.location.href = `mailto:support@bechedaw.com?subject=${encodeURIComponent(`Message from ${f.get('name')}`)}&body=${encodeURIComponent(String(f.get('message')))}`;
  };
  return (
    <div className="wrap grid max-w-4xl gap-10 py-12 md:grid-cols-2">
      <div><h1 className="mb-4 text-4xl font-extrabold">Contact us</h1><p>Questions about an order, a seller or your account? Write to us.</p><p className="mt-4">support@bechedaw.com<br />+880 1700-000000</p></div>
      <form onSubmit={send} className="space-y-3">
        <input name="name" required minLength={2} className="input w-full" placeholder="Your name" aria-label="Your name" />
        <textarea name="message" required minLength={10} rows={5} className="textarea w-full" placeholder="Your message" aria-label="Your message" />
        <button className="btn btn-primary">Open email to send</button>
      </form>
    </div>
  );
}
