import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, indexable } from '../../lib/site';
import { entryAt, metadata } from '../../lib/wordpress';
import { AssemblyInquiryForm } from '../../components/assembly-inquiry-form';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-assembly/';

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt(pagePath);
  if (entry) return metadata(entry);
  return {
    title: 'PCB Assembly Services | MOKOPCB',
    description:
      'Turn PCB and component data into a production-ready PCBA with turnkey, partial turnkey, and consigned PCB assembly services.',
    alternates: { canonical: canonicalUrl(pagePath) },
    robots: { index: indexable, follow: true },
  };
}

const quoteOptions = [
  {
    title: 'Turnkey PCB Assembly',
    image: '/media/2026/12/Turnkey-PCB-Assembly-1.webp',
    description: 'MOKOPCB manages component sourcing and assembly.',
  },
  {
    title: 'Partial Turnkey PCB Assembly',
    image: '/media/2026/12/Partial-Turnkey-PCB-Assembly.webp',
    description: 'You provide selected components while MOKOPCB manages the remaining materials and assembly.',
  },
  {
    title: 'Consigned PCB Assembly',
    image: '/media/2026/12/Consigned-PCB-Assembly-1.webp',
    description: 'You provide the components and MOKOPCB handles board assembly.',
  },
];

const coreServices = [
  {
    title: 'Turnkey\nPCB Assembly',
    image: '/media/2026/12/Turnkey-PCB-Assembly-Services.webp',
    items: ['PCB Fabrication', 'Component Sourcing', 'Full Assembly', 'Testing'],
  },
  {
    title: 'Prototype\nPCB Assembly',
    image: '/media/2026/12/Prototype-PCB-Assembly-1.webp',
    items: ['Fast Prototypes', 'Small Batches', 'Design Validation'],
  },
  {
    title: 'Quick-Turn\nPCB Assembly',
    image: '/media/2026/12/Quick-Turn-PCB-Assembly.webp',
    items: ['Fast Lead Times', 'Rapid Production', 'Time-Critical Projects'],
  },
  {
    title: 'Low-Volume &\nHigh-Mix PCBA',
    image: '/media/2026/12/Low-Volume-High-Mix-PCBA.webp',
    items: ['Low Volume', 'High Product Mix', 'Flexible Production'],
  },
  {
    title: 'New Product Introduction\n(NPI) Services',
    image: '/media/2026/12/New-Product-Introductio-NPI-Services.webp',
    items: ['Engineering Support', 'Prototype Build', 'Production Scale-Up'],
  },
];

const supportingServices = [
  {
    title: 'Component Sourcing',
    image: '/media/2026/12/Component-Sourcing.webp',
    items: ['BOM Review', 'Parts Availability', 'Alternative Sourcing'],
  },
  {
    title: 'Conformal Coating',
    image: '/media/2026/12/Conformal-Coating.webp',
    items: ['Moisture Protection', 'Chemical Resistance', 'Environmental Protection'],
  },
  {
    title: 'Box-Build Assembly',
    image: '/media/2026/12/Box-Build-Assembly.webp',
    items: ['Enclosure Integration', 'Wiring', 'Mechanical Assembly', 'Final Integration'],
  },
];

const technologies = [
  {
    title: 'SMT\nAssembly',
    image: '/media/2026/12/SMT-Assembly-1.webp',
    items: ['Surface-Mount Technology', 'Automated Placement', 'Fine-Pitch Components'],
  },
  {
    title: 'Through-Hole\nAssembly',
    image: '/media/2026/12/Through-Hole-Assembly-1.webp',
    items: ['Through-Hole Technology', 'THT Components', 'Wave / Selective Soldering'],
  },
  {
    title: 'Mixed-Technology\nAssembly',
    image: '/media/2026/12/Mixed-Technology-Assembly.webp',
    items: ['SMT + Through-Hole', 'Mixed Components', 'Flexible Assembly'],
  },
  {
    title: 'BGA\nAssembly',
    image: '/media/2026/12/BGA-Assembly-1.webp',
    items: ['Fine-Pitch BGA', 'Precision Placement', 'X-Ray Inspection'],
  },
  {
    title: 'Flex PCB\nAssembly',
    image: '/media/2026/12/Flex-PCB-Assembly.webp',
    items: ['Flexible Circuit Assembly', 'Fine-Pitch Components', 'Precision Placement'],
  },
];

