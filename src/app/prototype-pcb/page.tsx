import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { entryAt, graphql, metadata, site } from '../../lib/wordpress';
import { mediaUrl } from '../../lib/media';

export const dynamic = 'force-dynamic';

type Media = { title: string; altText: string | null; sourceUrl: string };

function contentImages(content: string) {
  const found = [...content.matchAll(/<(?:img|source)\b[^>]*?\bsrc=["']([^"']+)["']/gi)]
    .map(match => localMediaUrl(match[1].replaceAll('&amp;', '&')))
    .filter((url, index, all) => all.indexOf(url) === index);
  return found;
}

async function pageImages(content: string) {
  const embedded = contentImages(content);
  if (embedded.length >= 3) return embedded.slice(0, 3);

  const { mediaItems } = await graphql<{ mediaItems: { nodes: Media[] } }>(`query PrototypeMedia {
    mediaItems(first:100) { nodes { title altText sourceUrl } }
  }`);
  const entries = mediaItems.nodes.map(item => ({
    url: localMediaUrl(item.sourceUrl),
    label: `${item.title} ${item.altText || ''} ${item.sourceUrl}`.toLowerCase(),
  })).filter(item => item.url);
  const used = new Set(embedded);
  const take = (match: (label: string) => boolean) => {
    const item = entries.find(candidate => !used.has(candidate.url) && match(candidate.label));
    if (item) used.add(item.url);
    return item?.url;
  };

  const hero = take(label => /prototype/.test(label) && /(banner|hero)/.test(label))
    || take(label => /0425[-_ ]?banner/.test(label))
    || take(label => /(banner|hero)/.test(label));
  const review = take(label => /(pcb|board|gerber)/.test(label) && /(design|inspection|review|layout)/.test(label));
  const evaluation = take(label => /(prototype|pcb|board)/.test(label) && /(assembly|production|evaluation|close)/.test(label));
  return [embedded[0] || hero, embedded[1] || review, embedded[2] || evaluation];
}

function localMediaUrl(value: string) {
  const mapped = mediaUrl(value);
  return mapped.startsWith(`${site.origin}/media/`) ? mapped.slice(site.origin.length) : mapped;
}

const capabilities = [
  ['Layer Count', '2–18 layers'],
  ['Board Thickness', '0.3–5.0 mm'],
  ['Copper Weight', '0.5–5 oz'],
  ['Minimum Trace Width', '4 mil'],
  ['Minimum Finished Hole Size', '0.15 mm'],
  ['Minimum Board Size', '10 × 10 mm'],
  ['PCB Materials', 'FR-4, High-Tg FR-4, CEM-1/3, Aluminum, Rogers, Polyimide'],
  ['Surface Finishes', 'ENIG, ENEPIG, HASL, OSP, Immersion Silver, Immersion Tin'],
  ['PCB Types', 'Rigid, Flex, Rigid-Flex, Multilayer, HDI'],
];

const requirements = [
  ['Material and Construction', 'State material or grade, layer count, finished board thickness, copper weight, and surface finish. Include a stackup when a specific construction is required.'],
  ['Mechanical Features', 'Determine critical dimensions, tolerances, hole positions, slots, board outline, and panel characteristics. Add fabrication drawings where needed.'],
  ['Electrical Requirements', 'State controlled impedance and other electrical acceptance requirements that apply to the design.'],
  ['Inspection and Documentation', 'Explain requested inspections, acceptance criteria, and records so their scope can be confirmed for the project.'],
];

const evaluations = [
  ['Bare-Board Electrical Requirements', 'Connectivity (open/short), isolation, and specified impedance requirements.'],
  ['Mechanical Requirements', 'Board dimensions, hole locations, outline, and mechanical fit.'],
  ['Fabrication Requirements', 'Layer structure, material, thickness, drilling, holes, slots, V-cut, and other specified details.'],
  ['Assembly Readiness (If Applicable)', 'Component footprints, pad geometry, clearance, and assembly constraints.'],
  ['Circuit Function (After Assembly)', 'Intended circuit behavior and functional requirements when prototype boards are assembled and tested.'],
];

