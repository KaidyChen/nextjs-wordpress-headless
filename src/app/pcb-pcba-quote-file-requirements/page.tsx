import type { Metadata } from 'next';
import { canonicalUrl, indexable } from '../../lib/site';
import { entryAt, metadata } from '../../lib/wordpress';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-pcba-quote-file-requirements/';
const quoteHref = '/pcb-manufacturing/#quote';
const imagePath = (name: string) => `/media/2026/12/${name}`;

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt(pagePath);
  if (entry) return metadata(entry);
  return {
    title: 'PCB & PCBA Quote File Requirements | MOKOPCB',
    description: 'See which files to provide for PCB fabrication and PCB assembly quotations, including Gerber, BOM, pick-and-place, drawings, and test requirements.',
    alternates: { canonical: canonicalUrl(pagePath) },
    robots: { index: indexable, follow: true },
  };
}

function Picture({ name, alt, className }: { name: string; alt: string; className?: string }) {
  return <img className={className} src={imagePath(name)} alt={alt} loading="lazy" />;
}

type TipKind = 'identify' | 'revision' | 'requirements' | 'replacements';

function TipIcon({ kind }: { kind: TipKind }) {
  return (
    <span className="qfr-icon" aria-hidden="true">
      {kind === 'identify' && (
        <svg width="43" height="43" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 10H16.5L21 14.5H36C37.4 14.5 38.5 15.6 38.5 17V33C38.5 34.4 37.4 35.5 36 35.5H7C5.6 35.5 4.5 34.4 4.5 33V12.5C4.5 11.1 5.6 10 7 10Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M21 21H27L34 28L28.5 33.5L21 26V21Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M24.5 25.5999C25.1075 25.5999 25.6 25.1074 25.6 24.4999C25.6 23.8924 25.1075 23.3999 24.5 23.3999C23.8925 23.3999 23.4 23.8924 23.4 24.4999C23.4 25.1074 23.8925 25.5999 24.5 25.5999Z" fill="#1D63E6" />
        </svg>
      )}
      {kind === 'revision' && (
        <svg width="43" height="43" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 38H7C5.9 38 5 37.1 5 36V7C5 5.9 5.9 5 7 5H25L33 13V17" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M25 5V11C25 12.1 25.9 13 27 13H33" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M37 24C35.9656 22.1503 34.3117 20.7249 32.3295 19.9749C30.3474 19.225 28.1642 19.1986 26.1644 19.9003C24.1647 20.6021 22.4768 21.9871 21.398 23.8112C20.3192 25.6354 19.9187 27.7817 20.2671 29.8722C20.6155 31.9626 21.6905 33.8631 23.3026 35.2387C24.9147 36.6144 26.9605 37.3771 29.0798 37.3923C31.199 37.4076 33.2557 36.6746 34.8874 35.3223C36.5192 33.97 37.6214 32.0852 38 30" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M37 18.5V24H31.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M24.5 29L27.5 32L33 26.5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
        </svg>
      )}
      {kind === 'requirements' && (
        <svg width="43" height="43" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M33 19V13L25 5H7C5.9 5 5 5.9 5 7V36C5 37.1 5.9 38 7 38H17M25 5V13H33" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M11 17H23M11 22H19" strokeWidth="1.8" strokeLinecap="round" stroke="#1D63E6" />
          <path d="M29.5 21C34.7 21 38.5 24.7 38.5 29.5C38.5 34.3 34.7 38 29.5 38C27.9 38 26.4 37.6 25.1 36.9L20.5 38L21.8 33.6C20.9 32.4 20.5 31 20.5 29.5C20.5 24.7 24.3 21 29.5 21Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M29.5 25.5V30" strokeWidth="1.8" strokeLinecap="round" stroke="#1D63E6" />
          <path d="M29.5 34.5C30.0523 34.5 30.5 34.0523 30.5 33.5C30.5 32.9477 30.0523 32.5 29.5 32.5C28.9477 32.5 28.5 32.9477 28.5 33.5C28.5 34.0523 28.9477 34.5 29.5 34.5Z" fill="#1D63E6" />
        </svg>
      )}
      {kind === 'replacements' && (
        <svg width="43" height="43" viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 33H8C6.9 33 6 32.1 6 31V7C6 5.9 6.9 5 8 5H23L28 10" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M14 10H28L36 18V36C36 37.1 35.1 38 34 38H14C12.9 38 12 37.1 12 36V12C12 10.9 12.9 10 14 10Z" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M28 10V16C28 17.1 28.9 18 30 18H36" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M18 24H30M27 27L30 24L27 21" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M30 31H18M21 34L18 31L21 28" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
        </svg>
      )}
    </span>
  );
}

