'use client';
import { useState, type FormEvent } from 'react';

export function InquiryForm({ preview }: { preview: boolean }) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || preview) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setBusy(true); setNotice('');
    try {
      const res = await fetch('/api/inquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const result = await res.json();
      setNotice(result.message);
      if (res.status === 201) form.reset();
    } catch { setNotice('Submission could not be confirmed. Please check your connection.'); }
    finally { setBusy(false); }
  }
  return <form className="inquiry-form" method="post" action="/api/inquiries" onSubmit={submit}>
    <label>Name<input autoComplete="name" name="name" required maxLength={100} /></label>
    <label>Email<input type="email" autoComplete="email" name="email" required maxLength={254} /></label>
    <label>Company (optional)<input name="company" autoComplete="organization" maxLength={160} /></label>
    <label>Message<textarea name="message" required maxLength={4000} rows={6} /></label>
    <label hidden aria-hidden="true">Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <button disabled={busy || preview}>{busy ? 'Sending…' : 'Send inquiry'}</button>
    <span role="status">{notice}</span>
  </form>;
}