const capabilities = [
  ['Assembly Supply Models', 'Full Turnkey · Partial Turnkey · Consigned'],
  ['Assembly Technologies', 'SMT · Through-Hole · Mixed Technology'],
  ['SMT Lines', '5'],
  ['THT / DIP Lines', '3'],
  ['Assembly Components', 'BGA · QFN · QFP · Fine-Pitch Components'],
  ['Stencils', 'Laser-Cut Stencils'],
  ['Solder Types', 'Leaded or Lead-Free Assembly'],
  ['Soldering Types', 'Reflow Soldering · Wave Soldering'],
  ['Component Sourcing', 'BOM Review · Availability · Alternative Components'],
  ['Production Volume', 'Prototype to High Volume'],
  ['Quick-Turn Assembly', 'As Fast as 24 Hours'],
];

const processSteps = [
  { title: 'Engineering Review', image: '/media/2026/12/PCB-Assembly-Process-Engineering-Review.webp' },
  { title: 'Component Sourcing', image: '/media/2026/12/PCB-Assembly-Process-Component-Sourcing.webp' },
  { title: 'SMT Assembly', image: '/media/2026/12/PCB-Assembly-Process-SMT-Assembly-.webp' },
  { title: 'Through-Hole & Secondary Assembly', wide: true, image: '/media/2026/12/PCB-Assembly-Process-Through-Hole-Secondary-Assembly.webp' },
  { title: 'Inspection and Testing', image: '/media/2026/12/PCB-Assembly-Process-Inspection-and-Testing.webp' },
];

const testing = [
  { title: 'Visual Inspection', image: '/media/2026/12/Visual-Inspection-1.webp' },
  { title: 'Solder Paste inspection', image: '/media/2026/12/Solder-Paste-inspection.webp' },
  { title: 'Automated Optical Inspection', image: '/media/2026/12/AOI-Automated-Optical-Inspection.webp' },
  { title: 'Flying Probe Testing', image: '/media/2026/12/Flying-Probe-Testing.webp' },
  { title: 'X-Ray Inspection', image: '/media/2026/12/X-Ray-Inspection-1.webp' },
  { title: 'In-Circuit Test', image: '/media/2026/12/In-Circuit-Test.webp' },
  { title: 'Functional Test', image: '/media/2026/12/Functional-Test.webp' },
];

const requiredFiles = [
  { title: 'Required', files: ['Gerber Files', 'BOM'] },
  { title: 'Recommended', files: ['Pick-and-Place / CPL', 'Assembly Drawings'] },
  { title: 'When Applicable', files: ['Programming Files', 'Test Requirements', 'Special Process Requirements'] },
];

const factory = [
  { image: '/media/2026/12/Inside-MOKOPCB-Manufacturing-MOKOPCB-Fatory.webp', alt: 'MOKOPCB manufacturing facility' },
  { image: '/media/2026/12/Inside-MOKOPCB-Manufacturing-Production-line.webp', alt: 'PCB assembly production line' },
  { image: '/media/2026/12/Inside-MOKOPCB-Manufacturing-Testing-1.webp', alt: 'PCB testing equipment' },
  { image: '/media/2026/12/Inside-MOKOPCB-Manufacturing-Machine.webp', alt: 'SMT machine on the production floor' },
];

const stats = [
  { value: '20', suffix: '+', sup: true, label: 'Years of Experience', icon: 'medal' },
  { value: '2', suffix: '', label: 'Manufacturing Facilities', icon: 'factory' },
  { value: '29,500', suffix: 'm²', label: 'Production Area', icon: 'building' },
  { value: '99.6%', suffix: '', label: 'First-Pass Yield', icon: 'shield' },
];

