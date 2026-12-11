import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { canonicalUrl, indexable } from '../../lib/site';
import { entryAt, metadata } from '../../lib/wordpress';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-stackup/';

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt(pagePath);
  if (entry) return metadata(entry);
  return {
    title: 'PCB Stackup Design | MOKOPCB',
    description:
      'Plan your PCB layer arrangement, materials, and controlled impedance requirements with MOKOPCB engineering support.',
    alternates: { canonical: canonicalUrl(pagePath) },
    robots: { index: indexable, follow: true },
  };
}

const layers = [
  {
    title: 'Signal Layers',
    body: 'Transmit electrical signals between components and provide routing paths throughout a PCB.',
  },
  {
    title: 'Ground Planes',
    body: 'Provide a stable voltage reference and a low-impedance return path for signal lines.',
  },
  {
    title: 'Power Planes',
    body: 'Distribute supply voltage to different sections of the PCB and support power delivery.',
  },
  {
    title: 'Core and Prepreg',
    body: 'The core, having undergone full curing, serves as the foundation. Prepreg, which is in a semi-cured state, is used to bond layers together.',
  },
];

const configurations = [
  {
    title: '4-Layer PCB Stackup',
    image: '/media/2026/12/4-Layer-PCB-Stackup.webp',
    width: 1000,
    height: 724,
    description: 'Provides basic signal routing, ground referencing, and power distribution.',
    options: ['Signal / Ground / Power / Signal', 'Signal / Ground / Ground / Signal'],
    uses: 'Embedded systems, industrial controls, and consumer electronics.',
  },
  {
    title: '6-Layer PCB Stackup',
    image: '/media/2026/12/6-Layer-PCB-Stackup.webp',
    width: 1000,
    height: 812,
    description: 'Offers additional routing space and more flexible reference planes and power distribution.',
    options: [
      'Signal / Ground / Signal / Power / Ground / Signal',
      'Signal / Ground / Signal / Signal / Ground / Signal',
    ],
    uses: 'Communication equipment, networking devices, and industrial electronics.',
  },
  {
    title: '8-Layer PCB Stackup',
    image: '/media/2026/12/8-Layer-PCB-Stackup.webp',
    width: 1000,
    height: 992,
    description:
      'Supports more complex signal layer arrangements, high-density routing, and demanding signal integrity designs.',
    options: [
      'Signal / Ground / Signal / Power / Ground / Signal / Ground / Signal',
      'Signal / Ground / Signal / Ground / Ground / Signal / Ground / Signal',
    ],
    uses: 'High-speed digital systems, advanced communication equipment, and complex electronic designs.',
  },
];

const considerations = [
  {
    title: 'Layer Count and Routing Needs',
    body: 'The number of layers depends on the complexity of the circuit, component density, and signal routing requirements. It affects routing space and reference plane arrangement.',
  },
  {
    title: 'Overall PCB Thickness',
    body: 'Board thickness must satisfy mechanical strength, dimensions, and installation requirements. It’s highly determined by copper layers and dielectric materials (core and prepreg).',
  },
  {
    title: 'Copper Thickness and Current-Carrying Capacity',
    body: 'Confirm the copper thickness and current requirements for each layer. These parameters affect trace resistance, current-carrying capacity, temperature rise, and controlled impedance design.',
  },
  {
    title: 'Dielectric Materials and Thickness',
    body: 'Consider dielectric constant (Dk), dissipation factor (Df), and dielectric thickness when selecting materials. These properties influence impedance control and signal transmission.',
  },
  {
    title: 'Impedance and Signal Integrity Requirements',
    body: 'Identify target impedance values, critical signal types, and reference plane needs. These specifications govern the signal layer placement, dielectric spacing, and reference plane arrangements.',
  },
  {
    title: 'Manufacturing Constraints',
    body: 'Evaluate core and prepreg combinations, copper distribution, stackup symmetry, and lamination requirements to ensure the designed stackup can be manufactured reliably.',
  },
];

const impedanceTypes = [
  {
    title: 'Single-Ended Impedance:',
    body: 'Applies to an individual signal trace relative to its reference plane.',
  },
  {
    title: 'Differential Impedance:',
    body: 'Applies to a pair of coupled signal traces.',
  },
];

const geometries = [
  {
    title: 'Microstrip:',
    image: '/media/2026/12/Microstrip.webp',
    width: 592,
    height: 622,
    body: 'An outer-layer signal trace with a reference plane beneath it.',
  },
  {
    title: 'Stripline:',
    image: '/media/2026/12/Striplineb.webp',
    width: 858,
    height: 574,
    body: 'An inner-layer signal trace positioned between two reference planes.',
  },
];

const impedanceRows = [
  ['Impedance Type', 'Single-ended or differential'],
  ['Target Impedance', 'Required impedance value and tolerance'],
  ['Routing Layer', 'Layers requiring impedance control'],
  ['Reference Structure', 'Intended reference planes'],
  ['Trace Geometry', 'Trace width, differential pair spacing, or any fixed values'],
  [
    'Stackup Requirements',
    'Board materials, copper thickness and dielectric spacing, including any fixed design constraints',
  ],
];

