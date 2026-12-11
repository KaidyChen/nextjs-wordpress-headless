import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { canonicalUrl, indexable } from '../../lib/site';
import { entryAt, metadata } from '../../lib/wordpress';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-surface-finishes/';

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt(pagePath);
  if (entry) return metadata(entry);
  return {
    title: 'PCB Surface Finishes | MOKOPCB',
    description:
      'Select an appropriate PCB surface finish for solderability, surface flatness, and assembly.',
    alternates: { canonical: canonicalUrl(pagePath) },
    robots: { index: indexable, follow: true },
  };
}

type Finish = {
  title: string;
  image: string;
  description: string;
  pros: string[];
  cons: string[];
};

const finishes: Finish[] = [
  {
    title: 'HASL (Hot Air Solder Leveling)',
    image: '/media/2026/12/HASL-Hot-Air-Solder-Leveling.webp',
    description:
      'HASL, a common surface finish for PCBs, is also very cost-effective. The PCBs are placed in the molten solder, and the exposed copper pads are covered. Then, the hot-air knives are used to remove excess solder, leaving a protective, solderable surface. There are two versions of HASL: leaded and lead-free.',
    pros: ['Cost-effective option', 'Good solderability', 'Relatively robust protective solder coating'],
    cons: [
      'Uneven surface finish',
      'Not applicable for fine-pitch components and some BGA packages',
      'Requires high processing temperature, especially for lead-free HASL',
    ],
  },
  {
    title: 'ENIG (Electroless Nickel Immersion Gold)',
    image: '/media/2026/12/ENIG-Electroless-Nickel-Immersion-Gold.webp',
    description:
      'ENIG is a two-layer metal surface finish process. Firstly, an electroless nickel layer is deposited on exposed copper pads. The thin layer of immersion gold is then laid on top. The nickel acts as a barrier layer, and the gold is applied to ensure that the nickel does not oxidize and to ensure solderability.',
    pros: [
      'Creates a flat and uniform surface',
      'Good solderability and corrosion resistance',
      'Ideal for fine-pitch and BGA packages',
    ],
    cons: [
      'Higher cost',
      'Black pad defect risks',
      'Increased signal loss in high-frequency applications',
    ],
  },
  {
    title: 'ENEPIG (Electroless Nickel Electroless Palladium Immersion Gold)',
    image: '/media/2026/12/ENEPIG-Electroless-Nickel-Electroless-Palladium-Immersion-Gold.webp',
    description:
      'ENEPIG is a three-layer PCB surface finish (electroless nickel, electroless palladium, and immersion gold). The palladium layer is located between the nickel layer and the gold layer. It helps protect the nickel from corrosion. The solderability of ENEPIG is excellent, and it can be used for gold and aluminium wire bonding.',
    pros: [
      'Flat and uniform surface and excellent solderability',
      'Gold and aluminum wire bonding compatibility',
      'Minimized black pad defects',
    ],
    cons: ['More complex plating process', 'Strict process control requirements', 'Limited reworkability'],
  },
  {
    title: 'OSP (Organic Solderability Preservative)',
    image: '/media/2026/12/OSP-Organic-Solderability-Preservative.webp',
    description:
      'OSP is a type of thin organic surface finish. It is a thin protective layer that forms on the exposed copper surface by a chemical treatment process. The film helps to prevent the oxidation of copper and keep it solderable in storage. In the soldering process, the organic coating is displaced or decomposed by the heat and flux. OSP offers a flat and uniform surface, ideal for fine-pitch components.',
    pros: ['Low relative cost', 'Flat and uniform surface', 'Environmentally friendly option'],
    cons: [
      'Limited shelf life',
      'Sensitive to handling and contamination',
      'Difficult visual inspection due to its transparent coating',
    ],
  },
  {
    title: 'Immersion Silver',
    image: '/media/2026/12/Immersion-Silver.webp',
    description:
      'Immersion silver is a metal surface treatment process for printed circuit boards (PCBs) that deposits a thin, uniform layer of silver onto the exposed copper surface via a chemical displacement reaction. This silver coating not only protects the underlying copper layer from oxidation but also offers excellent solderability and provides a smooth, uniform surface that facilitates component assembly. However, if the silver surface comes into contact with sulphur-containing contaminants, it is prone to discolouration (darkening due to oxidation); therefore, proper packaging and storage are essential.',
    pros: ['Flat and uniform surface', 'Superior solderability', 'Excellent electrical conductivity'],
    cons: [
      'Silver tarnishing and oxidation risk',
      'Sensitivity to sulfur-containing contaminants',
      'Specific packaging and storage requirements',
    ],
  },
  {
    title: 'Immersion Tin',
    image: '/media/2026/12/Immersion-Tin.webp',
    description:
      'Immersion Tin is a metallic surface finish chemically deposited on a copper surface by a chemical displacement reaction on the exposed copper surface. The tin protects from the formation of an oxide film on the inside surface of the copper and provides a smooth surface for soldering components to it. The soldering interface will consist of an intermetallic compound between copper and tin (Cu-Sn IMC), which is created during soldering. It features very good surface planarity and can be used for fine-pitch components.',
    pros: ['Flat and uniform surface', 'Good solderability', 'Nickel-free finish'],
    cons: [
      'Copper-tin intermetallic formation',
      'Tin whisker growth risk',
      'Sensitivity to handling and storage conditions',
    ],
  },
];

