import type { Metadata } from 'next';
import { canonicalUrl, indexable } from '../../lib/site';
import { entryAt, metadata } from '../../lib/wordpress';
import { MfgQuoteForm } from '../../components/mfg-quote-form';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-manufacturing/';
const imagePath = (name: string) => `/media/2026/12/${name}`;

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt(pagePath);
  if (entry) return metadata(entry);
  return {
    title: 'PCB Manufacturing | MOKOPCB',
    description: 'PCB manufacturing capabilities, materials, stackups, surface finishes, quality inspection, and fabrication process from MOKOPCB.',
    alternates: { canonical: canonicalUrl(pagePath) },
    robots: { index: indexable, follow: true },
  };
}

function Picture({ name, alt, className }: { name: string; alt: string; className?: string }) {
  return <img className={className} src={imagePath(name)} alt={alt} loading="lazy" />;
}

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
    <path d="M2.5 8h10m-3.8-3.8L12.5 8l-3.8 3.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function ArrowCircle({ className }: { className?: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="13" fill="#1677FF" />
    <path d="M8.8 14h10m-4-4 4 4-4 4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function CardArrow() {
  return <svg aria-hidden="true" viewBox="0 0 30 30" fill="none">
    <circle cx="15" cy="15" r="13.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10 15h9m-3.6-3.6L19 15l-3.6 3.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function ExternalIcon() {
  return <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
    <path d="M6.5 3.5h6v6M12.5 3.5 6.4 9.6M3.5 6.2v6.3h6.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function StatIcon({ kind }: { kind: 'award' | 'factory' | 'buildings' | 'shield' }) {
  if (kind === 'award') return <svg className="mfg-stat-icon mfg-stat-icon-award" aria-hidden="true" viewBox="10 6 20 30" fill="none">
    <circle cx="20" cy="16" r="8.5" stroke="#1D63E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m13.5 23.5-2.5 11 9-4.5 9 4.5-2.5-11" stroke="#1D63E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
  if (kind === 'factory') return <svg className="mfg-stat-icon mfg-stat-icon-factory" aria-hidden="true" viewBox="0 0 45 42" fill="none">
    <path d="M1 41V11.5263L17.8421 19.9474V11.5263L34.6842 19.9474V1H43.1053V41H1Z" stroke="#1D63E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.42108 32.5791H9.44213ZM22.0527 32.5791H22.0737ZM34.6842 32.5791H34.7053Z" fill="#000" />
    <path d="M9.42108 32.5791H9.44213M22.0527 32.5791H22.0737M34.6842 32.5791H34.7053" stroke="#1D63E6" strokeWidth="2" strokeLinecap="round" />
  </svg>;
  if (kind === 'buildings') return <svg className="mfg-stat-icon mfg-stat-icon-buildings" aria-hidden="true" viewBox="0 0 54 42" fill="none">
    <path d="M4.99988 41V1H32.9999V41M32.9999 13H48.9999V41M12.9999 9H13.0199M22.9999 9H23.0199M12.9999 19H13.0199M22.9999 19H23.0199M12.9999 29H13.0199M22.9999 29H23.0199M40.9999 23H41.0199M40.9999 33H41.0199" stroke="#1D63E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M1 41H53" stroke="#1D63E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
  return <svg className="mfg-stat-icon mfg-stat-icon-shield" aria-hidden="true" viewBox="0 0 42 50" fill="none">
    <path d="M21 1L41 9V23C41 35 32.6 43.6 21 49C9.4 43.6 1 35 1 23V9L21 1Z" stroke="#1D63E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 25L18 31L30 19" stroke="#1D63E6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

const paths = [
  { image: 'PCB-Path-I-am-validating-a-new-design.webp', title: "I'm validating a new design", points: ['Small Batch', 'DFM Feedback'], action: 'Explore Prototype Options' },
  { image: 'PCB-Path-I-need-a-reliable-production-partner.webp', title: 'I need a reliable production partner', points: ['Mass Production', 'Repeat Order'], action: 'Get a Production Quote' },
  { image: 'PCB-Path-My-design-is-still-being-finalized.webp', title: 'My design is still being finalized', points: ['DFM Review', 'Engineering Design Support'], action: 'Get Engineering Support' },
];

