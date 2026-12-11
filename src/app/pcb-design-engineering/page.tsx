import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, indexable } from '../../lib/site';
import { entryAt, metadata } from '../../lib/wordpress';
import { AssemblyInquiryForm } from '../../components/assembly-inquiry-form';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-design-engineering/';

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt(pagePath);
  if (entry) return metadata(entry);
  return {
    title: 'PCB Design & Engineering Services | MOKOPCB',
    description:
      'Turn design requirements into production-ready boards with schematic design, PCB layout, DFM/DFA review, and manufacturing file preparation.',
    alternates: { canonical: canonicalUrl(pagePath) },
    robots: { index: indexable, follow: true },
  };
}

const haveOptions = [
  {
    title: 'Starting From Scratch',
    image: '/media/2026/12/Starting-From-Scratch.webp',
    description: 'You have product requirements, electrical specifications, or mechanical constraints.',
  },
  {
    title: 'Schematic Ready',
    image: '/media/2026/12/Schematic-Ready.webp',
    description: "Your circuit design is defined and you're ready for PCB layout.",
  },
  {
    title: 'Existing PCB Design',
    image: '/media/2026/12/Existing-PCB-Design.webp',
    description: 'You have an existing PCB design that needs changes, review, or further engineering work.',
  },
  {
    title: 'Production Files Ready',
    image: '/media/2026/12/Production-Files-Ready.webp',
    description: 'You have manufacturing files and need support before fabrication or assembly.',
  },
  {
    title: 'Prototype & Validation',
    image: '/media/2026/12/Prototype-Validation.webp',
    description: 'You have prototype results and need design improvements or a next revision.',
  },
  {
    title: 'Not Sure Where to Start',
    image: '/media/2026/12/Not-Sure-Where-to-Start.webp',
    description: 'You have a project or partial information and need help defining the next step.',
  },
];

const designServices = [
  { title: 'PCB Design Services', items: ['Schematic-to-PCB', 'Multilayer Design', 'Design Optimization'] },
  { title: 'PCB Layout Services', items: ['Placement Optimization', 'Routing', 'High-Speed Layout'] },
  { title: 'DFM Review', items: ['Manufacturing Feasibility', 'Design Verification', 'Production Risk Reduction'] },
  { title: 'DFA Review', items: ['Assembly Feasibility', 'Component Spacing', 'Assembly Risk Reduction'] },
  { title: 'Stackup, Impedance & Signal Integrity', items: ['Stackup Planning', 'Impedance Control', 'Signal Integrity'] },
  { title: 'Manufacturing File Preparation', items: ['Gerber', 'Drill Data', 'Production Documentation'] },
];

const workflowSteps = [
  { title: 'Requirements', items: ['Product requirements', 'Electrical specifications', 'Mechanical constraints'] },
  { title: 'PCB Design & Layout', items: ['Schematic design', 'Component placement', 'Routing', 'Layer planning'] },
  { title: 'Engineering Review', items: ['Electrical', 'Mechanical', 'Design validation'] },
  { title: 'DFM / DFA Review', items: ['Manufacturing constraints', 'Assembly requirements', 'Design optimization'] },
  { title: 'Design Finalization', items: ['Revisions', 'Optimization', 'Production readiness'] },
  { title: 'Production-Ready Design', items: ['Design files', 'Manufacturing outputs', 'Production documentation'] },
];

const receiveRows: [string, string][] = [
  ['Deliverable', 'Typical Contents'],
  ['Native Design Data', 'Schematic · PCB layout · Source design files'],
  ['Fabrication Package', 'Gerber · Drill files · Stackup · Fabrication data'],
  ['Assembly Package', 'BOM · Pick-and-place · Assembly drawings'],
  ['Review Findings', 'DFM / DFA / Technical review findings'],
  ['Technical Decision Notes', 'Key design decisions · Approved changes'],
  ['Release Inventory', 'Final files · Revision information · Release records'],
];

const highlights = [
  {
    title: 'High-Speed Industrial Control Board',
    image: '/media/2026/12/High-Speed-Industrial-Control-Board.webp',
    description:
      'High-speed interfaces, mixed-signal circuits, and reliable power delivery are all features of this multi-layer board intended for industrial control systems.',
    tags: ['Multilayer PCB', 'High-Speed Interfaces', 'Mixed-Signal'],
  },
  {
    title: 'Compact Wearable Medical PCB',
    image: '/media/2026/12/Compact-Wearable-Medical-PCB.webp',
    description:
      'It is a small and versatile PCB for medical wearable devices that can be accommodated in limited space and provides sensing and wireless capabilities.',
    tags: ['Flexible PCB', 'Compact Layout', 'Sensor Integration'],
  },
  {
    title: 'High-Density BGA Communication Board',
    image: '/media/2026/12/High-Density-BGA-Communication-Board.webp',
    description:
      'Careful routing and impedance control make up the high-density PCB that surrounds the BGA components and high-speed interfaces.',
    tags: ['BGA Routing', 'High-Speed Signals', 'Impedance Control'],
  },
];

