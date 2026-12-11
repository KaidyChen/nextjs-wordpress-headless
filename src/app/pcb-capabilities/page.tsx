import type { Metadata } from 'next';
import { canonicalUrl, indexable } from '../../lib/site';
import { entryAt, metadata } from '../../lib/wordpress';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-capabilities/';
const quoteHref = '/pcb-manufacturing/#quote';
const imagePath = (name: string) => `/media/2026/12/${name}`;

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt(pagePath);
  if (entry) return metadata(entry);
  return {
    title: 'PCB Capabilities | MOKOPCB',
    description: 'PCB manufacturing specifications, board types, technologies, and production capabilities from MOKOPCB.',
    alternates: { canonical: canonicalUrl(pagePath) },
    robots: { index: indexable, follow: true },
  };
}

function Picture({ name, alt, className }: { name: string; alt: string; className?: string }) {
  return <img className={className} src={imagePath(name)} alt={alt} loading="lazy" />;
}

function CloserIcon({ kind }: { kind: 'traces' | 'layers' | 'acceptance' }) {
  if (kind === 'traces') return <svg aria-hidden="true" viewBox="0 0 32 26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 21.5h7.2l6-8.4 5.3-5" />
    <path d="M2 14.5h6.4l5.2-6.4" />
    <path d="M15.4 17.6l5.4 5.4h8.6" />
    <circle cx="16.4" cy="5.6" r="2.6" />
    <circle cx="25.8" cy="10.6" r="2.6" />
    <circle cx="25.8" cy="22.6" r="2.6" />
  </svg>;
  if (kind === 'layers') return <svg aria-hidden="true" viewBox="0 0 30 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 2.5 27 8.5 15 14.5 3 8.5 15 2.5Z" />
    <path d="M3 14.5l12 6 12-6" />
    <path d="M3 20.5l12 6 12-6" />
    <path d="M15 6.5v20" />
  </svg>;
  return <svg aria-hidden="true" viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="3" width="14" height="23" rx="2" />
    <path d="M5.8 8.4l1.4 1.4 2.6-2.6" />
    <path d="M5.8 14.4l1.4 1.4 2.6-2.6" />
    <path d="M5.8 20.4l1.4 1.4 2.6-2.6" />
    <path d="M20.5 14.5 27 17v4.4c0 4-3 6.2-6.5 7.3-3.5-1.1-6.5-3.3-6.5-7.3V19l4-1.6" />
    <path d="M18.2 23.2l1.8 1.8 3.4-3.4" />
  </svg>;
}

const specGroups: { id: string; title: string; rows: [string, string][] }[] = [
  {
    id: 'board-construction', title: 'Board Construction', rows: [
      ['Layer Count', '2–18 layers'],
      ['PCB Types', 'Rigid, Flexible, Rigid-Flex'],
    ],
  },
  {
    id: 'board-dimensions-thickness', title: 'Board Dimensions & Thickness', rows: [
      ['PCB Thickness', 'Standard: 0.8, 1.0, 1.2, 1.6, 2.0 mm\nSpecial: 0.3, 0.4, 0.6, 2.4, 3.0, 3.2, 5.0 mm'],
      ['PCB Thickness Tolerance', '±0.10–0.25 mm for boards <3.0 mm; ±10% for boards ≥3.0 mm'],
      ['Minimum Board Size', '10 × 10 mm'],
      ['Maximum Board Size', '2-Layer: 570*1200 mm; 4-Layer: 570*850 mm; 6+ Layers: 570*670 mm'],
      ['Board Dimension Tolerance', '±0.2–0.3 mm, depending on board size'],
    ],
  },
  {
    id: 'materials-copper', title: 'Materials & Copper', rows: [
      ['PCB Materials', 'FR-3, FR-4, FR-5, CEM-1, CEM-3, Ceramic,  Aluminum, Copper Base, Rogers, Polyimide'],
      ['Outer Layer Copper Weight', '0.5-5 oz'],
      ['Inner Layer Copper Weight', '0.5-2 oz'],
    ],
  },
  {
    id: 'lines-pads', title: 'Lines & Pads', rows: [
      ['Minimum Line Width', '4 mil'],
      ['Minimum Outer Layer Line Spacing', '4 mil (limit) – 7 mil, depending on base copper thickness and conductor spacing'],
      ['Minimum Inner Layer Line Spacing', '4 mil (limit) – 7 mil, depending on base copper thickness and conductor spacing'],
      ['Minimum BGA Pad Size', '7 mil, subject to BGA pitch and design'],
    ],
  },
  {
    id: 'holes-vias', title: 'Holes & Vias', rows: [
      ['Through-Hole Diameter', 'Standard: 0.3–2.5 mm; Minimum: 0.15 mm'],
      ['Drilled Slot Tolerance', 'Width: ±0.10 mm; Length: ±0.15 mm'],
      ['Milled Slot Tolerance', 'Width: ±0.15 mm; Length: ±0.15 mm'],
      ['Via Copper Thickness (Through-Hole)', 'Average: 25 μm'],
      ['Via Copper Thickness (Blind & Buried)', 'Average: 20 μm'],
    ],
  },
  {
    id: 'finish-marking', title: 'Finish & Marking', rows: [
      ['Gold Finger Gold Plating Thickness', '0.25–1.30 μm'],
      ['Gold Finger Nickel Plating Thickness', '3-5 um'],
      ['Surface Finishes', 'HASL, ENIG, OSP, ENEPIG, Immersion Silver, Immersion Tin'],
      ['Solder Mask', 'Green, Black, White, Red, Yellow, Blue, Purple'],
      ['Silkscreen', 'White, Black'],
      ['Panelization Methods', 'V-Scoring, Tab-Routing'],
    ],
  },
];