const costFactors = [
  'Order Quantity and Board Size: The number of boards required and the dimensions of each design.',
  'Layer Count and Board Complexity: Layer structure, via design, and other fabrication features.ayer count and board complexity',
  'Material and Construction: PCB material, board thickness, and copper weight.Material and construction',
  'Fabrication Requirements: Hole sizes, tolerances, slots, surface finish, and special processes.Fabrication requirements',
  'Inspection and Testing: Electrical testing, impedance verification, and any additional inspection or documentation requirements.Inspection and testing',
];

const quoteItems = [
  ['Manufacturing Files', 'Submit the latest Gerber files for the intended build and clearly identify the applicable design revision, if revisions have been made.'],
  ['Requested Quantity', 'Specify the number of boards required for the prototype build.'],
  ['Key Fabrication Requirements', 'List any material, thickness, copper weight, or other fabrication requirements that are not clearly defined in the submitted files or documentation.'],
];

const process = [
  ['Submit', 'Upload your PCB manufacturing files and project requirements.'],
  ['Engineering Review', 'Submitted files and requirements are reviewed to identify missing information or open technical questions, which are clarified before the build proceeds.'],
  ['Prototype Build', 'Prototype boards are produced based on the finalised project specification.'],
  ['Inspect the Boards', 'Completed boards undergo applicable inspections and tests according to the agreed requirements.'],
  ['Prepare for Delivery', 'Completed boards are packed and mailed.'],
];

const nextSteps = [
  ['Validate Through PCBA', 'Assemble prototype boards to evaluate component fit, assembly feasibility, and circuit function.'],
  ['Prepare for Production', 'Define production quantities, manufacturing specifications, and acceptance criteria for the next build.'],
];

const faqs = [
  ['What files do I need to submit for a PCB prototype quote?', 'You need to provide the latest Gerber files, the requested quantity, and key fabrication specifications. If possible, provide any supporting drawings, stackup, or special requirements needed to define the build.'],
  ['Is a custom PCB prototype available?', 'Yes! You can submit the required material, construction, mechanical features, and other special requirements with your files. These will need to be assessed for the proposed board.'],
  ['How are the quantity and lead time assured?', 'You should indicate the number of boards needed and the delivery date. The order quantity and manufacturing lead time are subject to the project needs and the manufacturing ability. Before accepting your quotation, check the dates and shipping details for manufacturing.'],
  ['What is the difference between a prototype PCB and a production PCB?', 'A prototype PCB is a small production run of one or more boards to test a new design, design revision, or manufacturing requirements. A production PCB is manufactured in high quantities based on a design that is released. Prototype builds enable more design freedom and DFM iterations, and production is about consistency and delivery.'],
  ['What are the inspections and tests required for a prototype PCB?', 'Inspection and testing are dependent on the requirements for the board and the purpose of the evaluation. Impedance verification or other special checks may be conducted separately and are subject to an additional agreement.'],
  ['How should I submit a revised prototype PCB design?', 'Make relevant manufacturing changes to the files, note the new design revision, and record what has changed from the previous version. Clearly mark and verify the new build file package prior to production.'],
  ['When should I consider quick-turn PCB manufacturing?', 'Look at quick-turn PCB if your project requires a quicker time to market. Prototype PCB refers to the purpose of the build, while Quick-Turn PCB focuses on reducing fabrication lead time.'],
];

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt('/prototype-pcb/');
  if (!entry || entry.__typename !== 'Page') notFound();
  return metadata(entry);
}

function QuoteLink({ children = 'Request a Quote' }: { children?: ReactNode }) {
  return <a className="prototype-quote-link" href="/contact/">{children}</a>;
}

function LineIcon({ variant }: { variant: number }) {
  const paths = [
    <><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" /></>,
    <><path d="M5 4h14v16H5z" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    <><path d="M4 7h16M7 4v6m10-6v6M5 12h14v8H5z" /></>,
    <><path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7z" /><path d="m9 12 2 2 4-4" /></>,
  ];
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[variant % paths.length]}</svg>;
}

