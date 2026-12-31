'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FiMessageCircle, FiX } from 'react-icons/fi';
import { api, taka } from '@/lib/api';

type Msg = { role: 'user' | 'assistant'; content: string; listings?: any[]; error?: boolean };

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, busy]);

  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    const history: Msg[] = [...messages, { role: 'user', content: text.trim() }];
    setMessages(history);
    setBusy(true);
    try {
      const { data } = await api('/ai/chat', { method: 'POST', auth: false, body: { messages: history.filter((m) => !m.error).slice(-10).map((m) => ({ role: m.role, content: m.content.slice(0, 2000) })) } });
      setMessages([...history, { role: 'assistant', content: data.reply, listings: data.listings }]);
    } catch (e) {
      setMessages([...history, { role: 'assistant', content: (e as Error).message, error: true }]);
    }
    setBusy(false);
  };

  return (
    <div className="no-print fixed right-4 bottom-4 z-50">
      {open && (
        <section className="mb-3 flex h-[min(32rem,70vh)] w-[min(22rem,calc(100vw-2rem))] flex-col rounded-box border border-base-300 bg-base-100 shadow-2xl">
          <header className="rounded-t-box bg-primary p-3 font-bold text-primary-content">Bechedaw Assistant</header>
          <div className="flex-1 space-y-2 overflow-y-auto p-3 text-sm">
            {!messages.length && ['I need a used iPhone under 30,000 BDT in Dhaka', 'How do payments work?'].map((q) => <button key={q} className="btn btn-sm h-auto py-2" onClick={() => send(q)}>{q}</button>)}
            {messages.map((m, i) => (
              <div key={i} className={`chat ${m.role === 'user' ? 'chat-end' : 'chat-start'}`}>
                <div className={`chat-bubble whitespace-pre-wrap ${m.role === 'user' ? 'chat-bubble-primary' : m.error ? 'chat-bubble-error' : ''}`}>
                  {m.content}
                  {m.listings?.map((l) => <Link key={l._id} href={`/listings/${l._id}`} className="mt-2 block rounded-field bg-base-100 p-2 text-base-content"><b>{l.title}</b><br />{taka(l.price)}, {l.location}</Link>)}
                </div>
              </div>
            ))}
            {busy && <span className="loading loading-dots" aria-label="Assistant is typing" />}
            <div ref={end} />
          </div>
          <form className="join p-2" onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget; send(String(new FormData(f).get('m'))); f.reset(); }}>
            <input name="m" className="input input-sm join-item w-full" placeholder="What are you looking for?" aria-label="Message" maxLength={500} autoComplete="off" />
            <button className="btn btn-sm btn-primary join-item" disabled={busy}>Send</button>
          </form>
        </section>
      )}
      <button className="btn btn-secondary btn-circle btn-lg ml-auto flex shadow-lg" onClick={() => setOpen(!open)} aria-label="Shopping assistant">{open ? <FiX /> : <FiMessageCircle />}</button>
    </div>
  );
}
