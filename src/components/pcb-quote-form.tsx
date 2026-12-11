'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';

const specialRequirements = [
  'Impedance Control',
  'Blind & Buried Vias',
  'Via-in-Pad',
  'Controlled-Depth Routing',
  'Edge Plating',
  'Gold Fingers',
  'Castellated Holes',
  'None',
];

const pcbTypes = ['Rigid PCB', 'Flex PCB', 'Rigid-Flex PCB', 'Other (Please Specify)'];
const layerCounts = [
  '1 Layer', '2 Layers', '4 Layers', '6 Layers', '8 Layers', '10 Layers',
  '12 Layers', '14 Layers', '16 Layers', '18 Layers', 'Other (Please Specify)',
];
const thicknesses = [
  '0.6mm', '0.8mm', '1.0mm', '1.2mm', '1.6mm', '2.0mm',
  '2.4mm', '3.0mm', '3.2mm', 'Other (Please Specify)',
];
const copperWeights = [
  '0.5 oz', '1 oz', '2 oz', '3 oz', '4 oz', '5 oz', 'Other (Please Specify)',
];
const materials = [
  'FR-4', 'High-Tg FR-4', 'Aluminum', 'Rogers', 'Polyimide', 'Copper Base',
  'Other (Please Specify)',
];
const surfaceFinishes = [
  'HASL', 'ENIG', 'ENEPIG', 'OSP', 'Immersion Silver', 'Immersion Tin',
  'Other (Please Specify)',
];
const solderMasks = ['Green', 'Blue', 'Black', 'Red', 'Yellow', 'White', 'Other (Please Specify)'];
const silkscreens = ['White', 'Black', 'Other (Please Specify)'];
const panelization = ['Single PCB', 'Panelized', 'Other (Please Specify)'];