const comparison = {
  head: ['Finish', 'Surface Planarity', 'Fine-Pitch / BGA Suitability', 'Solderability', 'Shelf Life & Storage', 'Relative Cost'],
  rows: [
    ['HASL', 'Uneven', 'Limited', 'Excellent', 'Good', 'Low'],
    ['ENIG', 'Excellent', 'Excellent', 'Excellent', 'Good', 'High'],
    ['ENEPIG', 'Excellent', 'Excellent', 'Excellent', 'Good', 'Very High'],
    ['OSP', 'Excellent', 'Excellent', 'Good', 'Limited', 'Low'],
    ['Immersion Silver', 'Excellent', 'Excellent', 'Excellent', 'Moderate', 'Medium'],
    ['Immersion Tin', 'Excellent', 'Good', 'Good', 'Moderate', 'Medium'],
  ],
};

const factors = [
  {
    title: 'Component Package and Pad Design',
    body: 'It is important to take component package, pad size, and spacing into consideration when choosing a surface finish. Fine pitch components and BGA packages need a flat and smooth surface to ensure uniform soldering. Typical surface planarity options are the following: ENIG, ENEPIG, and OSP.',
  },
  {
    title: 'Storage Conditions and Shelf Life',
    body: 'Surface finish is determined by the time allowed between when the PCB is fabricated and when it is used in assembly, and the PCB package and storage environment. OSP and Immersion Silver are more likely to get damaged by moisture, contamination, and handling. Generally, the storage stability of ENIG and ENEPIG is better.',
  },
  {
    title: 'Operating Environment and Reliability',
    body: 'Other factors to consider are the operating environment and reliability requirements of the product. Special corrosion protection might be required for certain applications due to moisture, corrosive chemicals, and stringent environmental requirements. Furthermore, it is important to assess if the surface finish is suitable for wire bonding, heat resistance, and long-term reliability.',
  },
  {
    title: 'Cost and Project Requirements',
    body: 'The cost of surface finishes should be considered with respect to the assembly process, production quantities, and the anticipated product life. OSP and HASL (Hot Air Solder Leveling) are viable options for many common applications. For a project that requires specific demands with regard to flatness, storage stability, or wire bonding, ENIG or ENEPIG would be a better choice.',
  },
];

const applications = {
  head: ['Application', 'Recommended Surface Finishes', 'Selection Considerations'],
  rows: [
    ['General-purpose PCB Assembly', 'HASL, OSP', 'Cost and general solderability'],
    ['Fine-Pitch and BGA Assembly', 'ENIG, ENEPIG, OSP, Immersion Silver', 'Surface planarity and solderability'],
    ['High-Reliability Electronics', 'ENIG, ENEPIG', 'Corrosion resistance and process requirements'],
    ['RF and High-Frequency PCBs', 'Immersion Silver, OSP', 'Nickel-free finish and signal-loss considerations'],
    ['Wire Bonding Applications', 'ENEPIG', 'Gold or aluminum wire bonding compatibility'],
    ['Cost-Sensitive Product', 'HASL, OSP', 'Manufacturing cost and assembly requirements'],
  ],
};