const checklistHeaders = ['Document', 'PCB Quote', 'PCBA Quote', 'Purpose'];

type ChecklistRow = { doc: string; pcb: string | null; pcba: string | null; purpose: string };

const checklistRows: ChecklistRow[] = [
  { doc: 'Gerber files', pcb: 'Required', pcba: 'Required', purpose: 'PCB manufacturing data, including for customer-supplied bare boards in a PCBA project.' },
  { doc: 'BOM (Bill of Materials)', pcb: null, pcba: 'Required', purpose: 'Component part numbers, quantities, specifications, and sourcing information.' },
  { doc: 'Fabrication drawing', pcb: 'Recommended', pcba: 'Recommended', purpose: 'Board specifications, dimensions, tolerances, and manufacturing requirements.' },
  { doc: 'Pick-and-Place / CPL file', pcb: null, pcba: 'Recommended', purpose: 'Component reference designators and placement coordinates.' },
  { doc: 'Assembly drawing', pcb: null, pcba: 'Recommended', purpose: 'Component locations, assembly details and instructions.' },
  { doc: 'Additional technical documents', pcb: 'When applicable', pcba: 'When applicable', purpose: 'Special manufacturing or engineering requirements that need clarification.' },
  { doc: 'Test and programming requirements', pcb: null, pcba: 'When applicable', purpose: 'Requested functional testing, programming, and related project instructions.' },
];

const packageCards: { title: string; image: string; alt: string; items: { label: string; desc: string }[] }[] = [
  {
    title: 'PCB Fabrication Files',
    image: 'PCB-Fabrication-Files.webp',
    alt: 'Gerber files and fabrication drawings for a PCB',
    items: [
      { label: 'Gerber Files', desc: 'These are files that are needed for quotation purposes for a PCB. Gerber files contain the manufacturing data needed to define the PCB\u2019s layers, copper, solder mask, silkscreen, and board outline.' },
      { label: 'Fabrication Drawing', desc: 'Used to give further board details, dimensions, tolerances, and manufacturing details.' },
      { label: 'Additional Technical Documents', desc: 'Any documents that have special manufacturing or engineering requirements.' },
    ],
  },
  {
    title: 'PCB Assembly Files',
    image: 'PCB-Assembly-Files.webp',
    alt: 'Pick-and-place and assembly files for a PCBA',
    items: [
      { label: 'Gerber Files', desc: 'The PCB manufacturing data required for the assembly project.' },
      { label: 'BOM (Bill of Materials)', desc: 'Contains part numbers, quantities, specifications, and sourcing information.' },
      { label: 'Pick-and-Place / CPL File', desc: 'Specifies component reference designators and placement coordinates.' },
      { label: 'Assembly Drawing', desc: 'Provides component locations, assembly details, and assembly instructions.' },
      { label: 'Test & Programming Requirements', desc: 'Provides information about functional testing, programming, and other test requirements.' },
    ],
  },
];

const tips: { icon: TipKind; title: string; text: string }[] = [
  { icon: 'identify', title: 'Identify the Project', text: 'Use clear file names that reflect the project and document type/revision.' },
  { icon: 'revision', title: 'Check the Revision', text: 'Make sure the Gerber, BOM, drawings, and supporting files describe the same design revision.' },
  { icon: 'requirements', title: 'Explain Special Requirements', text: 'Identify requirements that are not fully specified in the files, including manufacturing, assembly, testing, or programming details.' },
  { icon: 'replacements', title: 'Identify Replacements', text: 'If you submit a change to a file, you will have to indicate the previous version you are changing and send it to the sales representative responsible for your request.' },
];