const nextSteps = [
  {
    num: '01',
    title: 'Bare PCB',
    description: 'Your design is ready for fabrication.',
    cta: 'Prepare a PCB Quote',
    href: '/pcb-quote/',
  },
  {
    num: '02',
    title: 'Assembled PCB',
    description: 'Your design is ready for component assembly.',
    cta: 'Prepare a PCBA Quote',
    href: '/pcb-assembly-quote/',
  },
  {
    num: '03',
    title: 'Engineering Support',
    description: 'Your design still needs engineering review or development.',
    cta: 'Contact Us',
    href: '/contact-us/',
  },
];

const faqs = [
  {
    q: 'What does your PCB design service include?',
    a: 'Our design service includes schematic design, PCB layout, component placement, routing, layer planning, design review, DFM/DFA review, and producing the production-ready design files. The scope can be customized based on the project, ranging from layout support to full layout design and engineering services.',
  },
  {
    q: 'What information do I need to provide for PCB design?',
    a: 'The inputs required are dependent on the work scope of the project. Examples of inputs are: circuit needs, schematic, reference design, component data, board dimensions, layer requirements, interfaces, mechanical constraints, and other electrical/manufacturing needs. Design files may also be given when the project is a revision of the existing layout or design optimization.',
  },
  {
    q: 'Can you work with an existing schematic or PCB layout?',
    a: 'Yes. We can work from existing schematics, PCB layout files, or other available design data. Our engineering scope can include layout development, component placement and routing, design revisions, optimization, and manufacturability review.',
  },
  {
    q: 'Do you offer DFM/DFA review?',
    a: 'Yes. DFM and DFA review can be included as part of the PCB design process. The review takes into account PCB fabrication and assembly specifications such as clearances, routing, drill and pad specifications, component spacing, production constraints, and others. The objective is to detect possible manufacturing or assembly problems prior to the design going into production.',
  },
  {
    q: 'What PCB design tools do you use?',
    a: 'We can work with commonly used PCB design platforms and project file formats. The software supported will be dependent upon the project requirements and the client\'s current design environment. Customers will be able to have their existing schematic or PCB drawings reviewed for engineering prior to development.',
  },
  {
    q: 'What files will be provided at the end of the PCB design?',
    a: 'Final products may range from schematic and PCB source files, Gerber files, ODB++, drill files, fabrication drawings, stack-up information, and all other production information. BOM, pick-and-place data, assembly drawings, and documentation may also be included for projects involving PCB assembly.',
  },
  {
    q: 'Can the completed PCB design be manufactured by MOKOPCB?',
    a: 'Yes. Once the manufacturing data and specifications are finalized and the required design is completed, MOKOPCB can prepare the design for PCB fabrication.',
  },
  {
    q: 'How do you deal with PCB revisions/changes?',
    a: 'Changes in design may be introduced in the development process as the need arises, due to changes in design requirements, component changes, mechanical constraints, or engineering review results. The design is periodically checked and updated in the existing design files prior to the release of the final production package.',
  },
  {
    q: 'Can you optimize an existing PCB design for cost or manufacturability?',
    a: 'Yes. Existing PCB designs may be analyzed for layout efficiency, component placement, routing, fabrication, and assembly. The design can be optimised for manufacturability, ease of manufacture, or project-specific requirements, as appropriate, without altering the intended electrical function.',
  },
  {
    q: 'How long does a PCB design project take?',
    a: 'Project schedule is dependent on board complexity, design scope, the number of layers, component density, interfaces, and engineering reviews required. An alternate revision of the layout might take less time than a new design from schematic to production. The schedule can be reviewed after considering project requirements and available design files.',
  },
];

const posts = [
  {
    title: 'How to Avoid Poor Solder Wetting During PCB Assembly',
    image: '/media/2026/12/PCB-Assembly-Process-SMT-Assembly-.webp',
    excerpt:
      'Solder wetting affects joint reliability, assembly yield, and long-term performance. This guide covers the common causes of poor wetting and how to control them.',
  },
  {
    title: 'Lead-Free vs Leaded Solder: What Changes on the Assembly Line',
    image: '/media/2026/12/Through-Hole-Assembly-1.webp',
    excerpt:
      'Lead-free assembly changes process temperatures, material choices, and inspection criteria. Here is what those differences mean for your next production run.',
  },
  {
    title: 'What Causes Capacitor Cracks and How to Prevent Them',
    image: '/media/2026/12/Electrical-Testing.webp',
    excerpt:
      'Cracked capacitors can pass inspection and still fail in the field. Learn how handling, placement, and reflow profiles contribute to cracking.',
  },
];

