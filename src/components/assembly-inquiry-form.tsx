'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { Locale } from '../lib/i18n';
import { pageCopy, type PageCopyKey } from '../lib/page-copy';

export function AssemblyInquiryForm({ locale = 'en', page = 'pcb-design-engineering' }: { locale?: Locale; page?: PageCopyKey }) {
  const t = (value: string) => pageCopy(locale, page, value);
  const [fileName, setFileName] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    setFileName(event.target.files?.[0]?.name || '');
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const message = [
      'PCB Assembly Inquiry',
      `Phone: ${get('phone')}`,
      `Gerber + BOM: ${fileName}`,
      `Project Details: ${get('projectDetails')}`,
    ].join('\n').slice(0, 4000);

    setBusy(true);
    setStatus('');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: get('fullName'),
          email: get('businessEmail'),
          company: get('companyName'),
          message,
          website: '',
        }),
      });
      const result = await res.json();
      setStatus(locale === 'fr'
        ? (res.status === 201 ? t('Your inquiry has been received.') : t('The inquiry could not be confirmed. Please try again later.'))
        : result.message);
      if (res.status === 201) {
        form.reset();
        setFileName('');
      }
    } catch {
      setStatus(t('Submission could not be confirmed. Please check your connection.'));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="pa-form" onSubmit={submit} lang={locale}>
      <div className="pa-form-grid">
        <label className="pa-field">
          <span>{t('Full Name')}</span>
          <input name="fullName" autoComplete="name" placeholder="Jane Doe" maxLength={100} required />
        </label>
        <label className="pa-field">
          <span>{t('Company Name')}</span>
          <input name="companyName" autoComplete="organization" placeholder="Acme Robotics" maxLength={160} />
        </label>
        <label className="pa-field">
          <span>{t('Phone Number')}</span>
          <input name="phone" autoComplete="tel" placeholder="+1 555 0100" maxLength={40} />
        </label>
        <label className="pa-field">
          <span>{t('Business Email')}</span>
          <input name="businessEmail" type="email" autoComplete="email" placeholder="jane@company.com" maxLength={254} required />
        </label>
      </div>

      <div className="pa-field pa-upload-field">
        <span>{t('Upload PCB Gerber + BOM')}</span>
        <label className="pa-upload">
          <span className="pa-upload-text">{fileName || t('Upload .zip / .gbr — up to 50 MB')}</span>
          <span className="pa-browse">{t('Browse')}</span>
          <input type="file" accept=".zip,.rar,.7z,.gbr,.gbrjob,.odb,.tgz" onChange={onFile} />
        </label>
      </div>

      <div className="pa-field">
        <span>{t('Project Details')}</span>
        <textarea name="projectDetails" placeholder={t('Layer count, quantity, material, finish, lead time…')} maxLength={1500} />
      </div>

      <button className="pa-submit" type="submit" disabled={busy}>
        {busy ? t('Sending…') : t('Submit')}
      </button>
      <span className="pa-status" role="status">{status}</span>
    </form>
  );
}