function RequirementIcon({ kind }: { kind: number }) {
  if (kind === 0) return <svg xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 55 55" fill="none">
    <path d="M48 18.5634L27.54 31.4372L8 18.5634L27.54 5L48 18.5634Z" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
    <path d="M48 27.7587L27.54 40.6325L8 27.7587" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
    <path d="M48 37.0228L27.54 49.8966L8 37.0228" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
  </svg>;
  if (kind === 1) return <svg xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 55 55" fill="none">
    <path d="M8 14.0506V6H48V14.0506" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
    <path d="M8 41.1367V49.1865H48V41.1367" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
    <path d="M13.6604 6H42.3396V49.1864H13.6604V6Z" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
    <path d="M21.3601 26.9645H36.5081" strokeWidth="2" strokeMiterlimit="10" stroke="#1D63E6" />
    <path d="M16.8053 26.9645C18.9487 27.76 21.6076 29.117 23.2559 30.554L21.9577 26.9645L23.2559 23.3759C21.6076 24.8128 18.9487 26.1698 16.8053 26.9645Z" fill="#1D63E6" />
    <path d="M36.2047 26.9645C35.4161 26.1758 35.0402 24.6166 35.0093 23.5343C36.0908 24.9871 37.4953 26.2543 39.1957 26.9645C37.4961 27.6445 36.1527 28.9886 35.0093 30.3947C35.1021 29.2362 35.3851 27.8294 36.2047 26.9645Z" fill="#1D63E6" />
  </svg>;
  if (kind === 2) return <svg xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 55 55" fill="none">
    <path d="M12.9931 38.6624H24.3695L31.1954 27.1592L24.3695 15.6565H12.9931" strokeWidth="2" strokeMiterlimit="10" strokeLinejoin="bevel" stroke="#1D63E6" />
    <path d="M42.5718 27.1589H31.1954" strokeWidth="2" strokeMiterlimit="10" strokeLinejoin="bevel" stroke="#1D63E6" />
    <path d="M12.9931 15.6562C12.9931 17.035 11.8754 18.1528 10.4966 18.1528C9.11775 18.1528 8 17.035 8 15.6562C8 14.2774 9.11775 13.1597 10.4966 13.1597C11.8754 13.1597 12.9931 14.2774 12.9931 15.6562Z" strokeWidth="2" strokeMiterlimit="10" strokeLinejoin="bevel" stroke="#1D63E6" />
    <path d="M48 27.1589C48 28.5377 46.8822 29.6555 45.5034 29.6555C44.1246 29.6555 43.0069 28.5377 43.0069 27.1589C43.0069 25.7801 44.1246 24.6624 45.5034 24.6624C46.8822 24.6624 48 25.7801 48 27.1589Z" strokeWidth="2" strokeMiterlimit="10" strokeLinejoin="bevel" stroke="#1D63E6" />
    <path d="M12.9931 38.6623C12.9931 40.0412 11.8754 41.1589 10.4966 41.1589C9.11775 41.1589 8 40.0412 8 38.6623C8 37.2835 9.11775 36.1658 10.4966 36.1658C11.8754 36.1658 12.9931 37.2835 12.9931 38.6623Z" strokeWidth="2" strokeMiterlimit="10" strokeLinejoin="bevel" stroke="#1D63E6" />
    <path d="M34.0001 10V18.7217M34.0001 35.5969V44.3186" strokeWidth="2" strokeMiterlimit="10" strokeLinejoin="bevel" stroke="#1D63E6" />
  </svg>;
  return <svg xmlns="http://www.w3.org/2000/svg" width="55" height="55" viewBox="0 0 55 55" fill="none">
    <path d="M43.9183 49H11L11.0002 6H32.0414C36.68 10.6386 39.2807 13.2393 43.9184 17.8771L43.9183 49Z" strokeWidth="2" strokeMiterlimit="10" stroke="#1D63E6" />
    <path d="M32.041 17.8771H43.9181L32.041 6V17.8771Z" strokeWidth="2" strokeMiterlimit="10" strokeLinejoin="bevel" stroke="#1D63E6" />
    <path d="M17.761 27H38.7134M17.761 34H33.3085M17.761 41H29.6388" strokeWidth="2" strokeMiterlimit="10" stroke="#1D63E6" />
  </svg>;
}

function CheckIcon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden="true">
    <path d="M16 7.81429V8.50429C15.9991 10.1216 15.4754 11.6953 14.507 12.9907C13.5386 14.286 12.1775 15.2336 10.6265 15.6922C9.07557 16.1508 7.41794 16.0957 5.90085 15.5352C4.38376 14.9747 3.08849 13.9389 2.20822 12.5821C1.32795 11.2253 0.909843 9.62034 1.01626 8.00653C1.12267 6.39271 1.7479 4.85654 2.79871 3.6271C3.84951 2.39766 5.26959 1.54083 6.84714 1.1844C8.42469 0.827975 10.0752 0.991046 11.5525 1.64929" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
    <path d="M16 2.50439L8.5 10.0119L6.25 7.76189" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
  </svg>;
}