const closerCards: { icon: 'traces' | 'layers' | 'acceptance'; title: string; text: string }[] = [
  { icon: 'traces', title: 'Fine Features & Copper Weight', text: 'Check line width, spacing, pads, and copper weight together, especially for fine-feature designs.' },
  { icon: 'layers', title: 'Stackup & Via Structure', text: 'Consider layer count, materials, board thickness, and via structures as part of the complete board construction.' },
  { icon: 'acceptance', title: 'Special Acceptance Requirements', text: 'Define impedance, tolerances, testing, documentation, and other requirements that may affect final acceptance.' },
];

const structureCards = [
  { title: 'Rigid PCB', text: 'Standard rigid boards for general electronic applications.', image: 'Rigid-PCB-2.webp' },
  { title: 'Flexible PCB', text: 'Flexible circuits for space-constrained or bendable applications.', image: 'Flexible-PCB-2.webp' },
  { title: 'Rigid-Flex PCB', text: 'Combines rigid and flexible sections in a single board structure.', image: 'Rigid-Flex-PCB-2.webp' },
  { title: 'Multilayer PCB', text: 'Multiple copper layers for higher circuit density and complex routing.', image: 'Multilayer-PCB-1.webp' },
  { title: 'Double-Sided PCB', text: 'Two copper layers for compact and standard circuit designs.', image: 'Double-Sided-PCB-1.webp' },
];

const techCards = [
  { title: 'HDI PCB', text: 'High density interconnect technology for high density designs.', image: 'HDI-PCB-2.webp' },
  { title: 'High-Frequency & RF PCB', text: 'For high frequency signal transmission and RF applications.', image: 'High-Frequency-RF-PCB-1.webp' },
  { title: 'Metal-Core & Aluminum PCB', text: 'Metal-based structures for enhanced thermal controls.', image: 'Metal-Core-Aluminum-PCB-1.webp' },
  { title: 'Heavy Copper PCB', text: 'Higher copper weights for increased current carrying and thermal requirements.', image: 'Heavy-Copper-PCB-1.webp' },
  { title: 'High-Tg PCB', text: 'Materials with high glass-transition temperature for challenging thermal applications.', image: 'High-Tg-PCB-1.webp' },
];

const productionCards = [
  { title: 'Prototype & Sample', text: 'For design verification, initial builds, and engineering samples.', image: 'Prototype-Sample.webp' },
  { title: 'Low-Volume Production', text: 'For product validation, NPI, and early-stage production.', image: 'Low-Volume-Production.webp' },
  { title: 'High-Volume Production', text: 'For recurring production and larger manufacturing requirements.', image: 'High-Volume-Production.webp' },
];

const faqs = [
  {
    question: 'Can the listed minimum and maximum values be combined in one PCB?',
    answer: 'Not necessarily. The capabilities listed are subject to specific manufacturing conditions and may not be attained together. Final feasibility will rely on overall board construction, such as the number of layers, materials, thickness, weight of copper, stack-up, and feature requirements.',
  },
  {
    question: 'Which specifications may require an engineering review?',
    answer: 'Project-specific engineering review may be required for requirements with fine features, heavy copper, complex stack-up, tight tolerances, controlled impedance, special via constructions, or any other non-standard constructions.',
  },
  {
    question: 'How does copper weight affect minimum track width and spacing?',
    answer: 'Generally, as the weight of copper increases, the track width and spacing will be increased because of etching and manufacturing limitations. The geometry that can be achieved is dependent on copper weight, layer structure, and board construction.',
  },
  {
    question: 'What information should I provide for a PCB quote?',
    answer: 'Provide your Gerber files and required quantity. Any specifications or special requirements not defined in the files should also be included.',
  },
  {
    question: 'What should I do if my requirements fall outside the published range?',
    answer: 'Please provide us with your Gerber documents and project specifications. Requirements outside the published range may be considered for a specific project to see if there is some other material, construction, or manufacturing alternative that will satisfy the requirements.',
  },
  {
    question: "How to verify MOKOPCB's capability for my PCB needs?",
    answer: 'Check the published capabilities and then send your Gerber files for a quote. If there are any special features or requirements in your design that must be further confirmed, they can be discussed as part of the quotation process.',
  },
];