const testimonials = [
  {
    quote: 'All of the assemblies have been high quality and well made, with attention to component placement and soldering.',
    name: 'Laura Bennett',
    role: 'Product Development Lead, IoT & Smart Devices',
    avatar: '/media/2026/12/Laura-Bennett-Product-Development-Lead-IoT-Smart-Devices.webp',
  },
  {
    quote: 'We have been able to achieve challenging production deadlines with MOKOPCB’s consistent lead times and communication.',
    name: 'Michael Chen',
    role: 'Operations Manager, Industrial Electronics',
    avatar: '/media/2026/12/Michael-Chen-Operations-Manager-Industrial-Electronics.webp',
  },
  {
    quote: 'Their engineering group offers hands-on assistance when reviewing BOMs, assembly requirements, and production issues.',
    name: 'David Miller',
    role: 'Engineering Manager, Consumer Electronics',
    avatar: '/media/2026/12/David-Miller-Engineering-Manager-Consumer-Electronics.webp',
  },
];

const faqs = [
  {
    q: 'What Is the difference between a PCB, a PCBA, and EMS?',
    a: 'A PCB is the bare circuit board without components. A PCBA is a PCB populated with electronic components. EMS covers broader electronic manufacturing services, including PCB assembly, component sourcing, testing, and other manufacturing services.',
  },
  {
    q: 'What is the typical lead time for PCB assembly?',
    a: 'PCB assembly lead time depends on board complexity, component availability, assembly requirements, and order volume. MOKOPCB offers a fast turnaround time of 1 to 3 days for specific projects and a standard lead time of 7 to 15 days.',
  },
  {
    q: 'What PCB assembly volumes does MOKOPCB support?',
    a: 'MOKOPCB can fully supply circuit board assembly from prototype and low-quantity to high-volume production. The production volume can vary as per project demand.',
  },
  {
    q: 'Which PCB assembly route fits a prototype, sourcing, or production requirement?',
    a: 'The right PCBA services depend on project stage, production volume, and component requirements. We support prototype, quick-turn, low-volume, and high-volume PCB assembly, with turnkey, partial turnkey, and consigned assembly options.',
  },
  {
    q: 'Which files are required for PCBA?',
    a: 'PCBA projects need Gerber files and BOMs (Bill of Materials). CPL files, assembly drawings, schematics, and special process requirements can also be provided. These files enable the engineering team to check design, components, placement, and assembly requirements prior to production.',
  },
  {
    q: 'What is the difference between SMT, through-hole, and mixed-technology assembly?',
    a: 'Surface-mount technology (SMT) involves placing SMD components directly on the PCB and is ideal for applications requiring high-density designs. Through-hole assembly is a technique that involves inserting leads into the holes of the PCB. This is commonly employed for components with a higher demand for mechanical strength. Mixed-technology assembly: mix SMT and through-hole techniques on a single board.',
  },
  {
    q: 'What are the available inspection and testing techniques for the PCBA?',
    a: 'PCBA inspection and testing can include Visual Inspection, SPI, AOI, Flying Probe Testing, X-Ray Inspection, and ICT. The right techniques will vary based on the component types, board complexity, production quantities, and project needs.',
  },
  {
    q: 'Can MOKOPCB handle customer-supplied components?',
    a: 'Yes. We provide consigned and kitted assembly services to customers who can provide some or all of the required components. The supplied parts are checked against the BOM and prepared for assembly according to the project requirements.',
  },
  {
    q: 'Can obsolete or hard-to-find components be sourced?',
    a: 'We assist in sourcing components for projects with specific availability or procurement needs. The sourcing process involves BOM review, checking component availability, and evaluation of alternative components.',
  },
  {
    q: 'What factors affect the cost of PCB assembly?',
    a: 'The PCB assembly cost will vary according to the complexity of the board, the number and type of components, sourcing requirements, type of assembly technology, production volume, and testing requirements. The engineering and sourcing team will have a better chance to submit an accurate quote when complete Gerber, BOM, and CPL files are provided.',
  },
];

