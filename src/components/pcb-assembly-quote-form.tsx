'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';

const barePcbSupply = ['MOKOPCB manufactures the bare PCBs', 'I will supply the bare PCBs'];
const assemblyProcess = ['SMT', 'Through-Hole (THT)', 'SMT + Through-Hole', 'Other (Please Specify)'];
const assemblySides = ['Single-Sided', 'Double-Sided', 'Other (Please Specify)'];
const assemblyTypes = [
  { value: 'Turnkey', desc: 'MOKOPCB sources all components and handles PCB assembly.' },
  { value: 'Partial Turnkey', desc: 'MOKOPCB sources some components; you provide the remaining components.' },
  { value: 'Consigned Assembly', desc: 'You provide all components; MOKOPCB handles PCB assembly.' },
];

function Chips({
  label,
  name,
  options,
  layout = 'two',
}: {
  label: string;
  name: string;
  options: string[];
  layout?: 'two';
}) {
  return (
    <div className="pqf-group" role="radiogroup" aria-label={label}>
      <p className="pqf-label">{label}</p>
      <div className={`pqf-chips pqf-chips--${layout}`}>
        {options.map((option) => (
          <label className="pqf-chip" key={option}>
            <input type="radio" name={name} value={option} />
            <span className="pqf-radio" aria-hidden="true" />
            <span className="pqf-chip-text">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function AssemblyTypeField({ name }: { name: string }) {
  return (
    <div className="pqf-group" role="radiogroup" aria-label="Assembly Type">
      <p className="pqf-label">Assembly Type</p>
      <div className="pqa-choices">
        {assemblyTypes.map((item) => (
          <label className="pqa-choice" key={item.value}>
            <input type="radio" name={name} value={item.value} />
            <span className="pqf-radio" aria-hidden="true" />
            <span className="pqa-choice-label">{item.value}</span>
            <span className="pqa-choice-desc">{item.desc}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function UploadField({
  id,
  label,
  fileName,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  fileName: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
}) {
  return (
    <div className="pqf-group">
      <p className="pqf-label">{label}</p>
      <label className="pqf-upload">
        <span className="pqf-upload-text">{fileName || placeholder}</span>
        <input
          id={id}
          type="file"
          accept=".zip,.rar,.7z,.gbr,.gbrjob,.odb,.tgz,.xls,.xlsx,.csv,.pdf,.dwg,.dxf"
          onChange={onChange}
        />
      </label>
    </div>
  );
}

function QuantityField({ label, id, name }: { label: string; id: string; name: string }) {
  return (
    <div className="pqf-group">
      <label className="pqf-label" htmlFor={id}>{label}</label>
      <div className="pqf-quantity">
        <input id={id} name={name} type="number" min={1} inputMode="numeric" />
        <span aria-hidden="true">pcs</span>
      </div>
    </div>
  );
}

function YesNo({ question, name }: { question: string; name: string }) {
  return (
    <div className="pqa-switch-item" role="radiogroup" aria-label={question}>
      <p className="pqa-question">{question}</p>
      <div className="pqa-switch-chips">
        {['No', 'Yes'].map((option) => (
          <label className="pqa-mini" key={option}>
            <input type="radio" name={name} value={option} />
            <span className="pqf-radio" aria-hidden="true" />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

const nextSteps = [
  {
    title: 'Project Review',
    text: 'Our team reviews your files, specifications and quotation requirements.',
  },
  {
    title: 'Clarify Missing Details',
    text: 'When information is incomplete or unclear, we reach out to you to verify the necessary information to proceed.',
  },
  {
    title: 'Quotation Preparation',
    text: 'When all the required data is in place, a custom quote is offered and presented to you for review.',
  },
];

export function PcbAssemblyQuoteForm() {
  const [gerberName, setGerberName] = useState('');
  const [bomName, setBomName] = useState('');
  const [supportingName, setSupportingName] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const rows: [string, string][] = [
      ['Phone', get('phone')],
      ['Gerber Files', gerberName],
      ['BOM (Bill of Materials)', bomName],
      ['Supporting Documents', supportingName],
      ['Bare PCB Supply (Gerber & BOM)', get('barePcbGerber')],
      ['Assembly Type (Gerber & BOM)', get('assemblyTypeGerber')],
      ['Assembly Process', get('assemblyProcess')],
      ['Assembly Sides', get('assemblySides')],
      ['Assembly Quantity (Gerber & BOM) (pcs)', get('assemblyQtyGerber')],
      ['Components Requiring Special Handling', get('specialHandling')],
      ['Component Substitutes Allowed', get('substitutes')],
      ['Bare PCB Supply (Project)', get('barePcbProject')],
      ['Assembly Type (Project)', get('assemblyTypeProject')],
      ['Project Description', get('projectDescription')],
      ['Assembly Quantity (Project) (pcs)', get('assemblyQtyProject')],
    ];
    const message = ['PCBA Quote Request', ...rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`)]
      .join('\n')
      .slice(0, 4000);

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
      setStatus(result.message);
      if (res.status === 201) {
        form.reset();
        setGerberName('');
        setBomName('');
        setSupportingName('');
      }
    } catch {
      setStatus('Submission could not be confirmed. Please check your connection.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="pqf-layout" onSubmit={submit}>
      <div className="pqf-col">
        <section className="pqf-card">
          <h2>Have Gerber and BOM Files?</h2>
          <p className="pqf-sub">Upload your files and provide the required project details to request a quote.</p>

          <UploadField
            id="pqa-gerber"
            label="Upload Your Gerber Files"
            fileName={gerberName}
            onChange={(event) => setGerberName(event.target.files?.[0]?.name || '')}
            placeholder="Upload Gerber Files"
          />
          <UploadField
            id="pqa-bom"
            label="Upload Your BOM (Bill of Materials)"
            fileName={bomName}
            onChange={(event) => setBomName(event.target.files?.[0]?.name || '')}
            placeholder="Upload BOM"
          />
          <UploadField
            id="pqa-supporting"
            label="Supporting Documents (Optional supporting information)"
            fileName={supportingName}
            onChange={(event) => setSupportingName(event.target.files?.[0]?.name || '')}
            placeholder="Upload Files"
          />
          <Chips label="Bare PCB Supply" name="barePcbGerber" options={barePcbSupply} />
          <AssemblyTypeField name="assemblyTypeGerber" />
          <Chips label="Assembly Process" name="assemblyProcess" options={assemblyProcess} />
          <Chips label="Assembly Sides" name="assemblySides" options={assemblySides} />
          <QuantityField label="Assembly Quantity" id="pqa-quantity-gerber" name="assemblyQtyGerber" />
          <div className="pqf-group pqa-requirements" role="group" aria-label="Component Requirements">
            <p className="pqf-label">Component Requirements</p>
            <YesNo question="Are any components subject to special handling?" name="specialHandling" />
            <YesNo question="Are component substitutes allowed?" name="substitutes" />
          </div>
        </section>

        <section className="pqf-card pqa-card-plain">
          <h2>Files Not Ready Yet? Tell Us About Your Project</h2>
          <p className="pqf-sub">Share your project requirements to discuss your PCBA needs and next steps.</p>

          <Chips label="Bare PCB Supply" name="barePcbProject" options={barePcbSupply} />
          <AssemblyTypeField name="assemblyTypeProject" />
          <div className="pqf-group">
            <label className="pqf-label pqa-desc-label" htmlFor="pqa-description">Project Description</label>
            <p className="pqa-hint">Tell us about your PCBA project.</p>
            <textarea id="pqa-description" name="projectDescription" maxLength={1500} />
          </div>
          <QuantityField label="Assembly Quantity" id="pqa-quantity-project" name="assemblyQtyProject" />
        </section>
      </div>

      <aside className="pqf-aside">
        <div className="pqf-contact">
          <h2 className="pqf-side-title">Contact Information</h2>
          <label className="pqf-field">
            <span>Full Name</span>
            <input name="fullName" autoComplete="name" maxLength={100} required />
          </label>
          <label className="pqf-field">
            <span>Company Name</span>
            <input name="companyName" autoComplete="organization" maxLength={160} />
          </label>
          <label className="pqf-field">
            <span>Phone</span>
            <input name="phone" autoComplete="tel" maxLength={40} />
          </label>
          <label className="pqf-field">
            <span>Business Email</span>
            <input name="businessEmail" type="email" autoComplete="email" maxLength={254} required />
          </label>
          <button className="pqf-submit" type="submit" disabled={busy}>
            {busy ? 'Sending…' : 'Submit for Quotation'}
          </button>
          <span className="pqf-status" role="status">{status}</span>
        </div>

        <div className="pqf-next">
          <h2 className="pqf-side-title">What Happens Next?</h2>
          <ul>
            {nextSteps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </form>
  );
}
