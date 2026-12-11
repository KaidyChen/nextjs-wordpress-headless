'use client';
import { useState, type ChangeEvent, type FormEvent } from 'react';

export function MfgQuoteForm() {
  const [fileName, setFileName] = useState('');
  const [status, setStatus] = useState('');

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    setFileName(event.target.files?.[0]?.name || '');
    setStatus('');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('Thanks — your quote request has been received. Our team will reply within 24 hours.');
    form.reset();
    setFileName('');
  }

  return <form className="mfg-quote-form" onSubmit={submit}>
    <label>Full Name<input name="name" placeholder="Jane Doe" autoComplete="name" maxLength={100} required /></label>
    <label>Company Name<input name="company" placeholder="Acme Robotics" autoComplete="organization" maxLength={160} /></label>
    <label>Phone Number<input name="phone" placeholder="+1 555 0100" autoComplete="tel" maxLength={40} /></label>
    <label>Business Email<input type="email" name="email" placeholder="jane@company.com" autoComplete="email" maxLength={254} required /></label>

    <div className="mfg-upload-field">
      <span className="mfg-upload-label">Upload PCB Gerber Files</span>
      <div className="mfg-upload">
        <span className="mfg-upload-text">{fileName || 'Upload .zip / .gbr — up to 50 MB'}</span>
        <input id="mfg-gerber" type="file" name="file" accept=".zip,.gbr,.rar,.7z" onChange={chooseFile} />
        <label htmlFor="mfg-gerber" className="mfg-browse">Browse</label>
      </div>
    </div>

    <label className="mfg-project-details">Project Details
      <textarea name="details" rows={2} placeholder="Layer count, quantity, material, finish, lead time…" maxLength={2000} />
    </label>

    <button className="mfg-submit" type="submit">Submit</button>
    <span className="mfg-form-status" role="status">{status}</span>
  </form>;
}
