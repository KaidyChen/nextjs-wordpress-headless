import { decode } from 'he';
import { blogCards, safeLink, type BlogCard } from '../lib/homepage';
import { mediaUrl } from '../lib/media';
import { QuoteSection } from './quote-section';

const imagePath = (name: string) => `/media/2026/12/${name}`;

function Picture({ name, alt, className }: { name: string; alt: string; className?: string }) {
  return <img className={className} src={imagePath(name)} alt={alt} loading="lazy" />;
}

function Arrow({ className }: { className?: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function CheckIcon() {
  return <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.2" />
    <path d="m5.4 8.1 1.7 1.7 3.5-3.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function FileGlyph({ kind, className }: { kind: 'upload' | 'check' | 'info'; className?: string }) {
  const sw = 1.75;
  const sc = '#1D63E6';
  if (kind === 'upload') {
    return <svg className={className} aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M9.875 0.875V12.875" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" stroke={sc} />
      <path d="M14.875 5.875L9.875 0.875L4.875 5.875" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" stroke={sc} />
      <path d="M18.875 12.875V16.875C18.875 17.4054 18.6643 17.9141 18.2892 18.2892C17.9141 18.6643 17.4054 18.875 16.875 18.875H2.875C2.34457 18.875 1.83586 18.6643 1.46079 18.2892C1.08571 17.9141 0.875 17.4054 0.875 16.875V12.875" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" stroke={sc} />
    </svg>;
  }
  if (kind === 'check') {
    return <svg className={className} aria-hidden="true" width="18" height="22" viewBox="0 0 18 22" fill="none">
      <path d="M7.375 20.875H2.875C2.34457 20.875 1.83586 20.6643 1.46079 20.2892C1.08571 19.9141 0.875 19.4054 0.875 18.875V2.87501C0.875 2.34457 1.08571 1.83587 1.46079 1.46079C1.83586 1.08572 2.34457 0.875007 2.875 0.875007H10.875C11.1919 0.87423 11.5058 0.936217 11.7986 1.05739C12.0914 1.17857 12.3573 1.35653 12.581 1.58101L16.169 5.16901C16.3935 5.39268 16.5714 5.65859 16.6926 5.9514C16.8138 6.24421 16.8758 6.55812 16.875 6.87501V12.875" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" stroke={sc} />
      <path d="M10.875 0.875V5.875C10.875 6.14022 10.9804 6.39457 11.1679 6.58211C11.3554 6.76964 11.6098 6.875 11.875 6.875H16.875" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" stroke={sc} />
      <path d="M10.875 18.875L12.875 20.875L16.875 16.875" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" stroke={sc} />
    </svg>;
  }
  return <svg className={className} aria-hidden="true" width="18" height="22" viewBox="0 0 18 22" fill="none">
    <path d="M2.875 20.875C2.34457 20.875 1.83586 20.6643 1.46079 20.2892C1.08571 19.9141 0.875 19.4054 0.875 18.875V2.875C0.875 2.34457 1.08571 1.83586 1.46079 1.46079C1.83586 1.08572 2.34457 0.875003 2.875 0.875003H10.875C11.1916 0.87449 11.5051 0.936605 11.7975 1.05777C12.09 1.17894 12.3556 1.35676 12.579 1.581L16.167 5.169C16.3918 5.39251 16.5702 5.65835 16.6917 5.95116C16.8132 6.24398 16.8755 6.55797 16.875 6.875V18.875C16.875 19.4054 16.6643 19.9141 16.2892 20.2892C15.9141 20.6643 15.4054 20.875 14.875 20.875H2.875Z" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" stroke={sc} />
    <path d="M8.875 15.875H8.885" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" stroke={sc} />
    <path d="M5.97461 7.87517C6.21459 7.2138 6.67938 6.65781 7.28774 6.3044C7.8961 5.95098 8.60932 5.82263 9.30272 5.94177C9.99612 6.06091 10.6256 6.41997 11.0811 6.95618C11.5366 7.49238 11.7892 8.17163 11.7946 8.87517C11.7946 10.8752 8.79461 11.8752 8.79461 11.8752" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" stroke={sc} />
  </svg>;
}

function PinIcon({ className }: { className?: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 22 27" fill="none">
    <path d="M20.6667 10.6665C20.6667 16.9078 13.7429 23.4078 11.4179 25.4153C11.2013 25.5781 10.9377 25.6662 10.6667 25.6662C10.3957 25.6662 10.132 25.5781 9.91541 25.4153C7.59041 23.4078 0.666656 16.9078 0.666656 10.6665C0.666656 8.01434 1.72023 5.4708 3.59559 3.59544C5.47095 1.72007 8.01449 0.666504 10.6667 0.666504C13.3188 0.666504 15.8624 1.72007 17.7377 3.59544C19.6131 5.4708 20.6667 8.01434 20.6667 10.6665Z" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14.416 10.6675C14.416 12.7385 12.7371 14.4175 10.666 14.4175C8.59498 14.4175 6.91605 12.7385 6.91605 10.6675C6.91605 8.59641 8.59498 6.91748 10.666 6.91748C12.7371 6.91748 14.416 8.59641 14.416 10.6675Z" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function ProcessIcon({ kind }: { kind: string }) {
  return <svg className="process-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {kind === 'upload' && <><path d="M12 15V4m0 0L8 8m4-4 4 4" /><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /></>}
    {kind === 'review' && <><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4.5 4.5" /></>}
    {kind === 'order' && <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h4M9 12h6M9 16h4" /></>}
    {kind === 'production' && <><path d="M3 20V9l6 3V9l6 3V6h6v14z" /><path d="M7 16h2M13 16h2M19 10h1" /></>}
    {kind === 'delivery' && <><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>}
  </svg>;
}

function plainText(value: string) {
  return decode(value.replace(/<[^>]*>/g, '').trim());
}

type HomePost = {
  key: string;
  title: string;
  href?: string;
  image?: string;
  alt?: string;
  excerpt?: string;
  date?: string | null;
};

const staticPosts: HomePost[] = [
  {
    key: 'solder-wetting',
    title: 'How to Avoid Poor Solder Wetting in PCB Soldering',
    href: '/blog/',
    image: imagePath('57.webp'),
    alt: 'PCB soldering close-up',
    excerpt: 'One weak solder joint can kill an entire production run. Poor solder wetting is one of the most common issues in the soldering process, which',
  },
  {
    key: 'lead-free-solder',
    title: 'Lead Solder vs Lead-Free Solder',
    href: '/blog/',
    image: imagePath('58.webp'),
    alt: 'Solder joints on a printed circuit board',
    excerpt: 'Lead solder has been the mainstream choice in PCB manufacturing for the past few decades due to its economical and low melting point. However, with',
  },
  {
    key: 'capacitors',
    title: 'How to Discharge Capacitors Safely',
    href: '/blog/',
    image: imagePath('59.webp'),
    alt: 'Assembled PCB with capacitors',
    excerpt: 'PCB capacitors are critical passive components that are frequently utilized in different circuits. Its function is similar to a battery, but it has a limited electrical energy',
  },
];

function BlogList({ posts }: { posts: HomePost[] }) {
  return <section className="home-section section-blog" id="latest-blog">
    <div className="home-inner">
      <h2>Latest Blog</h2>
      <div className="blog-grid">
        {posts.map(post => <article className="blog-card" key={post.key}>
          {post.image && <a className="blog-image" href={post.href} aria-label={post.title}>
            <img src={post.image} alt={post.alt || post.title} loading="lazy" />
          </a>}
          <div className="blog-card-content">
            {post.date && <time dateTime={post.date}>{post.date}</time>}
            <h3>{post.href ? <a href={post.href}>{post.title}</a> : post.title}</h3>
            <span className="blog-rule" aria-hidden="true" />
            {post.excerpt && <p>{post.excerpt}</p>}
            {post.href && <a className="blog-read-more" href={post.href}>Read more <Arrow /></a>}
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

const heroChecks = ['PCB Design', 'PCB Fabrication', 'Component Sourcing', 'PCB Assembly', 'Testing'];

type Service = {
  number: string;
  title: string;
  image: string;
  specs: [string, string][];
  primary: string;
};

const services: Service[] = [
  {
    number: '01',
    title: 'PCB Manufacturing Services',
    image: 'PCB-Manufacturing-Services.webp',
    specs: [
      ['Board Types:', 'Rigid, Flex, HDI, Rigid-Flex'],
      ['Layers:', 'Up to 18 Layers'],
      ['Copper Weight:', '0.5–5 oz'],
      ['Materials:', 'FR-4, CEM-1, Aluminum'],
      ['Surface Finishes:', 'HASL, ENIG, OSP, Immersion Silver, Immersion Tin'],
    ],
    primary: 'Get a PCB Quote',
  },
  {
    number: '02',
    title: 'PCB Assembly Services',
    image: 'PCB-Assembly-Services.webp',
    specs: [
      ['Assembly Types:', 'SMT, Through-Hole, Mixed Technology'],
      ['Component Sourcing:', 'Customer-Supplied, Turnkey'],
      ['Testing & Inspection:', 'AOI, X-Ray, Flying Probe Testing'],
      ['Production:', 'Prototype to High Volume'],
      ['Quick-Turn:', 'As Fast as 24 Hours'],
    ],
    primary: 'Get a PCBA Quote',
  },
  {
    number: '03',
    title: 'Design & Engineering Support',
    image: 'Design-Engineering-Support.webp',
    specs: [
      ['DFM / DFA Review:', 'Manufacturability & Assembly Feasibility'],
      ['Stackup Design:', 'Layer Stackup & Material Selection'],
      ['Impedance Control:', 'Controlled Impedance & Signal Integrity'],
      ['Design File Review:', 'Gerber, BOM'],
      ['Engineering Expertise:', 'Practical Support from PCB Experts'],
    ],
    primary: 'Talk to an Engineer',
  },
];

type Capability = { title: string; image: string; points: string[] };

const pcbCapabilities: Capability[] = [
  { title: 'Rigid PCB', image: 'Rigid-PCB.webp', points: ['FR-4, CEM-1, CEM-3, Aluminum', '0.3–5.0 mm board thickness'] },
  { title: 'Flexible PCB', image: 'Flexible-PCB.webp', points: ['Polyimide flexible substrates', 'Stiffener support'] },
  { title: 'Rigid-Flex PCB', image: 'Rigid-Flex-PCB.webp', points: ['Integrated rigid and flexible structures', 'Custom stackups and layouts'] },
  { title: 'HDI PCB', image: 'HDI-PCB.webp', points: ['Microvia technology', 'High-density interconnect designs'] },
  { title: 'High-Frequency PCB', image: 'High-Frequency-PCB.webp', points: ['High-frequency materials', 'Controlled impedance'] },
];

const assemblyRows: Capability[][] = [
  [
    { title: 'SMT Assembly', image: 'SMT-Assembly.webp', points: ['Fine-pitch component placement', 'Precision reflow soldering'] },
    { title: 'Through-Hole Assembly', image: 'Through-Hole-Assembly.webp', points: ['Strong mechanical bond', 'Flexible component options'] },
    { title: 'Mixed Technology', image: 'Mixed-Technology.webp', points: ['SMT and through-hole assembly', 'Flexible component placement'] },
    { title: 'BGA Assembly', image: 'BGA-Assembly.webp', points: ['Fine-pitch BGA placement', 'X-Ray inspection'] },
  ],
  [
    { title: 'DIP Assembly', image: 'DIP-Assembly.webp', points: ['Through-hole components', 'Robust connections'] },
    { title: 'Low Volume PCB Assembly', image: 'Low-Volume-PCB-Assembly.webp', points: ['Prototype & small batch', 'Flexible quantities'] },
    { title: 'Middle Volume PCB Assembly', image: 'Middle-Volume-PCB-Assembly.webp', points: ['Scalable production', 'Cost efficiency'] },
    { title: 'High Volume PCB Assembly', image: 'High-Volume-PCB-Assembly.webp', points: ['Mass production', 'High efficiency'] },
  ],
  [
    { title: 'Prototype PCB Assembly', image: 'Prototype-PCB-Assembly.webp', points: ['Quick turnaround', 'Design validation'] },
    { title: 'Turnkey PCB Assembly', image: 'Turnkey-PCB-Assembly.webp', points: ['Component sourcing', 'Complete assembly'] },
    { title: 'Consigned PCB Assembly', image: 'Consigned-PCB-Assembly.webp', points: ['Customer-supplied parts', 'Flexible production'] },
  ],
];

const stats = [
  { value: '20', unit: '', label: 'Years of Experience' },
  { value: '2', unit: '', label: 'Manufacturing Facilities' },
  { value: '29,500', unit: '', label: 'sqm' },
  { value: '6,000+', unit: '', label: 'Global Customers' },
  { value: '100+', unit: '', label: 'Countries Served' },
  { value: '99.60%', unit: '', label: 'First-Pass Yield' },
];

const certifications: [string, string][] = [
  ['ISO-90012015.webp', 'ISO 9001:2015'],
  ['ISO-14001.webp', 'ISO 14001'],
  ['ISO-134852016.webp', 'ISO 13485:2016'],
  ['IPC.webp', 'IPC'],
  ['RoHS.webp', 'RoHS'],
  ['REACH.webp', 'REACH'],
  ['UL.webp', 'UL'],
];

const industries: [string, string][] = [
  ['Industrial-Electronics.webp', 'Industrial Electronics'],
  ['Telecommunications.webp', 'Telecommunications'],
  ['Automotive-Electronics.webp', 'Automotive Electronics'],
  ['Medical-Electronics.webp', 'Medical Electronics'],
  ['Consumer-Electronics.webp', 'Consumer Electronics'],
  ['IoT-Wearables.webp', 'IoT & Wearables'],
  ['Power-Energy-Electronics.webp', 'Power & Energy Electronics'],
  ['LED-Lighting.webp', 'LED & Lighting'],
  ['Aerospace-Electronics.webp', 'Aerospace Electronics'],
  ['Security-Surveillance.webp', 'Security & Surveillance'],
  ['Robotics-Automation.webp', 'Robotics & Automation'],
  ['Renewable-Energy-Systems.webp', 'Renewable Energy Systems'],
];

const testimonials = [
  {
    image: 'David-Hardware-Engineer.webp',
    name: 'David',
    role: 'Hardware Engineer',
    quote: 'MOKOPCB provides consistent and stable PCB quality, and the circuit boards fully meet design requirements. Whether for prototyping or mass production, it is a reliable option.',
  },
  {
    image: 'Sarah-Procurement-Manager.webp',
    name: 'Sarah',
    role: 'Procurement Manager',
    quote: 'They have an easy quotation procedure and clear, smooth communication on price and lead time. A single manufacturer for PCB fabrication and assembly also makes the procurement process much easier.',
  },
  {
    image: 'Emily-Project-Manager.webp',
    name: 'Emily',
    role: 'Project Manager',
    quote: 'The MOKOPCB expert team has been very responsive throughout the entire project, particularly when it came to our requests to make changes or adjustments. They also helped to keep things on track. Overall, the entire process, from placing the order to delivery, went very smoothly.',
  },
  {
    image: 'Michael-Electrical-Engineer.webp',
    name: 'Michael',
    role: 'Electrical Engineer',
    quote: 'The engineering team was very helpful in reviewing our designs and resolving any manufacturing concerns before going to mass production. Their technical feedback has saved us from needless revisions and possible delays.',
  },
];

const knowledgeLinks = [
  'What Is a PCB?',
  'What Is PCBA?',
  'PCB vs PCBA',
  'PCB Manufacturing Process',
  'PCB Assembly Process',
  'SMT vs Through-Hole Assembly',
];

const faqs = [
  {
    question: 'Which one should I begin with: PCB manufacturing, PCB assembly, or PCB design?',
    answer: 'Begin by starting with the service that aligns with the stage the project is in:\nPCB Manufacturing — This path is for making bare boards. Submit your Gerber files for a quote on your PCB.\nPCB Assembly — This is taken when components need to be attached to the board. In order to calculate the PCB fabrication and assembly needs, a typical quote for a PCBA includes the Gerber and BOM files.\nPCB Design & Engineering — This path is for you if you have not yet decided on your board design or layout, and you need design, layout, or engineering assistance prior to manufacturing.',
  },
  {
    question: 'What is the difference between a PCB quote and a PCBA quote?',
    answer: 'A PCB quote covers bare PCB fabrication, while a PCBA quote covers the bare PCB and component assembly costs. To request a PCB quote, send your Gerber files to determine the board fabrication requirements. To obtain a PCBA quote, send us your Gerber and BOM to identify the PCB manufacturing, component, and assembly needs. If you have other files, like a CPL (Pick-and-Place) file or an assembly drawing, the more you can provide, the better the engineering review will be.',
  },
  {
    question: 'What files do I need to prepare for a PCB quote or PCBA quote?',
    answer: 'Whether required for PCB fabrication or PCBA, the necessary files vary.\nPCB Manufacturing: Provide the Gerber files at a minimum to get a quote for a PCB.\nPCBA: At a minimum, send the Gerber files and BOM (Bill of Materials) to get a quote for PCBA. Engineering evaluation can also be assisted by a CPL (Pick-and-Place) file or assembly drawing (if available).',
  },
  {
    question: "If my design files aren't complete, which service should I use?",
    answer: "If your design files aren't complete, start with what you have. Upload available files, specifications, or design requirements, and we will examine your project and identify the service route for your project. For design, layout, DFM, or engineering support before manufacturing, choose PCB Design & Engineering.",
  },
  {
    question: 'What types of PCBs can MOKOPCB manufacture?',
    answer: 'We produces a wide variety of PCB types to suit various mechanical, electrical, thermal, space, and application specifications:\nRigid PCB: Designed for applications that need a stable, non-flexible board structure.\nFlexible PCB: Designed for applications that need to be bent, folded, or for space-saving design.\nRigid-Flex PCB: A design that combines rigid and flexible sections in a single PCB.\nHDI PCB: For compact, high-density designs requiring fine features and advanced interconnection technology.\nSpecialty PCB: For applications requiring specific materials, thermal performance, electrical properties, or other specialized characteristics, such as high-frequency PCBs.',
  },
  {
    question: 'What surface finishes are available for PCBs?',
    answer: 'We provides several types of PCB surface finishes that suit various solderability, reliability, cost, and application requirements, such as HASL, OSP, ENIG, ENEPIG, Immersion Silver (I-Ag), and Immersion Tin (I-Sn). The right finish is determined by the type of component, the board application, anticipated service environment, and production requirements.',
  },
  {
    question: 'What PCB files are accepted for PCB manufacturing and assembly?',
    answer: 'Standard files that can be used for PCB fabrication and assembly include Gerber files, drill files, BOMs (Bill of Materials), and pick-and-place (CPL) files. Other files are also available, if they exist and can be supplied to assist with engineering review and/or quotation.',
  },
  {
    question: 'What is the minimum order quantity for PCBs?',
    answer: 'MOKOPCB is able to produce PCBs from prototypes and small batches to high-volume production. Most PCB projects do not have MOQs, meaning customers can place orders as needed for their specific projects.',
  },
  {
    question: 'What is the lead time for PCB fabrication?',
    answer: 'We provides fast-turnaround PCB manufacturing services within 24 hours, and the standard lead time is 3-5 days. The real lead time depends on the type and number of PCBs, materials, specifications, and manufacturing complexity. A confirmed lead time can be provided after reviewing the project requirements.',
  },
  {
    question: 'Which assembly process should I use?',
    answer: 'Select the assembly process depending on the types of components, the design of the board, assembly requirements, and production requirements.\nSMT (Surface Mount Technology): Ideal for surface-mount components, compact designs, and high-density layouts.\nThrough-Hole Assembly: Best for through-hole components and designs that require robust mechanical connections.\nMixed Technology: Uses both SMT and through-hole components on the same PCB when needed.',
  },
  {
    question: 'Can PCB manufacturing and PCB assembly be handled together?',
    answer: 'Yes. We offers one-stop PCB and PCBA services, which enable you to obtain PCB fabrication and assembly from one source. Depending on the project requirements, the service may include PCB manufacturing, component sourcing, SMT and THT assembly, inspection and testing, etc., which can simplify the process of supplier coordination and project management.',
  },
  {
    question: 'What quality inspections are performed on PCBs and PCBAs?',
    answer: 'We uses multiple inspection and testing methods throughout PCB and PCBA production to identify manufacturing and assembly issues. These include AOI (Automated Optical Inspection), X-Ray inspection, and flying probe testing, depending on the product and process requirements. Quality control is applied in production to assist in ensuring the accuracy of manufacturing, soldering quality, component placement, and product reliability.',
  },
  {
    question: 'What quality standards and certifications does MOKOPCB follow?',
    answer: 'We adheres to relevant industry standards and quality requirements in the production and assembly of PCBs. We adhere to IPC standards, ISO 9001:2015, ISO 14001, ISO 13485:2016, UL, RoHS, and REACH standards. These standards and certifications help us maintain consistent manufacturing, quality management, environmental responsibility, and product compliance throughout our manufacturing practices.',
  },
  {
    question: 'What will be done to protect uploaded design and order data?',
    answer: "We are conscious of the protection of customer design files, project information, and order data. Uploaded documents are used in the assessment of project requirements, engineering review, quotation preparation, and order fulfillment. Only individuals from the engineering, quoting, production, and order departments of the project can access project information. Customer information is processed in compliance with MOKOPCB's relevant privacy and confidentiality procedures.",
  },
  {
    question: 'How do I check the status of my order and shipping?',
    answer: 'For all information related to your order, production, and delivery date, please consult your sales representative. Your salesperson will provide you with shipping and tracking information when your order is finalized and sent out. For any questions about your order or delivery, your sales representative can provide you with order updates and coordination as well.',
  },
  {
    question: 'Where and how can I find information about board types, assembly processes, and engineering guides?',
    answer: 'See the PCB Knowledge Hub for practical details on the various types of PCBs, materials, manufacturing processes, assembly techniques, PCB design, DFM, and engineering-related topics. The Knowledge Hub provides technical guides and reference information to assist in PCB selection and design, manufacturing, and assembly decision-making.',
  },
];

const designQuotes = [
  { kind: 'upload' as const, title: 'I Have Gerber Files', text: 'Upload Gerber files to get a PCB quote', action: 'Upload Files & Get PCB Quote' },
  { kind: 'check' as const, title: 'I Have Gerber + BOM', text: 'Upload Gerber and BOM files to get a PCBA quote', action: 'Upload Files & Get PCBA Quote' },
  { kind: 'info' as const, title: "Don't Have Files Ready?", text: 'View our file requirements to see what’s needed', action: 'View File Requirements' },
];

const processSteps = [
  { number: '01', title: 'Upload Files', icon: 'upload' },
  { number: '02', title: 'Engineering Review', icon: 'review' },
  { number: '03', title: 'Quote & Order', icon: 'order' },
  { number: '04', title: 'Production', icon: 'production' },
  { number: '05', title: 'Delivery', icon: 'delivery' },
];

function mapPosts(posts: BlogCard[]): HomePost[] {
  return posts.map(post => {
    const image = post.featuredImage?.node;
    const date = post.date ? new Date(post.date) : null;
    return {
      key: post.uri,
      title: plainText(post.title),
      href: safeLink(post.uri),
      image: image?.sourceUrl ? mediaUrl(image.sourceUrl) : undefined,
      alt: image?.altText || plainText(post.title),
      excerpt: post.excerpt ? plainText(post.excerpt) : undefined,
      date: date && !Number.isNaN(date.getTime())
        ? new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(date)
        : null,
    };
  });
}

function CapabilityCard({ item }: { item: Capability }) {
  return <article className="capability-card">
    <div className="capability-media"><Picture name={item.image} alt={item.title} /></div>
    <h4>{item.title}</h4>
    <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
    <a className="capability-quote" href="#quote">Quote Now</a>
  </article>;
}

export async function Homepage() {
  const latest = await blogCards();
  const posts = latest.length ? mapPosts(latest) : staticPosts;

  return <div className="project-home">
    <section className="home-hero">
      <div className="hero-art" aria-hidden="true" />
      <div className="hero-inner">
        <h1><span className="hero-line">ONE-STOP PCB</span><span className="hero-line hero-line-blue">MANUFACTURING AND ASSEMBLY</span></h1>
        <p className="hero-subtitle">From Design to Production</p>
        <ul className="hero-checks">
          {heroChecks.map(item => <li key={item}><CheckIcon />{item}</li>)}
        </ul>
        <a className="hero-cta" href="#quote">Quote Now</a>
      </div>
    </section>

    <QuoteSection />

    <section className="home-section section-services" id="services">
      <div className="home-inner">
        <h2>What We Serve</h2>
        <div className="service-grid">
          {services.map(service => <article className="service-card" key={service.title}>
            <Picture name={service.image} alt={service.title} />
            <div className="service-body">
              <h3><span>{service.number}</span>{service.title}</h3>
              <dl>
                {service.specs.map(([label, value]) => <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>)}
              </dl>
              <div className="service-actions">
                <a className="btn btn-blue" href="#quote">{service.primary}</a>
                <a className="btn btn-outline" href="#capabilities">Learn More</a>
              </div>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="home-section section-capabilities" id="capabilities">
      <div className="home-inner">
        <h2>PCB &amp; PCBA Manufacturing Capabilities</h2>
        <div className="capability-group">
          <h3 className="capability-title"><span aria-hidden="true" />PCB Manufacturing</h3>
          <div className="capability-grid five">
            {pcbCapabilities.map(item => <CapabilityCard item={item} key={item.title} />)}
          </div>
        </div>
        <div className="capability-group">
          <h3 className="capability-title"><span aria-hidden="true" />PCB Assembly</h3>
          <div className="capability-grid four">
            {assemblyRows[0].map(item => <CapabilityCard item={item} key={item.title} />)}
          </div>
          <div className="capability-grid four">
            {assemblyRows[1].map(item => <CapabilityCard item={item} key={item.title} />)}
          </div>
          <div className="capability-grid three">
            {assemblyRows[2].map(item => <CapabilityCard item={item} key={item.title} />)}
          </div>
        </div>
      </div>
    </section>

    <section className="home-section section-design-quote">
      <div className="home-inner">
        <h2>Get a Quote from Your Design Files</h2>
        <div className="design-quote-grid">
          {designQuotes.map(item => <article className="design-quote-card" key={item.title}>
            <span className="design-quote-icon"><FileGlyph kind={item.kind} /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <a className="btn btn-blue btn-wide" href="#quote">{item.action}</a>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section-process">
      <div className="home-inner">
        <h2>From File Upload to Production and Delivery</h2>
        <ol className="process-grid">
          {processSteps.map(step => <li key={step.number}>
            <div className="process-circle">
              <span className="process-number">{step.number}</span>
              <ProcessIcon kind={step.icon} />
            </div>
            <h3>{step.title}</h3>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="section-about" id="about">
      <div className="home-inner">
        <div className="about-layout">
          <div className="about-copy">
            <h2>ABOUT MOKOPCB</h2>
            <p>MOKOPCB was founded in 2006 and is dedicated to offering one-stop PCB and PCBA solutions. We have two factories in China and Vietnam, with a combined production area of 29,500 sqm, offering flexible production to suit the needs of global clients. Over the past 20 years, MOKOPCB has served more than 6,000 global customers across nearly 100 countries, achieving a 99.6% first-pass yield (FPY). We have established a good industry reputation by maintaining strict process control, reliable testing capabilities, professional technical skills, recognized industry certification, and quick delivery.</p>
          </div>
          <div className="about-stats">
            {stats.map(stat => <div className="stat-card" key={stat.label}>
              <strong>{stat.value}<small>{stat.unit}</small></strong>
              <span>{stat.label}</span>
            </div>)}
          </div>
        </div>
        <div className="cert-panel">
          <h3>Certifications &amp; Compliance</h3>
          <div className="cert-grid">
            {certifications.map(([name, label]) => <div className="cert-item" key={label}>
              <img src={imagePath(name)} alt={label} loading="lazy" />
              <span>{label}</span>
            </div>)}
          </div>
        </div>
      </div>
    </section>

    <section className="home-section section-facilities" id="facilities">
      <div className="home-inner">
        <h2>Our Manufacturing Facilities</h2>
        <div className="facility-panel">
          <div className="facility-map" aria-hidden="true" />
          <svg className="facility-lines" viewBox="0 0 1216 816" aria-hidden="true">
            <path d="M864 210V342" />
            <path d="M430 337H700V404H868" />
            <circle cx="864" cy="342" r="9" />
            <circle className="facility-marker" cx="864" cy="342" r="4.5" />
            <circle cx="868" cy="404" r="9" />
            <circle className="facility-marker" cx="868" cy="404" r="4.5" />
          </svg>
          <span className="facility-callout callout-china">China<br />Manufacturing Facility</span>
          <span className="facility-callout callout-vietnam">Vietnam<br />Manufacturing Facility</span>
          <div className="facility-cards">
            <div className="facility-card">
              <div className="facility-name"><PinIcon /><span>China<br />Manufacturing Facility</span></div>
              <div className="facility-size">15,000m²<small>sqm</small></div>
            </div>
            <div className="facility-card">
              <div className="facility-name"><PinIcon /><span>Vietnam<br />Manufacturing Facility</span></div>
              <div className="facility-size">14,500m²<small>sqm</small></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="home-section section-industries" id="industries">
      <div className="home-inner">
        <h2>Industries Served by MOKOPCB</h2>
        <div className="industry-grid">
          {industries.map(([name, label]) => <a className="industry-card" href="#quote" key={label}>
            <Picture name={name} alt="" />
            <span>{label}</span>
          </a>)}
        </div>
      </div>
    </section>

    <section className="home-section section-reviews" id="customers">
      <div className="home-inner">
        <h2>What Our Customers Say</h2>
        <div className="review-grid">
          {testimonials.map(item => <article className="review-card" key={item.name}>
            <p>{item.quote}</p>
            <div className="review-person">
              <Picture name={item.image} alt={item.name} />
              <div><strong>{item.name}</strong><span>{item.role}</span></div>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="home-section section-resources" id="resources">
      <div className="home-inner">
        <h2>Engineering Resources</h2>
        <div className="resources-layout">
          <Picture className="resources-image" name="MOKOPCB-Engineering-Resources.webp" alt="MOKOPCB engineering resources" />
          <div className="resources-list">
            <h3><span aria-hidden="true" />PCB Knowledge Hub</h3>
            <ul>
              {knowledgeLinks.map(link => <li key={link}><a href="#resources">{link}<Arrow /></a></li>)}
            </ul>
            <a className="btn btn-blue explore-link" href="#resources">Explore PCB Knowledge</a>
          </div>
        </div>
      </div>
    </section>

    <section className="home-section section-faq" id="faq">
      <div className="home-inner">
        <h2>PCB &amp; PCBA FAQ</h2>
        <div className="faq-list">
          {faqs.map(faq => <details key={faq.question}>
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

    <BlogList posts={posts} />

    <section className="home-bottom-cta">
      <div className="home-inner">
        <h2>Ready to Start Your PCB &amp; PCBA Project?</h2>
        <p>Upload your files or share your requirements to get started.</p>
        <a className="btn btn-cta" href="#quote">Quote Now</a>
      </div>
    </section>
  </div>;
}