function ProcessIcon({ step }: { step: number }) {
  const icon = [
    <><path d="M37 22V42M45.3332 30.3333L36.9999 22L28.6666 30.3333M52 42V48.6667C52 49.5507 51.6488 50.3986 51.0237 51.0237C50.3986 51.6488 49.5507 52 48.6667 52H25.3333C24.4493 52 23.6014 51.6488 22.9763 51.0237C22.3512 50.3986 22 49.5507 22 48.6667V42" /></>,
    <><path d="M22 28.6666V25.3333C22 24.4493 22.3512 23.6014 22.9763 22.9763C23.6014 22.3512 24.4493 22 25.3333 22H28.6666M45.3334 22H48.6667C49.5507 22 50.3986 22.3512 51.0237 22.9763C51.6488 23.6014 52 24.4493 52 25.3333V28.6666M52 45.333V48.6663C52 49.5504 51.6488 50.3982 51.0237 51.0233C50.3986 51.6485 49.5507 51.9997 48.6667 51.9997H45.3334M28.6666 51.9997H25.3333C24.4493 51.9997 23.6014 51.6485 22.9763 51.0233C22.3512 50.3982 22 49.5504 22 48.6663V45.333M41.9999 37C41.9999 39.7614 39.7613 42 36.9999 42C34.2385 42 31.9999 39.7614 31.9999 37C31.9999 34.2386 34.2385 32 36.9999 32C39.7613 32 41.9999 34.2386 41.9999 37ZM43.6667 43.6667L40.5 40.5" /></>,
    <><path d="M41.0467 27.4542C40.772 27.7345 40.618 28.1114 40.618 28.504C40.618 28.8965 40.772 29.2734 41.0467 29.5538L43.4462 31.9533C43.7266 32.228 44.1035 32.382 44.496 32.382C44.8886 32.382 45.2655 32.228 45.5458 31.9533L50.2038 27.2967C50.6837 26.8138 51.4981 26.9668 51.678 27.6237C52.1311 29.2716 52.1055 31.0146 51.6042 32.6485C51.1029 34.2825 50.1466 35.7398 48.8472 36.8501C47.5478 37.9604 45.9591 38.6776 44.267 38.9179C42.5748 39.1582 40.8492 38.9116 39.2921 38.207L27.4296 50.0695C26.833 50.6659 26.0239 51.0009 25.1803 51.0008C24.3367 51.0006 23.5277 50.6654 22.9313 50.0687C22.3348 49.4721 21.9999 48.663 22 47.8194C22.0001 46.9758 22.3354 46.1668 22.932 45.5704L34.7945 33.7079C34.0899 32.1508 33.8433 30.4252 34.0836 28.7331C34.3239 27.0409 35.0411 25.4522 36.1514 24.1528C37.2617 22.8534 38.7191 21.8971 40.353 21.3958C41.9869 20.8945 43.7299 20.8689 45.3778 21.322C46.0347 21.5019 46.1877 22.3148 45.7063 22.7977L41.0467 27.4542Z" /></>,
    <><path d="M31.3745 18H42.6245C43.66 18 44.4995 18.8395 44.4995 19.875V23.625C44.4995 24.6605 43.66 25.5 42.6245 25.5H31.3745C30.339 25.5 29.4995 24.6605 29.4995 23.625V19.875C29.4995 18.8395 30.339 18 31.3745 18ZM44.5 21.75H48.25C49.2446 21.75 50.1984 22.1451 50.9016 22.8483C51.6049 23.5516 52 24.5054 52 25.5V51.75C52 52.7446 51.6049 53.6984 50.9016 54.4016C50.1984 55.1049 49.2446 55.5 48.25 55.5H25.75C24.7554 55.5 23.8016 55.1049 23.0983 54.4016C22.3951 53.6984 22 52.7446 22 51.75V25.5C22 24.5054 22.3951 23.5516 23.0983 22.8483C23.8016 22.1451 24.7554 21.75 25.75 21.75H29.5M31.3748 40.5L35.1248 44.25L42.6248 36.75" /></>,
    <><path d="M36.2104 52.5755V36.7861M42.5264 44.6808L45.6842 47.8387L52 41.5229M50.4209 35.4077V30.4704C50.4203 29.9166 50.2741 29.3727 49.997 28.8933C49.7199 28.4138 49.3215 28.0157 48.8419 27.7388L37.7894 21.4231C37.3093 21.1459 36.7648 21 36.2104 21C35.6561 21 35.1116 21.1459 34.6315 21.4231L23.5789 27.7388C23.0994 28.0157 22.701 28.4138 22.4239 28.8933C22.1468 29.3727 22.0006 29.9166 22 30.4704V43.1019C22.0008 43.6554 22.1472 44.199 22.4243 44.6781C22.7014 45.1572 23.0996 45.5551 23.5789 45.8319L34.6315 52.1476C35.1114 52.425 35.6559 52.5712 36.2102 52.5715C36.7645 52.5718 37.3092 52.4261 37.7894 52.1492L39.8736 50.9603M22.458 28.8916L36.2106 36.7863L49.9631 28.8916M29.1052 24.5811L43.3109 32.7094" /></>,
  ];
  return <svg xmlns="http://www.w3.org/2000/svg" width="73" height="73" viewBox="0 0 73 73" fill="none" aria-hidden="true">
    <circle cx="36.5" cy="36.5" r="36" fill="white" stroke="#D8E5ED" />
    <g strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1264D5">{icon[step]}</g>
  </svg>;
}