const blogPosts = [
  {
    title: 'How to Avoid Poor Solder Wetting in PCB Soldering',
    excerpt:
      'One weak solder joint can kill an entire production run. Poor solder wetting is one of the most common issues in the soldering process, which is why paste, flux, and profile control matter.',
    image: '/media/2026/12/PCB-Assembly-Process-SMT-Assembly-.webp',
  },
  {
    title: 'Lead Solder vs Lead-Free Solder',
    excerpt:
      'Lead solder has been the mainstream choice in PCB manufacturing for the past few decades due to its economical price and low melting point. However, with environmental regulations, lead-free options now dominate.',
    image: '/media/2026/12/Through-Hole-Assembly-1.webp',
  },
  {
    title: 'How to Discharge Capacitors Safely',
    excerpt:
      'PCB capacitors are critical passive components that are frequently utilized in different circuits. Their function is similar to a battery, but they have a limited electrical energy storage capacity.',
    image: '/media/2026/12/Electrical-Testing.webp',
  },
];

function StatIcon({ name }: { name: string }) {
  if (name === 'medal') {
    return (
      <svg className="pa-stat-icon" width="24.8572" height="42" viewBox="0 0 24.8572 42" fill="none" aria-hidden="true">
        <path d="M23.8572 12.4286C23.8572 18.7404 18.7404 23.8571 12.4286 23.8571C6.11678 23.8571 1.00004 18.7404 1.00004 12.4286C1.00004 6.11675 6.11678 1 12.4286 1C18.7404 1 23.8572 6.11675 23.8572 12.4286Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
        <path d="M4.80956 23.8571L1.00004 41L12.4286 35.2857L23.8572 41L20.0477 23.8571" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
      </svg>
    );
  }
  if (name === 'factory') {
    return (
      <svg className="pa-stat-icon" width="44.1053" height="42" viewBox="0 0 44.1053 42" fill="none" aria-hidden="true">
        <path d="M1 41V11.5263L17.8421 19.9474V11.5263L34.6842 19.9474V1H43.1053V41H1Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
        <path d="M9.42105 32.5789H9.44211M22.0526 32.5789H22.0737M34.6842 32.5789H34.7053" strokeWidth="2" strokeLinecap="round" stroke="#1D63E6" />
      </svg>
    );
  }
  if (name === 'building') {
    return (
      <svg className="pa-stat-icon" width="54" height="42" viewBox="0 0 54 42" fill="none" aria-hidden="true">
        <path d="M4.99987 41V1H32.9999V41M32.9999 13H48.9999V41M12.9999 9H13.0199M22.9999 9H23.0199M12.9999 19H13.0199M22.9999 19H23.0199M12.9999 29H13.0199M22.9999 29H23.0199M40.9999 23H41.0199M40.9999 33H41.0199" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
        <path d="M1 41H53" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
      </svg>
    );
  }
  return (
    <svg className="pa-stat-icon" width="42" height="50" viewBox="0 0 42 50" fill="none" aria-hidden="true">
      <path d="M21 1L41 9V23C41 35 32.6 43.6 21 49C9.4 43.6 1 35 1 23V9L21 1Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
      <path d="M12 25L18 31L30 19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
    </svg>
  );
}