const stages = [
  {
    title: 'Impedance Calculation',
    description: 'Calculate trace geometry based on the target impedance and PCB stackup.',
    keyLabel: 'Key inputs:',
    items: [
      'Impedance Type (Single-Ended / Differential)',
      'Target Impedance and Tolerance',
      'Dielectric Constant (Dk)',
      'Dielectric Thickness',
      'Copper Thickness',
      'Reference Plane Configuration',
      'Trace Width',
      'Differential Pair Spacing (for differential impedance)',
    ],
    result: 'Determine the trace width and spacing (for differential pairs) required to meet the target impedance.',
  },
  {
    title: 'Stackup Confirmation',
    description: 'Confirm the stackup and manufacturing parameters.',
    keyLabel: 'Key confirmations:',
    items: [
      'Layer Arrangement',
      'Material Selection',
      'Dielectric Thickness (Pressed)',
      'Copper Thickness',
      'Trace Width / Differential Spacing',
    ],
    result: 'Finalize the stackup and impedance control requirements as the basis for production.',
  },
  {
    title: 'Manufacturing Verification',
    description: 'Verify that the impedance meets the requirements.',
    keyLabel: 'Key steps:',
    items: [
      'Impedance Test Coupon (on the production panel)',
      'TDR Testing (on the coupon)',
      'Test Report',
    ],
    result:
      'Confirm that the measured impedance meets the target value within the specified tolerance.',
  },
];

const faqs = [
  {
    q: 'What is a PCB stackup and why does it matter?',
    a: 'The PCB stackup is similar to a sandwich. It is the arrangement of conductive copper layers and insulating dielectric layers (core and prepreg), forming a multilayer PCB. It affects routing, signal integrity, EMI, impedance control, and manufacturability.',
  },
  {
    q: 'What is the difference between core and prepreg?',
    a: 'Core is a fully cured, hard laminate, serving as the foundation for the whole stackup. Prepreg is a semi-cured, resin-impregnated glass fabric material, bonding different layers together in the lamination process.',
  },
  {
    q: 'How does stackup affect controlled impedance?',
    a: 'The impedance depends on trace width, spacing, dielectric thickness, dielectric constant (Dk), copper thickness, and reference planes. Most of these parameters are determined by the PCB stackup. Therefore, when determining the trace geometry, the stackup structure must also be confirmed.',
  },
  {
    q: 'Is there one best stackup for every board with the same layer count?',
    a: 'No. The optimal PCB stack-up design is one that meets the board’s routing requirements, signal integrity objectives, impedance control, and manufacturing constraints. Even PCBs with the same number of layers may use different layer arrangements, dielectric thicknesses, and copper thicknesses based on the requirements. The stackup design should be tailored to the specific electrical and mechanical requirements of each project.',
  },
  {
    q: 'Why should a PCB stackup be symmetrical?',
    a: 'A symmetrical stackup refers to a configuration in which the copper distribution, dielectric thickness, and materials used are mirror-symmetrical on both sides of the centre of the PCB. A symmetrical PCB stackup can help to balance stresses during the lamination and soldering processes, and prevent mechanical warpage and ensure manufacturing reliability. Warping can lead to assembly issues and affect product reliability.',
  },
  {
    q: 'Can MOKOPCB suggest a stackup?',
    a: 'Yes! Our engineering team reviews your project requirements and suggests a suitable PCB stackup. The evaluation may include layer counts, board thickness, materials, copper thickness, impedance requirements, and manufacturing constraints.',
  },
];