export default async function PrototypePcbPage() {
  const entry = await entryAt('/prototype-pcb/');
  if (!entry || entry.__typename !== 'Page') notFound();
  const [hero, designReview, evaluationImage] = await pageImages(entry.content || '');

  return <div className="project-home prototype-page">
    <section className="prototype-hero">
      {hero && <img className="prototype-hero-image" src={hero} alt="Prototype circuit boards ready for design validation" fetchPriority="high" />}
      <div className="prototype-wrap prototype-hero-copy">
        <h1>Prototype PCB</h1>
        <p>Build and verify your PCB design before moving into production.</p>
        <QuoteLink />
      </div>
    </section>

    <section className="prototype-intro prototype-wrap">
      <h2>Prototype PCB Manufacturing for Design Validation</h2>
      <p>Prototype PCB manufacturing produces a small number of boards to validate a new design, evaluate revisions, and identify fabrication issues before larger production quantities. It gives your team a chance to review design and manufacturing requirements before the next stage.</p>
    </section>

    <section className="prototype-section prototype-capabilities">
      <div className="prototype-wrap">
        <h2>Prototype PCB Capabilities</h2>
        <div className="prototype-table-scroll"><table className="prototype-table">
          <thead><tr><th>Parameter</th><th>Overall Company Capability</th></tr></thead>
          <tbody>{capabilities.map(([name, value]) => <tr key={name}><th scope="row">{name}</th><td>{value}</td></tr>)}</tbody>
        </table></div>
      </div>
    </section>

    <section className="prototype-section prototype-requirements">
      <div className="prototype-wrap">
        <h2>Define Your Custom PCB Prototype Requirements</h2>
        <p className="prototype-lead">For a custom PCB prototype quote, identify the requirements that determine how the board should be built.</p>
        <div className="prototype-requirement-grid">{requirements.map(([title, copy], index) => <article className="prototype-requirement" key={title}>
          <span className="prototype-icon"><RequirementIcon kind={index} /></span><div><h3>{title}</h3><p>{copy}</p></div>
        </article>)}</div>
      </div>
    </section>

    <section className="prototype-section prototype-review">
      <div className="prototype-wrap">
        <h2 className="prototype-review-title">Engineering Review and Bare Board Inspection</h2>
        <div className="prototype-split">
          {designReview && <img className="prototype-feature-image" src={designReview} alt="PCB design reviewed before prototype fabrication" loading="lazy" />}
          <div className="prototype-review-copy">
            <article><h3>Clarify the Build Specification</h3><p>The review can include file revision, layer structure, material, thickness, copper weight, drilling, outlines, and other specified features. Clarify any requirement that is not clear in the submitted documents.</p></article>
            <article><h3>Agree on Inspection Requirements</h3><p>Completed bare boards are subject to inspections and tests based on project requirements. Specify electrical, impedance, dimensional checks, or records needed for the quote.</p></article>
          </div>
        </div>
      </div>
    </section>

    <section className="prototype-section prototype-evaluation">
      <div className="prototype-wrap">
        <h2>What Can Be Evaluated During Prototype PCB Development?</h2>
        <div className="prototype-table-scroll"><table className="prototype-table prototype-evaluation-table">
          <thead><tr><th>Review Area</th><th>What to Evaluate</th></tr></thead>
          <tbody>{evaluations.map(([area, detail]) => <tr key={area}><th scope="row">{area}</th><td>{detail}</td></tr>)}</tbody>
        </table></div>
      </div>
    </section>

    <section className="prototype-section prototype-cost">
      <div className="prototype-wrap">
        <h2>PCB Prototype Cost and Lead Time</h2>
        <p className="prototype-lead">The prototype cost and lead time for the PCB will vary based on the board specifications, quantity, and delivery timeline. Defining project details can aid in obtaining an accurate quote and scheduling.</p>
        <div className="prototype-cost-grid">
          <div className="prototype-cost-list"><h3>Factors Affecting Prototype PCB Cost</h3><ul>{costFactors.map(item => <li key={item}><CheckIcon />{item}</li>)}</ul></div>
          <div className="prototype-note-card"><h3>Share Your Required Schedule</h3><p>The manufacturing lead time will be based on your board specification, production need, and capacity. When planning your project, shipping time and delivery arrangements need to be taken into account.</p><h3>Need a Faster Build?</h3><p>Prototype describes the purpose of the build; quick-turn describes a lead-time requirement. If timing is critical, explore Quick-Turn PCB and identify your deadline with the project submission. The applicable timing must be confirmed for your specifications.</p><a href="/quick-turn-pcb/">Explore Quick-Turn PCB <span aria-hidden="true">→</span></a></div>
        </div>
      </div>
    </section>

    <section className="prototype-section prototype-quote-prep">
      <div className="prototype-wrap">
        <h2>Preparing for Your Prototype PCB Quote</h2>
        <div className="prototype-prep-grid">
          <article><h3>Core Quote Information</h3>{quoteItems.map(([title, copy]) => <div className="prototype-prep-item" key={title}><h4>{title}</h4><p>{copy}</p></div>)}</article>
          <article><h3>Additional Information (If Applicable)</h3><ul>{['Stackup and impedance requirements', 'Critical dimensions, tolerances, and drawings', 'Panel layout, slots, V-cut, and special features', 'Inspection requirements and requested records'].map(item => <li key={item}><CheckIcon />{item}</li>)}</ul></article>
        </div>
      </div>
    </section>

    <section className="prototype-section prototype-process">
      <div className="prototype-wrap">
        <h2>Prototype PCB Fabrication Process</h2>
        <ol>{process.map(([title, copy], index) => <li key={title}><span className="prototype-step-icon"><ProcessIcon step={index} /></span><b>0{index + 1}</b><h3>{title}</h3><p>{copy}</p></li>)}</ol>
      </div>
    </section>

    <section className="prototype-section prototype-next">
      <div className="prototype-wrap prototype-split">
        {evaluationImage && <img className="prototype-feature-image" src={evaluationImage} alt="PCB assembly used to evaluate a prototype design" loading="lazy" />}
        <div className="prototype-next-copy"><h2>From Prototype Evaluation to the Next Build</h2><p>Use the prototype results to decide whether to revise the design, proceed to assembly, or release the board for subsequent production.</p>
          {nextSteps.map(([title, copy]) => <article className="prototype-next-step" key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
    </section>

    <section className="prototype-section prototype-faq">
          <div className="prototype-wrap"><h2>Prototype PCB FAQs</h2><div className="prototype-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<svg className="prototype-faq-chevron" xmlns="http://www.w3.org/2000/svg" width="19" height="11" viewBox="0 0 19 11" fill="none" aria-hidden="true"><path d="M17.3334 9.3335L9.33337 1.3335L1.33337 9.3335" strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round" stroke="#717171" /></svg></summary><p>{answer}</p></details>)}</div></div>
    </section>

    <section className="prototype-cta" id="prototype-quote"><div className="prototype-wrap"><h2>Ready to Build Your Prototype PCB?</h2><p>Upload your files and get a quotation for your prototype build.</p><QuoteLink>Get a Quote</QuoteLink></div></section>
  </div>;
}