const faqs: { question: string; answer: string }[] = [
  {
    question: 'Which files do you need for a quote for a PCB?',
    answer: 'PCB quote needs Gerber files. Alternative forms of manufacturing data are available, such as ODB++ or IPC-2581. When appropriate, fabrication drawings and other technical documents are recommended.',
  },
  {
    question: 'What types of files are needed to get a quote for a PCBA?',
    answer: 'To get a quote for a PCBA, you need to have Gerber files and a BOM (Bill of Materials) ready. Where available, Pick and Place/CPL files, assembly drawings, and test or programming requirements are recommended.',
  },
  {
    question: 'Is it possible to create a quote without using all the necessary files?',
    answer: 'Yes. If you don\'t have all the necessary files, reach out to our team and give us the information that you have. We can assist in determining what needs to be done to get your quote underway.',
  },
  {
    question: 'Should I use an assembly drawing when requesting a quote for a PCBA?',
    answer: 'If it includes content that is not completely specified in the BOM and Pick-and-Place file, such as component placement, assembly instructions, polarity, and other information, it is recommended to use an assembly drawing.',
  },
  {
    question: 'How should I name my files and identify revisions?',
    answer: 'Name files clearly and consistently, including project, document type, and version. Ensure that the files you are submitting for a quotation are the same design revision.',
  },
  {
    question: 'How should I provide special requirements such as impedance or tolerances?',
    answer: 'When possible, add special requirements to the fabrication or assembly documentation. Define requirements (controlled impedance, dimensional tolerances, mechanical constraints, testing, programming requirements).',
  },
];

export default function Page() {
  return (
    <div className="project-home qfr-page">
      <section className="qfr-hero">
        <div className="qfr-hero-inner">
          <h1>PCB &amp; PCBA Quote File Requirements</h1>
          <p>See what to provide for PCB fabrication and PCB assembly quotations.</p>
        </div>
      </section>

      <section className="qfr-checklist">
        <div className="home-inner">
          <h2 className="qfr-h2">Quote File Checklist</h2>
          <p className="qfr-sub">These statuses describe readiness for a formal quotation. You can submit an initial request before all required files are complete.</p>
          <div className="qfr-table-scroll">
            <table className="qfr-table">
              <thead>
                <tr>
                  {checklistHeaders.map((h) => <th key={h} scope="col">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {checklistRows.map((row) => (
                  <tr key={row.doc}>
                    <td className="qfr-doc">{row.doc}</td>
                    <td>{row.pcb ? <span className="qfr-status">{row.pcb}</span> : <span className="qfr-dash" aria-hidden="true" />}</td>
                    <td>{row.pcba ? <span className="qfr-status">{row.pcba}</span> : <span className="qfr-dash" aria-hidden="true" />}</td>
                    <td className="qfr-purpose">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="qfr-package">
        <div className="home-inner">
          <h2 className="qfr-h2">Build a Clear Project Package</h2>
          <div className="qfr-package-grid">
            {packageCards.map((card) => (
              <article className="qfr-package-card" key={card.title}>
                <Picture name={card.image} alt={card.alt} />
                <div className="qfr-package-body">
                  <h3>{card.title}</h3>
                  <span className="qfr-package-rule" aria-hidden="true" />
                  <dl className="qfr-package-list">
                    {card.items.map((item) => (
                      <div key={item.label}>
                        <dt>{item.label}</dt>
                        <dd>{item.desc}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="qfr-consistent">
        <div className="home-inner">
          <h2 className="qfr-h2">Keep the Project Package Consistent</h2>
          <div className="qfr-consistent-grid">
            {tips.map((tip) => (
              <article className="qfr-tip-card" key={tip.title}>
                <TipIcon kind={tip.icon} />
                <div>
                  <h3>{tip.title}</h3>
                  <p>{tip.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="qfr-progress">
            <h3>Files Still in Progress?</h3>
            <p>Select incomplete-file on the corresponding quote form and provide the information that you have. We will look at the information provided, validate any gaps, and collaborate to determine the next steps prior to drafting a formal quotation.</p>
          </div>
        </div>
      </section>

      <section className="qfr-faq">
        <div className="home-inner">
          <h2>Quote File FAQs</h2>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>
                  {faq.question}
                  <svg className="faq-chevron" aria-hidden="true" width="16" height="9" viewBox="0 0 16 9" fill="none">
                    <path d="M14.5 7.5 8 1l-6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