function ExternalIcon() {
  return (
    <svg className="pa-ext-icon" width="10.6" height="10.6" viewBox="0 0 11 11" fill="none" aria-hidden="true">
      <path d="M1 10L10 1M10 1H3.5M10 1V7.5" stroke="#717171" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Page() {
  return (
    <div className="project-home pd-page">
      <section className="pa-hero">
        <img
          className="pa-hero-bg"
          src="/media/2026/12/PCB-Design-Engineering-Banner.webp"
          alt="PCB Design &amp; Engineering"
          loading="lazy"
        />
        <div className="pa-hero-inner">
          <h1>PCB Design &amp; Engineering</h1>
          <p>Turn Design Requirements into Production-Ready Boards</p>
          <Link className="pa-hero-btn" href="/pcb-quote/">
            Quote Now
          </Link>
        </div>
      </section>

      <section className="pd-have">
        <h2 className="pa-h2">What Do You Already Have?</h2>
        <div className="pd-have-cards">
          {haveOptions.map((option) => (
            <article className="pd-have-card" key={option.title}>
              <img className="pd-have-media" src={option.image} alt="" loading="lazy" />
              <h3>{option.title}</h3>
              <p>{option.description}</p>
              <Link className="pd-have-btn" href="/contact-us/">
                Contact Us
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="pd-services">
        <h2 className="pa-h2">Our PCB Design &amp; Engineering Services</h2>
        <div className="pd-svc-cards">
          {designServices.map((service) => (
            <article className="pd-svc-card" key={service.title}>
              <h3>{service.title}</h3>
              <span className="pd-svc-rule" aria-hidden="true" />
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="pd-svc-btn" href="/pcb-quote/">
                Explore
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="pd-flow">
        <h2 className="pa-h2">Circuit Board Design Workflow</h2>
        <div className="pd-flow-track">
          <span className="pd-flow-line" aria-hidden="true" />
          {workflowSteps.map((step, index) => (
            <article className="pd-flow-step" key={step.title}>
              <span className="pd-flow-num">{String(index + 1).padStart(2, '0')}</span>
              <span className="pd-flow-dot" aria-hidden="true" />
              <h3>{step.title}</h3>
              <span className="pd-flow-rule" aria-hidden="true" />
              <ul>
                {step.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="pd-tools">
        <div className="pd-tools-inner">
          <div className="pd-tools-copy">
            <h2>PCB Design Tools &amp; Software We Use</h2>
            <p>
              Supporting industry-standard design platforms for schematic capture, PCB layout, design review, and
              production preparation.
            </p>
            <div className="pd-tools-pills">
              {['Altium Designer', 'OrCAD', 'Cadence Allegro', 'KiCad'].map((tool) => (
                <span className="pd-tools-pill" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
          <div className="pd-tools-media">
            <img src="/media/2026/12/PCB-Design-Tools-Software-We-Use.webp" alt="PCB design software" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="pd-receive">
        <h2 className="pa-h2">What Will You Receive?</h2>
        <dl className="pd-recv-table">
          {receiveRows.map(([label, value], index) => (
            <div className={index === 0 ? 'pd-recv-row pd-recv-row--head' : 'pd-recv-row'} key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pd-highlights">
        <h2 className="pa-h2">PCB Design &amp; Layout Project Highlights</h2>
        <div className="pd-hl-cards">
          {highlights.map((item) => (
            <article className="pd-hl-card" key={item.title}>
              <img className="pd-hl-media" src={item.image} alt={item.title} loading="lazy" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className="pd-hl-tags">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="pd-next">
        <h2 className="pa-h2">Move Your Design Toward Production</h2>
        <div className="pd-next-cards">
          {nextSteps.map((step) => (
            <article className="pd-next-card" key={step.num}>
              <span className="pd-next-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <Link className="pd-next-btn" href={step.href}>
                {step.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="pa-faq pd-faq">
        <h2>PCB Design &amp; Engineering FAQs</h2>
        {faqs.map((faq, index) => (
          <details key={faq.q} open={index === 0}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>

      <section className="pa-blog pd-blog">
        <h2>Latest Blog</h2>
        <div className="pa-blog-grid">
          {posts.map((post) => (
            <article className="pa-blog-card" key={post.title}>
              <div className="pa-blog-media">
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>
              <div className="pa-blog-body">
                <h3>{post.title}</h3>
                <span className="pa-blog-rule" aria-hidden="true" />
                <p>{post.excerpt}</p>
                <Link className="pa-read-more" href="/blog/">
                  Read more
                  <ExternalIcon />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="pa-blog-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="pd-contact">
        <h2>Request a Free Quote</h2>
        <AssemblyInquiryForm />
      </section>
    </div>
  );
}