const capabilities: [string, string][] = [
  ['PCB Layers', 'Up to 18 layers'],
  ['PCB Thickness', '0.3–5.0 mm'],
  ['Minimum Line Width', '4 mil'],
  ['Minimum Hole Size', '0.15 mm'],
  ['Minimum Board Size', '10 × 10 mm'],
  ['Maximum Board Size', '2-layer: 570 × 1200 mm; 4-layer: 570 × 850 mm; 6+ layers: 570 × 670 mm'],
  ['Min. BGA Pad Size', '7mil'],
  ['Outer Layer Copper Thickness', '0.5-5 oz'],
  ['Inner Layer Copper Thickness', '0.5-2 oz'],
  ['Gold Finger Gold Plating Thickness', '0.25-1.3 um'],
  ['Gold Finger Nickel Plating Thickness', '3-5 um'],
];

const pcbTypes: { title: string; image: string }[] = [
  { title: 'Rigid PCB', image: 'Rigid-PCB-1.webp' },
  { title: 'Flexible PCB', image: 'Flexible-PCB-1.webp' },
  { title: 'Rigid-Flex PCB', image: 'Rigid-Flex-PCB-1.webp' },
  { title: 'Multilayer PCB', image: 'Multilayer-PCB.webp' },
  { title: 'HDI PCB', image: 'HDI-PCB-1.webp' },
  { title: 'High-Frequency & RF PCB', image: 'High-Frequency-RF-PCB.webp' },
  { title: 'Metal-Core & Aluminum PCB', image: 'Metal-Core-Aluminum-PCB.webp' },
  { title: 'Heavy Copper PCB', image: 'Heavy-Copper-PCB.webp' },
  { title: 'High-Tg PCB', image: 'High-Tg-PCB.webp' },
  { title: 'Double-Sided PCB', image: 'Double-Sided-PCB.webp' },
];

const decisions = [
  { number: '01', title: 'PCB Materials', detail: 'FR-4 · High-Tg FR-4 · Rogers · Aluminum · CEM-1 · CEM-3', action: 'Explore Materials' },
  { number: '02', title: 'PCB Surface Finishes', detail: 'HASL · ENIG · OSP · Immersion Silver · Immersion Tin', action: 'Explore Surface Finishes' },
  { number: '03', title: 'PCB Via Technologies', detail: 'Through-Hole · Blind Via · Buried Via · Microvia · Stacked Via · Staggered Via · Via-in-Pad', action: 'Explore Via Technologies' },
  { number: '04', title: 'PCB Stackup & Impedance', detail: '2-Layer · 4-Layer · 6-Layer · 8-Layer · Multilayer · Controlled Impedance · Signal / Power / Ground Layers', action: 'Explore Stackup & Impedance' },
  { number: '05', title: 'Panelization & Mechanical Processing', detail: 'Single Board · Array Panel · V-Cut · Tab-Routing · Breakaway', action: 'Explore Panelization' },
];

const quality: { title: string; sub?: string; image: string }[] = [
  { title: 'Visual Inspection', image: 'Visual-Inspection.webp' },
  { title: 'AOI', sub: '(Automated Optical Inspection)', image: 'AOI-Automated-Optical-Inspection.webp' },
  { title: 'Flying Probe Testing', image: 'Flying-Probe-Testing.webp' },
  { title: 'X-Ray Inspection', image: 'X-Ray-Inspection.webp' },
  { title: 'Electrical Testing', image: 'Electrical-Testing.webp' },
];

const processSteps = [
  { number: '01', title: 'Design & File Review', image: 'Design-File-Review.webp' },
  { number: '02', title: 'Material Preparation', image: 'Material-Preparation.webp' },
  { number: '03', title: 'Inner Layer Fabrication', image: 'Inner-Layer-Fabrication.webp' },
  { number: '04', title: 'Lamination', image: 'Lamination.webp' },
  { number: '08', title: 'Final Inspection & Shipping', image: 'Final-Inspection-Shipping.webp' },
  { number: '07', title: 'Solder Mask & Surface Finish', image: 'Solder-Mask-Surface-Finish.webp' },
  { number: '06', title: 'Outer Layer Fabrication', image: 'Outer-Layer-Fabrication.webp' },
  { number: '05', title: 'Drilling & Plating', image: 'Drilling-Plating.webp' },
];

const gallery = [
  ['Inside-MOKOPCB-Manufacturing-MOKOPCB-Fatory.webp', 'MOKOPCB factory building'],
  ['Inside-MOKOPCB-Manufacturing-Production-line.webp', 'MOKOPCB production line'],
  ['Inside-MOKOPCB-Manufacturing-Testing.webp', 'PCB testing at MOKOPCB'],
  ['Inside-MOKOPCB-Manufacturing-Machine.webp', 'MOKOPCB manufacturing equipment'],
];