export default function Page() {
  return (
    <div className="project-home pst-page">
      <section className="pst-hero">
        <div className="pst-hero-inner">
          <h1>PCB Stackup</h1>
          <p>
            Explore PCB stackup configurations and design considerations for your project requirements.
          </p>
          <Link className="pst-hero-btn" href="/pcb-quote/">Request a PCB Quote</Link>
        </div>
      </section>

      <section className="pst-what">
        <h2 className="pst-h2">What Makes Up a Multilayer PCB Stackup?</h2>
        <div className="pst-what-grid">
          <div className="pst-what-media">
            <Image
              src="/media/2026/12/What-Makes-Up-a-Multilayer-PCB-Stackup.webp"
              alt="Multilayer PCB stackup layers"
              width={1120}
              height={1172}
              sizes="(max-width: 768px) 100vw, 560px"
            />
          </div>
          <div className="pst-what-items">
            {layers.map((layer, index) => (
              <article className="pst-what-item" key={layer.title}>
                <span className="pst-num">{String(index + 1).padStart(2, '0')}</span>
                <div className="pst-what-body">
                  <h3>{layer.title}</h3>
                  <span className="pst-rule" aria-hidden="true" />
                  <p>{layer.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pst-config">
        <div className="pst-config-inner">
          <h2 className="pst-h2">Common PCB Stackup Configurations</h2>
          <p className="pst-sub">
            PCB stackup configurations depend on signal routing requirements, ground referencing, power
            distribution, and board complexity.
          </p>
          <div className="pst-cards">
            {configurations.map((config) => (
              <article className="pst-card" key={config.title}>
                <div className="pst-card-media">
                  <Image
                    src={config.image}
                    alt={config.title}
                    width={config.width}
                    height={config.height}
                    sizes="(max-width: 1024px) 100vw, 500px"
                  />
                </div>
                <div className="pst-card-body">
                  <h3>{config.title}</h3>
                  <p className="pst-card-desc">{config.description}</p>
                  <div className="pst-options">
                    {config.options.map((option, optionIndex) => (
                      <div key={option}>
                        <p className="pst-option-label">Option {optionIndex + 1}:</p>
                        <p className="pst-option-value">{option}</p>
                      </div>
                    ))}
                  </div>
                  <p className="pst-uses">
                    <strong>Common design uses:</strong> {config.uses}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pst-key">
        <h2 className="pst-h2">Key Considerations for PCB Stackup Design</h2>
        <p className="pst-sub">
          When designing a PCB stackup, it’s necessary to balance electrical performance, mechanical
          requirements, and manufacturing constraints.
        </p>
        <div className="pst-key-grid">
          {considerations.map((item, index) => (
            <article className="pst-key-item" key={item.title}>
              <span className="pst-num">{String(index + 1).padStart(2, '0')}</span>
              <div className="pst-key-body">
                <h3>{item.title}</h3>
                <span className="pst-rule" aria-hidden="true" />
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="pst-note">
          <h3>Stackup Design Support from MOKOPCB</h3>
          <p>
            The MOKOPCB engineering team will review and evaluate your stackup configuration, material
            selection, dielectric thickness, and impedance control requirements, and provide feedback
            regarding manufacturing feasibility.
          </p>
        </div>
      </section>

      <section className="pst-imp">
        <h2 className="pst-h2">PCB Stackup and Controlled Impedance</h2>
        <p className="pst-sub">
          MOKOPCB can calculate impedance based on your project requirements and discuss with you to achieve
          the desired stack-up design.
        </p>

        <h3 className="pst-h3">Specify the Impedance Type and Geometry</h3>
        <h4 className="pst-h4">Impedance Type</h4>
        <div className="pst-itypes">
          {impedanceTypes.map((type) => (
            <div className="pst-itype" key={type.title}>
              <p className="pst-itype-title">{type.title}</p>
              <p className="pst-itype-body">{type.body}</p>
            </div>
          ))}
        </div>

        <h4 className="pst-h4 pst-geom-title">Cross-sectional Geometry</h4>
        <div className="pst-geoms">
          {geometries.map((geometry) => (
            <article className="pst-geom" key={geometry.title}>
              <div className="pst-geom-media">
                <Image
                  src={geometry.image}
                  alt={`${geometry.title.replace(':', '')} cross-section`}
                  width={geometry.width}
                  height={geometry.height}
                  sizes="(max-width: 768px) 90vw, 429px"
                />
              </div>
              <div className="pst-geom-body">
                <h3>{geometry.title}</h3>
                <p>{geometry.body}</p>
              </div>
            </article>
          ))}
        </div>

        <h3 className="pst-h3 pst-imp-table-title">Information Needed for Impedance Control</h3>
        <div className="pst-table-scroll">
          <div className="pst-table" role="table" aria-label="Information needed for impedance control">
            <div className="pst-tr pst-th" role="row">
              <span role="columnheader">Required Information</span>
              <span role="columnheader">What to Provide</span>
            </div>
            {impedanceRows.map((row) => (
              <div className="pst-tr" role="row" key={row[0]}>
                <span className="pst-cell-key" role="cell">{row[0]}</span>
                <span role="cell">{row[1]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pst-process">
        <h2 className="pst-h2">From Impedance Calculation to Manufacturing Verification</h2>
        <div className="pst-stages">
          {stages.map((stage, index) => (
            <article className="pst-stage" key={stage.title}>
              <span className="pst-stage-bar" aria-hidden="true" />
              <span className="pst-stage-num">{String(index + 1).padStart(2, '0')}</span>
              {index < stages.length - 1 && (
                <svg className="pst-stage-arrow" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="11.5" fill="white" stroke="#1D63E6" />
                  <path d="M10 8L14 12L10 16" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
                </svg>
              )}
              <h3>{stage.title}</h3>
              <p className="pst-stage-desc">{stage.description}</p>
              <p className="pst-stage-key">{stage.keyLabel}</p>
              <ul>
                {stage.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="pst-results">
                <p><strong>Results:</strong> {stage.result}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pst-faq">
        <h2>PCB Stackup FAQs</h2>
        {faqs.map((faq, index) => (
          <details key={faq.q} open={index === 0}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>

      <section className="pst-cta">
        <h2>Discuss Your PCB Stackup Requirements</h2>
        <p>Share your stackup, impedance requirements, and unresolved questions with MOKOPCB.</p>
        <Link className="pst-cta-btn" href="/pcb-quote/">Get a PCB Quote</Link>
      </section>
    </div>
  );
}