function StepArrow() {
  return (
    <svg className="pa-step-arrow" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="8.25" stroke="#1D63E6" strokeWidth="1.5" />
      <path d="M7.36364 4.90909L11.4545 9L7.36364 13.0909" stroke="#1D63E6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg className="pa-ext-icon" viewBox="0 0 10.6092 10.6092" fill="none" aria-hidden="true">
      <path d="M10.1092 3.96999V2.45187V1.30077C10.1092 0.858516 9.75069 0.5 9.30843 0.5H1.30077C0.858516 0.5 0.5 0.858516 0.5 1.30077V9.30843C0.5 9.75069 0.858516 10.1092 1.30077 10.1092H3.96999" stroke="#717171" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.9737 5.30468L10.1091 7.44005L7.9737 9.57543" stroke="#717171" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.30438 7.43996H10.109" stroke="#717171" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Page() {
  return (
    <div className="project-home pa-page">
      <section className="pa-hero">
        <img className="pa-hero-bg" src="/media/2026/12/PCB-Assembly-banner.webp" alt="PCB Assembly" loading="lazy" />
        <div className="pa-hero-inner">
          <h1>PCB Assembly</h1>
          <p>Turn PCB and Component Data Into a Production-Ready PCBA</p>
          <Link className="pa-hero-btn" href="/pcb-quote/">Quote Now</Link>
        </div>
      </section>

      <section className="pa-options">
        <h2 className="pa-h2">Choose Your PCBA Quote Option</h2>
        <p className="pa-sub">Select how your components will be supplied to start your quote</p>
        <div className="pa-option-cards">
          {quoteOptions.map((option) => (
            <article className="pa-option" key={option.title}>
              <div className="pa-option-media">
                <img src={option.image} alt={option.title} loading="lazy" />
              </div>
              <div className="pa-option-body">
                <h3>{option.title}</h3>
                <p>{option.description}</p>
                <Link className="pa-option-btn" href="/pcb-assembly-quote/">Learn More</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pa-what">
        <div className="pa-what-inner">
          <div className="pa-what-media">
            <img
              src="/media/2026/12/What-Goes-Into-a-PCBA-Project-MOKOPCB.webp"
              alt="What goes into a PCBA project"
              loading="lazy"
            />
          </div>
          <div className="pa-what-body">
            <h2>What Goes Into a PCBA Project?</h2>
            <p>
              A PCB assembly project typically involves the PCB, BOM, component sourcing, placement data,
              assembly requirements, and testing specifications. The assembly process is determined by factors
              such as component types, board complexity, production volume, and specific project requirements.
              MOKOPCB supports PCB assembly from prototype to high-volume production, including SMT,
              through-hole, mixed-technology, and turnkey assembly.
            </p>
            <Link className="pa-what-btn" href="/pcb-assembly-quote/">Start a PCBA Quote</Link>
          </div>
        </div>
      </section>

      <section className="pa-services">
        <h2 className="pa-h2">Our PCB Assembly Services</h2>

        <h3 className="pa-group-title"><span aria-hidden="true" />Core Assembly Services</h3>
        <div className="pa-cards pa-cards--5">
          {coreServices.map((service) => (
            <article className="pa-card" key={service.title}>
              <div className="pa-card-media">
                <img src={service.image} alt={service.title} loading="lazy" />
              </div>
              <h4>{service.title}</h4>
              <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <Link className="pa-card-btn" href="/pcb-assembly-quote/">Learn More</Link>
            </article>
          ))}
        </div>

        <h3 className="pa-group-title"><span aria-hidden="true" />Supporting Services</h3>
        <div className="pa-cards pa-cards--3">
          {supportingServices.map((service) => (
            <article className="pa-card" key={service.title}>
              <div className="pa-card-media">
                <img src={service.image} alt={service.title} loading="lazy" />
              </div>
              <h4>{service.title}</h4>
              <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <Link className="pa-card-btn" href="/pcb-assembly-quote/">Learn More</Link>
            </article>
          ))}
        </div>

        <h2 className="pa-h2 pa-tech-title">PCB Assembly Technologies We Support</h2>
        <div className="pa-cards pa-cards--5">
          {technologies.map((tech) => (
            <article className="pa-card pa-card--tech" key={tech.title}>
              <div className="pa-card-media pa-card-media--inset">
                <img src={tech.image} alt={tech.title} loading="lazy" />
              </div>
              <h4>{tech.title}</h4>
              <span className="pa-card-rule" aria-hidden="true" />
              <ul>{tech.items.map((item) => <li key={item}>{item}</li>)}</ul>
              <Link className="pa-card-btn pa-card-btn--sm" href="/pcb-assembly-quote/">Learn More</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="pa-cap">
        <h2 className="pa-h2">PCBA Manufacturing Capabilities</h2>
        <dl className="pa-cap-table">
          {capabilities.map(([label, value]) => (
            <div className="pa-cap-row" key={label}>
              <span className="pa-cap-dot" aria-hidden="true" />
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pa-process">
        <h2 className="pa-h2">PCB Assembly Process</h2>
        <div className="pa-steps">
          {processSteps.map((step, index) => (
            <article className={step.wide ? 'pa-step pa-step--wide' : 'pa-step'} key={step.title}>
              <img className="pa-step-bg" src={step.image} alt="" loading="lazy" />
              <span className="pa-step-num">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <span className="pa-step-rule" aria-hidden="true" />
              {index < processSteps.length - 1 ? <StepArrow /> : null}
            </article>
          ))}
        </div>
      </section>

      <section className="pa-testing">
        <h2 className="pa-h2">PCBA Testing &amp; Inspection</h2>
        <div className="pa-test-grid">
          {testing.map((item) => (
            <figure className="pa-test-card" key={item.title}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
        <Link className="pa-test-btn" href="/pcb-pcba-quote-file-requirements/">Explore Our Quality Control</Link>
      </section>

      <section className="pa-files">
        <div className="pa-files-panel">
          <h2 className="pa-h2">What Files Are Required for PCB Assembly?</h2>
          <div className="pa-file-cols">
            {requiredFiles.map((group) => (
              <div className="pa-file-card" key={group.title}>
                <h3>{group.title}</h3>
                <span className="pa-file-rule" aria-hidden="true" />
                <ul>{group.files.map((file) => <li key={file}>{file}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="pa-file-cta">
            <div className="pa-file-cta-text">
              <h3>Ready to request a quote?</h3>
              <p>Upload your Gerber and BOM files to get started.</p>
            </div>
            <div className="pa-file-actions">
              <Link className="pa-file-btn pa-file-btn--blue" href="/pcb-assembly-quote/">Get a PCBA Quote</Link>
              <Link className="pa-file-btn" href="/pcb-pcba-quote-file-requirements/">View PCBA File Requirements</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pa-inside">
        <h2 className="pa-h2">Inside MOKOPCB Manufacturing</h2>
        <p className="pa-sub">A closer look at our facilities, production lines, and equipment</p>
        <div className="pa-factory">
          {factory.map((item) => (
            <img key={item.image} src={item.image} alt={item.alt} loading="lazy" />
          ))}
        </div>
        <div className="pa-stats">
          {stats.map((stat) => (
            <div className="pa-stat" key={stat.label}>
              <StatIcon name={stat.icon} />
              <div className="pa-stat-text">
                <strong>
                  {stat.value}
                  {stat.suffix ? <span className={stat.sup ? 'pa-stat-sup' : undefined}>{stat.suffix}</span> : null}
                </strong>
                <em>{stat.label}</em>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pa-testimonials">
        <h2 className="pa-h2">What Our Customers Say</h2>
        <div className="pa-quotes">
          {testimonials.map((item) => (
            <figure className="pa-quote" key={item.name}>
              <span className="pa-avatar">
                <img src={item.avatar} alt="" loading="lazy" />
              </span>
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <small>{item.role}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="pa-faq">
        <h2>PCB Assembly FAQs</h2>
        {faqs.map((faq, index) => (
          <details key={faq.q} open={index === 0}>
            <summary>
              <span>{faq.q}</span>
              <svg
                className="pa-faq-arrow"
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="11"
                viewBox="0 0 19 11"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M17.3334 9.3335L9.33337 1.3335L1.33337 9.3335"
                  strokeWidth="2.667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="#717171"
                />
              </svg>
            </summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>

      <section className="pa-blog">
        <h2>Latest Blog</h2>
        <div className="pa-blog-grid">
          {blogPosts.map((post) => (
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

      <section className="pa-contact">
        <h2>Request a Free Quote</h2>
        <AssemblyInquiryForm />
      </section>
    </div>
  );
}