const faqs = [
  {
    q: 'What is the purpose of a PCB surface finish?',
    a: 'A PCB surface finish is used to keep the surface of copper that is exposed to the air from oxidizing and to keep it good for soldering before assembly. The finish can be selected based on component specifications, assembly processes, storage conditions, and project specifications.',
  },
  {
    q: 'What are the differences between HASL and ENIG?',
    a: 'HASL coating is applied to the exposed copper surface by molten solder and then hot-air leveled. ENIG deposits an electroless nickel layer on top of a thin immersion gold layer. There is a trade-off between HASL being more cost-effective and yielding a less planar surface. ENIG results in a flatter surface with a more uniform layer that is better suited for fine-pitch components and BGA packages.',
  },
  {
    q: 'Which PCB surface finish is best for BGAs?',
    a: 'The use of ENIG and ENEPIG is prevalent in BGA assemblies due to their flat, uniform surface, which ensures uniform solder joint formation. The good surface planarity of OSP makes it an ideal material for BGA applications. The final selection will be determined by the pitch of the components, assembly considerations, storage, and reliability demands.',
  },
  {
    q: 'How long can a PCB surface finish be stored?',
    a: 'The shelf life of a PCB surface finish depends on the finish type, packaging, and storage conditions. ENIG and ENEPIG generally offer good storage stability, while OSP and Immersion Silver require greater attention to moisture, oxidation, contamination, and handling. Follow the manufacturer\'s recommended storage conditions and shelf-life guidelines to maintain solderability.',
  },
  {
    q: 'Does it make a difference if you use a different surface finish for the PCB?',
    a: 'Yes. PCB surface finishes affect solderability, solder wetting, and the formation of solder joints. The quality of the soldering, however, also results from the choice of solder paste, the reflow temperature profile, and the design of the components and the control of the subsequent assembly process. Using the correct finish and ensuring proper assembly reduces the chances of unreliable solder joints.',
  },
  {
    q: 'What type of surface finish should I ask for with my PCB quote?',
    a: 'When requesting a PCB quote, specify your preferred surface finish along with your Gerber files and special requirements. If you\'re not sure what finish you want, leave your component packages, assembly, and application information. Our engineering team will be able to review possible options depending on the technical and manufacturing needs of your project.',
  },
];

export default function Page() {
  return (
    <div className="project-home psf-page">
      <section className="psf-hero">
        <div className="psf-hero-inner">
          <h1>PCB Surface Finishes</h1>
          <p>Select an appropriate PCB surface finish for solderability, surface flatness, and assembly.</p>
          <Link className="psf-hero-btn" href="/pcb-quote/">Request a PCB Quote</Link>
        </div>
      </section>

      <section className="psf-options">
        <h2 className="psf-h2">PCB Surface Finish Options</h2>
        <div className="psf-finishes">
          {finishes.map((finish) => (
            <article className="psf-finish" key={finish.title}>
              <div className="psf-finish-media">
                <Image src={finish.image} alt={finish.title} fill sizes="(max-width: 768px) 100vw, 500px" />
              </div>
              <div className="psf-finish-body">
                <h3>{finish.title}</h3>
                <p className="psf-finish-desc">{finish.description}</p>
                <div className="psf-proscons">
                  <div className="psf-pc">
                    <p className="psf-pc-title">Pros:</p>
                    <ul>{finish.pros.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                  <div className="psf-pc">
                    <p className="psf-pc-title">Cons:</p>
                    <ul>{finish.cons.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="psf-compare">
        <h2 className="psf-h2">Printed Circuit Board Finish Comparison</h2>
        <div className="psf-table-scroll">
          <div className="psf-table psf-t-compare" role="table" aria-label="PCB finish comparison">
            <div className="psf-tr psf-th" role="row">
              {comparison.head.map((cell) => <span key={cell} role="columnheader">{cell}</span>)}
            </div>
            {comparison.rows.map((row) => (
              <div className="psf-tr" role="row" key={row[0]}>
                {row.map((cell, cellIndex) => <span key={`${row[0]}-${cellIndex}`} role="cell">{cell}</span>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="psf-factors">
        <h2 className="psf-h2">How to Choose the Right PCB Surface Finish</h2>
        <p className="psf-factors-sub">Key Factors to Consider</p>
        <div className="psf-factors-grid">
          {factors.map((factor, index) => (
            <article className="psf-factor" key={factor.title}>
              <div className="psf-factor-head">
                <span className="psf-factor-num">{String(index + 1).padStart(2, '0')}</span>
                <div className="psf-factor-title">
                  <h3>{factor.title}</h3>
                  <span className="psf-factor-rule" aria-hidden="true" />
                </div>
              </div>
              <p>{factor.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="psf-apps">
        <h2 className="psf-apps-title">PCB Surface Finish Selection by Application</h2>
        <div className="psf-table-scroll">
          <div className="psf-table psf-t-apps" role="table" aria-label="PCB finish selection by application">
            <div className="psf-tr psf-th" role="row">
              {applications.head.map((cell) => <span key={cell} role="columnheader">{cell}</span>)}
            </div>
            {applications.rows.map((row) => (
              <div className="psf-tr" role="row" key={row[0]}>
                {row.map((cell, cellIndex) => <span key={`${row[0]}-${cellIndex}`} role="cell">{cell}</span>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="psf-faq">
        <h2>Printed Circuit Board Finish FAQs</h2>
        {faqs.map((faq, index) => (
          <details key={faq.q} open={index === 0}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </section>

      <section className="psf-cta">
        <h2>Facing Dilemmas on Choosing PCB Surface Finishes?</h2>
        <p>
          Send your PCB design files and the design requirements. Your specs will be able to be reviewed by our
          team and it will be recommended that the proper PCB finishes are used.
        </p>
        <Link className="psf-cta-btn" href="/pcb-quote/">Get a PCB Quote</Link>
      </section>
    </div>
  );
}