const stats: { kind: 'award' | 'factory' | 'buildings' | 'shield'; value: string; suffix?: string; label: string }[] = [
  { kind: 'award', value: '20', suffix: '+', label: 'Years of Experience' },
  { kind: 'factory', value: '2', label: 'Manufacturing Facilities' },
  { kind: 'buildings', value: '29,500', suffix: 'm²', label: 'Production Area' },
  { kind: 'shield', value: '99.6%', label: 'First-Pass Yield' },
];

const reviews = [
  {
    image: 'James-Anderson-Purchasing-Manager-Electronics-Industry.webp',
    name: 'James Anderson',
    role: 'Purchasing Manager, Electronics Industry',
    quote: 'MOKOPCB has consistently been a reliable supplier for our projects with PCB products. Quality has been the same, communication has been efficient, and orders have been delivered according to our requirements. The quotation-to-delivery process has been made easy by their team.',
  },
  {
    image: 'Robert-Wilson-Engineering-Manager-Industrial-Electronics.webp',
    name: 'Robert Wilson',
    role: 'Engineering Manager, Industrial Electronics',
    quote: 'The engineering team has been very responsive in the manufacturing process. They could see what was needed for our PCB, respond to technical queries, and offer practical solutions where appropriate. The overall quality and support of the engineering team have been very reliable.',
  },
  {
    image: 'Will-Parker-Procurement-Specialist-Consumer-Electronics.webp',
    name: 'Will Parker',
    role: 'Procurement Specialist, Consumer Electronics',
    quote: 'We appreciate them for the quality of their PCBs, their timeliness, and their professional service. They have helped us through prototype orders right into production and assisted with various PCB needs as we continue to develop our projects.',
  },
];

const faqs = [
  {
    question: 'How is PCB manufacturing different from PCB assembly?',
    answer: 'PCB manufacturing, or PCB fabrication, is the process of producing the bare PCB from design data like the Gerber file. It includes the imaging, etching, drilling, plating, solder mask, surface finishing, and routing processes. PCBA is the next step in which the components are assembled and soldered onto the bare board by various methods, including SMT and THT.',
  },
  {
    question: 'Which PCB manufacturing option is right for my project?',
    answer: 'The final choice of the PCB manufacturing method is based primarily on the order size and project status. We are able to support prototypes, small-batch production, and mass production, with flexible manufacturing solutions throughout the initial development to high-volume production.',
  },
  {
    question: 'Which types of PCBs can be made?',
    answer: 'There are a variety of PCB types that can be produced, such as single-sided, double-sided, multilayer, HDI, flexible, rigid-flex, and other custom-designed PCBs for various design and application needs.',
  },
  {
    question: 'What PCB materials are supported?',
    answer: 'The type of PCB materials used varies from FR-4 to Rogers, CEM-1 to CEM-3, and even aluminum-based, depending on the requirements for electrical, thermal, and mechanical properties of the project.',
  },
  {
    question: 'Which PCB specifications can be tailored?',
    answer: 'PCB specifications such as layer count, board thickness, copper weight, dimensions, surface finish, and other manufacturing requirements can be customized according to project needs.',
  },
  {
    question: 'What is the impact of PCB materials and stackup on manufacturing?',
    answer: 'Electrical performance, thermal behavior, and manufacturability are impacted by PCB material and stackup. The right combination can help ensure the PCB performs to its specifications yet is appropriate for dependable and proficient manufacture.',
  },
  {
    question: 'What documents are required for a PCB manufacturing quote?',
    answer: 'Usually, a complete Gerber file is necessary for a PCB manufacturing quote. Other files may be required depending on the project, including a drill file, stackup information, manufacturing drawing, impedance requirements, material specifications, and special manufacturing notes.',
  },
  {
    question: 'What surface finishes can be used?',
    answer: 'The common surface finishes are ENIG, HASL, OSP, Immersion Silver, or Immersion Tin. Depending on the PCB design, application, and production needs, each has its advantages for solderability, surface flatness, durability, and cost.',
  },
  {
    question: 'How is PCB quality ensured?',
    answer: 'Inspection and testing, such as AOI, electrical, flying probe, X-ray, and visual inspection, are used to control PCB quality throughout the manufacturing process.',
  },
  {
    question: 'What is the typical PCB manufacturing lead time?',
    answer: 'Most standard PCB orders can be shipped within 3-5 business days, and quick-turn projects can be done in as little as 24 hours for selected projects. Actual lead time varies according to PCB specification, quantity, and production requirements.Standard lead time is typically 3–5 working days for many PCB orders, with quick-turn options available. Actual lead time depends on layer count, material availability, surface finish, quantity, and any special inspection or impedance requirements.',
  },
  {
    question: 'What is the minimum quantity that can be ordered for PCB manufacturing?',
    answer: 'Order quantities are flexible, ranging from prototypes and small batches to large-scale production to suit various project requirements. Reach out to our team to ensure that the right production option is used for your project.Prototype and small-batch quantities are accepted, and most PCB projects do not require a minimum order quantity. Quantity pricing becomes more favorable as volumes increase.',
  },
  {
    question: 'Should a prototype use the same requirements as a recurring build?',
    answer: 'Not always. Prototype builds tend to concentrate on the process of design validation and may emphasize speed, flexibility, and cost. The process stability, material consistency, panelization, yield, and long-term supply of the recurring build will need to be given more attention.A prototype should use requirements that reflect the final build wherever possible — material, stackup, finish, and tolerances — so that the prototype validates the same process. If the design is expected to change, the prototype can use a simplified stackup, but critical parameters should be agreed with engineering before production.',
  },
];