export default function Page() {
  return <div className="project-home cap-page">
    <section className="cap-hero">
      <div className="cap-hero-inner">
        <h1>PCB Capabilities</h1>
        <p>Review PCB specifications and manufacturing options<br /> before requesting a quote.</p>
        <a className="cap-hero-cta" href={quoteHref}>Get a PCB Quote</a>
      </div>
    </section>

    <section className="cap-specs" id="specifications">
      <div className="home-inner">
        <h2>PCB Manufacturing Specifications</h2>
        <div className="cap-specs-grid">
          <aside className="cap-specs-side">
            <p className="cap-specs-side-head">Specifications</p>
            <nav aria-label="Specification categories">
              <div className="cap-specs-chips">
                {specGroups.map(group => <a className="cap-chip" href={`#${group.id}`} key={group.id}>{group.title}</a>)}
              </div>
            </nav>
          </aside>
          <table className="cap-table">
            {specGroups.map(group => <tbody key={group.id} id={group.id}>
              <tr className="cap-head">
                <th scope="col">Parameter</th>
                <th scope="col">Capability</th>
              </tr>
              {group.rows.map(([label, value]) => <tr className="cap-row" key={`${group.id}-${label}`}>
                <td>{label}</td>
                <td>{value}</td>
              </tr>)}
            </tbody>)}
          </table>
        </div>
      </div>
    </section>

    <section className="cap-closer">
      <div className="home-inner">
        <h2>When Specifications Need a Closer Look</h2>
        <p className="cap-sub">Individual specifications do not always tell the full story. Review the requirements that interact with each other before requesting a quote.</p>
        <div className="cap-closer-grid">
          {closerCards.map(card => <article className="cap-closer-card" key={card.title}>
            <span className="cap-closer-icon"><CloserIcon kind={card.icon} /></span>
            <h3>{card.title}</h3>
            <span className="cap-closer-rule" aria-hidden="true" />
            <p>{card.text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="cap-types">
      <div className="home-inner">
        <h2>PCB Types &amp; Technologies</h2>

        <div className="cap-group">
          <div className="cap-group-head"><h3>Board Structure</h3></div>
          <div className="cap-structure-grid">
            {structureCards.slice(0, 3).map(card => <article className="cap-board-card" key={card.title}>
              <Picture name={card.image} alt={card.title} />
              <div className="cap-board-body">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <a className="cap-learn" href="/pcb-manufacturing/">Learn More</a>
              </div>
            </article>)}
          </div>
          <div className="cap-wide-grid">
            {structureCards.slice(3).map(card => <article className="cap-wide-card" key={card.title}>
              <Picture name={card.image} alt={card.title} />
              <div className="cap-wide-body">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <a className="cap-learn" href="/pcb-manufacturing/">Learn More</a>
              </div>
            </article>)}
          </div>
        </div>

        <div className="cap-group">
          <div className="cap-group-head"><h3>Technology &amp; Performance</h3></div>
          <div className="cap-wide-grid cap-tech-grid">
            {techCards.map(card => <article className="cap-wide-card" key={card.title}>
              <Picture name={card.image} alt={card.title} />
              <div className="cap-wide-body">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <a className="cap-learn" href="/pcb-manufacturing/">Learn More</a>
              </div>
            </article>)}
          </div>
        </div>
      </div>
    </section>

    <section className="cap-production">
      <div className="home-inner">
        <h2>Production Capability</h2>
        <p className="cap-sub">Support different production stages, from initial prototypes and samples to low-volume and recurring volume production.</p>
        <div className="cap-production-grid">
          {productionCards.map(card => <article className="cap-production-card" key={card.title}>
            <Picture name={card.image} alt={card.title} />
            <div className="cap-production-body">
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="cap-faq">
      <div className="home-inner">
        <h2>PCB Capabilities FAQs</h2>
        <div className="faq-list cap-faq-list">
          {faqs.map((faq, index) => <details key={faq.question} open={index === 0}>
            <summary>
              {faq.question}
              <svg className="faq-chevron" aria-hidden="true" width="16" height="9" viewBox="0 0 16 9" fill="none">
                <path d="M14.5 7.5 8 1l-6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <p>{faq.answer}</p>
          </details>)}
        </div>
      </div>
    </section>

    <section className="cap-cta">
      <div className="cap-cta-inner">
        <h2>Ready to Manufacture Your PCB?</h2>
        <p>Upload your Gerber files and project requirements to start a PCB quotation. Get a PCB Quote</p>
        <a className="cap-cta-btn" href={quoteHref}>Quote Now</a>
      </div>
    </section>
  </div>;
}