function Chips({
  label,
  name,
  options,
  layout,
  wideLast = false,
}: {
  label: string;
  name: string;
  options: string[];
  layout: 'six' | 'three' | 'types' | 'panel';
  wideLast?: boolean;
}) {
  return (
    <div className="pqf-group" role="radiogroup" aria-label={label}>
      <p className="pqf-label">{label}</p>
      <div className={`pqf-chips pqf-chips--${layout}`}>
        {options.map((option) => {
          const wide = wideLast && option === 'Other (Please Specify)';
          return (
            <label className={`pqf-chip${wide ? ' pqf-chip--wide' : ''}`} key={option}>
              <input type="radio" name={name} value={option} />
              <span className="pqf-radio" aria-hidden="true" />
              <span className="pqf-chip-text">{option}</span>
            </label>
          );
        })}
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

function QuantityField({ id, name }: { id: string; name: string }) {
  return (
    <div className="pqf-group">
      <label className="pqf-label" htmlFor={id}>Quantity</label>
      <div className="pqf-quantity">
        <input id={id} name={name} type="number" min={1} inputMode="numeric" />
        <span aria-hidden="true">pcs</span>
      </div>
    </div>
  );
}

function BoardDimensions() {
  return (
    <div className="pqf-group">
      <p className="pqf-label">Board Dimensions</p>
      <div className="pqf-dims">
        <div className="pqf-dims-field">
          <span>Length (mm)</span>
          <input name="length" type="number" min={0} step="0.1" inputMode="decimal" aria-label="Length (mm)" />
        </div>
        <span className="pqf-dims-x" aria-hidden="true">x</span>
        <div className="pqf-dims-field">
          <span>Width (mm)</span>
          <input name="width" type="number" min={0} step="0.1" inputMode="decimal" aria-label="Width (mm)" />
        </div>
      </div>
    </div>
  );
}

function SpecificationFields({ suffix }: { suffix: string }) {
  return (
    <>
      <Chips label="PCB Type" name={`pcbType${suffix}`} options={pcbTypes} layout="types" />
      <Chips label="Layer Count" name={`layers${suffix}`} options={layerCounts} layout="six" wideLast />
      <BoardDimensions />
      <Chips label="Panelization" name={`panelization${suffix}`} options={panelization} layout="panel" />
      <Chips label="Board Thickness" name={`thickness${suffix}`} options={thicknesses} layout="six" wideLast />
      <Chips label="Copper Weight" name={`copper${suffix}`} options={copperWeights} layout="six" wideLast />
      <Chips label="PCB Material" name={`material${suffix}`} options={materials} layout="six" wideLast />
      <Chips label="Surface Finish" name={`finish${suffix}`} options={surfaceFinishes} layout="six" wideLast />
      <Chips label="Solder Mask" name={`mask${suffix}`} options={solderMasks} layout="six" wideLast />
      <Chips label="Silkscreen" name={`silkscreen${suffix}`} options={silkscreens} layout="panel" />
      <Chips
        label="Special Requirements"
        name={`specialRequirements${suffix}`}
        options={specialRequirements}
        layout="three"
      />
      <div className="pqf-group">
        <label className="pqf-label" htmlFor={`requirements${suffix}`}>
          Other Special Requirements (Please specify any additional requirements.)
        </label>
        <textarea id={`requirements${suffix}`} name={`requirements${suffix}`} maxLength={1500} />
      </div>
    </>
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

export function PcbQuoteForm() {
  const [gerberName, setGerberName] = useState('');
  const [supportingName, setSupportingName] = useState('');
  const [projectName, setProjectName] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const length = get('length');
    const width = get('width');
    const rows: [string, string][] = [
      ['Phone', get('phone')],
      ['Have Gerber Files — Quantity (pcs)', get('quantityGerber')],
      ['Gerber Files', gerberName],
      ['Supporting Documents', supportingName],
      ['Special Requirements (Gerber)', get('specialRequirementsGerber')],
      ['Other Special Requirements (Gerber)', get('requirementsGerber')],
      ['PCB Type', get('pcbTypeProject')],
      ['Layer Count', get('layersProject')],
      ['Board Dimensions', length && width ? `${length} x ${width} mm` : ''],
      ['Panelization', get('panelizationProject')],
      ['Board Thickness', get('thicknessProject')],
      ['Copper Weight', get('copperProject')],
      ['PCB Material', get('materialProject')],
      ['Surface Finish', get('finishProject')],
      ['Solder Mask', get('maskProject')],
      ['Silkscreen', get('silkscreenProject')],
      ['Special Requirements', get('specialRequirementsProject')],
      ['Other Special Requirements', get('requirementsProject')],
      ['Project Quantity (pcs)', get('quantityProject')],
      ['Available Project Files', projectName],
    ];
    const message = ['PCB Quote Request', ...rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`)]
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
        setSupportingName('');
        setProjectName('');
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
          <h2>Have Gerber Files?</h2>
          <p className="pqf-sub">Upload your Gerber files and provide the required project details to request a quote.</p>

          <UploadField
            id="pqf-gerber"
            label="Upload Your Gerber Files (Required for a formal quote)"
            fileName={gerberName}
            onChange={(event) => setGerberName(event.target.files?.[0]?.name || '')}
            placeholder="Upload Gerber Files"
          />
          <UploadField
            id="pqf-supporting"
            label="Supporting Documents (Optional supporting information)"
            fileName={supportingName}
            onChange={(event) => setSupportingName(event.target.files?.[0]?.name || '')}
            placeholder="Upload Files"
          />
          <Chips
            label="Special Requirements"
            name="specialRequirementsGerber"
            options={specialRequirements}
            layout="three"
          />
          <div className="pqf-group">
            <label className="pqf-label" htmlFor="pqf-requirements-gerber">
              Other Special Requirements (Please specify any additional requirements.)
            </label>
            <textarea id="pqf-requirements-gerber" name="requirementsGerber" maxLength={1500} />
          </div>
          <QuantityField id="pqf-quantity-gerber" name="quantityGerber" />
        </section>

        <section className="pqf-card pqf-card--plain">
          <h2>No Gerber Files?</h2>
          <p className="pqf-sub">Simply select the options below to provide your project details.</p>

          <SpecificationFields suffix="Project" />
          <QuantityField id="pqf-quantity-project" name="quantityProject" />
          <UploadField
            id="pqf-project-files"
            label="Available Project Files (Optional supporting information)"
            fileName={projectName}
            onChange={(event) => setProjectName(event.target.files?.[0]?.name || '')}
            placeholder="Upload Files"
          />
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