const posts = [
  {
    title: 'How to Avoid Poor Solder Wetting in PCB Soldering',
    excerpt: 'One weak solder joint can kill an entire production run. Poor solder wetting is one of the most common issues in the soldering process, which',
    image: '45.webp',
  },
  {
    title: 'Lead Solder vs Lead-Free Solder',
    excerpt: 'Lead solder has been the mainstream choice in PCB manufacturing for the past few decades due to its economical and low melting point. However, with',
    image: '46.webp',
  },
  {
    title: 'How to Discharge Capacitors Safely',
    excerpt: 'PCB capacitors are critical passive components that are frequently utilized in different circuits. Its function is similar to a battery, but it has a limited electrical energy',
    image: '47.webp',
  },
];

export default function Page() {
  return <div className="project-home mfg-page">
    <section className="mfg-hero">
      <div className="mfg-hero-inner">
        <h1>PCB Manufacturing</h1>
        <p>Turn Design Requirements into Production-Ready Boards</p>
        <a className="mfg-hero-cta" href="#quote">Quote Now</a>
      </div>
    </section>

    <section className="mfg-paths">
      <div className="home-inner">
        <h2>Choose the Right Path for Your Project</h2>
        <p className="mfg-section-sub">Tell us where your project stands, and we&apos;ll guide you to the right next step</p>
        <div className="mfg-path-grid">
          {paths.map(item => <article className="mfg-path-card" key={item.title}>
            <Picture className="mfg-path-image" name={item.image} alt={item.title} />
            <div className="mfg-path-body">
              <h3>{item.title}</h3>
              <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
              <a className="mfg-path-action" href="#quote">{item.action}</a>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="mfg-intro">
      <div className="home-inner mfg-intro-layout">
        <Picture className="mfg-intro-image" name="What-Goes-Into-a-PCB-Manufacturing-Project-for-MOKOPCB.webp" alt="PCB manufacturing project review" />
        <div className="mfg-intro-copy">
          <h2>What Goes Into a <br />PCB Manufacturing Project?</h2>
          <p>PCB manufacturing involves more than turning design files into a bare board. Construction, materials, stackup, vias, surface finish, revision, and acceptance requirements all need to be clearly defined. MOKOPCB helps turn these requirements into manufacturable, reliable PCBs. We have been producing circuit boards for more than 20 years and are able to provide a wide variety of custom PCBs to fit your project needs.</p>
          <a className="btn btn-blue mfg-intro-action" href="#quote">Start a PCB Quote</a>
        </div>
      </div>
    </section>

    <section className="mfg-capabilities" id="capabilities">
      <div className="home-inner">
        <h2>PCB Manufacturing Capabilities</h2>
        <dl className="mfg-cap-table">
          {capabilities.map(([label, value]) => <div className="mfg-cap-row" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>)}
        </dl>
        <div className="mfg-center"><a className="btn btn-blue mfg-btn-lg" href="#quote">Explore Our PCB Capabilities</a></div>
      </div>
    </section>

    <section className="mfg-types">
      <div className="home-inner">
        <h2>What Types of PCBs Does MOKOPCB Produce?</h2>
        <div className="mfg-type-grid">
          {pcbTypes.map(item => <article className="mfg-type-card" key={item.title}>
            <Picture className="mfg-type-image" name={item.image} alt={item.title} />
            <div className="mfg-type-body">
              <h3>{item.title}</h3>
              <span className="mfg-type-rule" aria-hidden="true" />
              <a className="mfg-type-link" href="#quote">Quote Now <ArrowIcon /></a>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="mfg-decisions">
      <div className="home-inner">
        <h2>What Technical Decisions Shape the Build?</h2>
        <div className="mfg-decision-panel">
          {decisions.map(item => <div className="mfg-decision-row" key={item.number}>
            <span className="mfg-decision-number">{item.number}</span>
            <div className="mfg-decision-copy">
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
            <a className="mfg-decision-link" href="#capabilities">{item.action}<ArrowCircle /></a>
          </div>)}
        </div>
      </div>
    </section>

    <section className="mfg-quality" id="quality">
      <div className="home-inner">
        <h2>PCB Quality &amp; Inspection</h2>
        <div className="mfg-quality-grid">
          {quality.map(item => <figure className="mfg-quality-item" key={item.title}>
            <Picture name={item.image} alt={item.sub ? `${item.title} ${item.sub}` : item.title} />
            <figcaption>
              {item.title}
              {item.sub && <><br />{item.sub}</>}
            </figcaption>
          </figure>)}
        </div>
        <div className="mfg-center"><a className="btn btn-blue mfg-btn-lg" href="#quote">Explore Our Quality Control</a></div>
      </div>
    </section>

    <section className="mfg-process" id="process">
      <div className="home-inner">
        <h2>PCB Fabrication Process</h2>
        <div className="mfg-process-grid">
          {processSteps.map(item => <div className="mfg-process-cell" key={item.number}>
            <article className="mfg-process-card">
              <Picture name={item.image} alt={item.title} />
              <div className="mfg-process-overlay">
                <span className="mfg-process-number">{item.number}</span>
                <h3>{item.title}</h3>
              </div>
            </article>
            <span className="mfg-process-arrow"><CardArrow /></span>
          </div>)}
        </div>
      </div>
    </section>

    <section className="mfg-inside" id="inside">
      <div className="home-inner">
        <h2>Inside MOKOPCB Manufacturing</h2>
        <p className="mfg-section-sub">A closer look at our facilities, production lines, and equipment</p>
        <div className="mfg-gallery">
          {gallery.map(([name, alt]) => <Picture key={name} name={name} alt={alt} />)}
        </div>
        <div className="mfg-stats">
          {stats.map(stat => <div className="mfg-stat" key={stat.label}>
            <StatIcon kind={stat.kind} />
            <div>
              <strong>{stat.value}{stat.suffix && <sup>{stat.suffix}</sup>}</strong>
              <span>{stat.label}</span>
            </div>
          </div>)}
        </div>
      </div>
    </section>

    <section className="mfg-reviews">
      <div className="home-inner">
        <h2>What Our Customers Say</h2>
        <div className="mfg-review-grid">
          {reviews.map(item => <article className="mfg-review-card" key={item.name}>
            <Picture className="mfg-review-photo" name={item.image} alt={item.name} />
            <p>{item.quote}</p>
            <strong>{item.name}</strong>
            <span>{item.role}</span>
          </article>)}
        </div>
      </div>
    </section>

    <section className="mfg-faq">
      <div className="home-inner">
        <h2>PCB Fabrication FAQs</h2>
        <div className="faq-list mfg-faq-list">
          {faqs.map((faq, index) => <details key={faq.question} open={index === 0}>
            <summary>
              {faq.question}
              <svg className="faq-chevron" aria-hidden="true" width="19" height="11" viewBox="0 0 19 11" fill="none">
                <path d="M17.3334 9.3335L9.33337 1.3335L1.33337 9.3335" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <p>{faq.answer}</p>
          </details>)}
        </div>
      </div>
    </section>

    <section className="mfg-blog">
      <div className="home-inner">
        <h2>Latest Blog</h2>
        <div className="mfg-blog-grid">
          {posts.map(post => <article className="mfg-blog-card" key={post.title}>
            <a className="mfg-blog-image" href="/blog/" aria-label={post.title}>
              <Picture name={post.image} alt={post.title} />
            </a>
            <div className="mfg-blog-body">
              <h3><a href="/blog/">{post.title}</a></h3>
              <p>{post.excerpt}</p>
              <a className="mfg-blog-more" href="/blog/">Read more <ExternalIcon /></a>
            </div>
          </article>)}
        </div>
        <div className="mfg-blog-dots" aria-hidden="true"><span className="is-active" /><span /><span /></div>
      </div>
    </section>

    <section className="mfg-quote" id="quote">
      <div className="home-inner">
        <h2>Request a Free Quote</h2>
        <MfgQuoteForm />
      </div>
    </section>
  </div>;
}
