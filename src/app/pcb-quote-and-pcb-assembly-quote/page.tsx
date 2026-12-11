import type { Metadata } from 'next';
import { canonicalUrl, indexable } from '../../lib/site';
import { entryAt, metadata } from '../../lib/wordpress';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-quote-and-pcb-assembly-quote/';
const quoteHref = '/pcb-manufacturing/#quote';
const fileReqHref = '/pcb-pcba-quote-file-requirements/';
const imagePath = (name: string) => `/media/2026/12/${name}`;

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt(pagePath);
  if (entry) return metadata(entry);
  return {
    title: 'PCB Quote and PCB Assembly Quote | MOKOPCB',
    description: 'Get a custom quote for bare PCB manufacturing or PCB assembly. Share your files and requirements for manual review, or start with the project information you have.',
    alternates: { canonical: canonicalUrl(pagePath) },
    robots: { index: indexable, follow: true },
  };
}

type StepKind = 'upload' | 'review' | 'prep' | 'confirm';

function ProcessIcon({ kind }: { kind: StepKind }) {
  return (
    <span className="pq-step-icon" aria-hidden="true">
      {kind === 'upload' && (
        <svg width="73" height="73" viewBox="0 0 73 73" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="36.5" cy="36.5" r="36" fill="white" stroke="#D8E5ED" />
          <path d="M37 22V42" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M45.3332 30.3333L36.9999 22L28.6666 30.3333" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M52 42V48.6667C52 49.5507 51.6488 50.3986 51.0237 51.0237C50.3986 51.6488 49.5507 52 48.6667 52H25.3333C24.4493 52 23.6014 51.6488 22.9763 51.0237C22.3512 50.3986 22 49.5507 22 48.6667V42" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
        </svg>
      )}
      {kind === 'review' && (
        <svg width="73" height="73" viewBox="0 0 73 73" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="36.5" cy="36.5" r="36" fill="white" stroke="#D8E5ED" />
          <path d="M22 28.6666V25.3333C22 24.4493 22.3512 23.6014 22.9763 22.9763C23.6014 22.3512 24.4493 22 25.3333 22H28.6666" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M45.3334 22H48.6667C49.5507 22 50.3986 22.3512 51.0237 22.9763C51.6488 23.6014 52 24.4493 52 25.3333V28.6666" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M52 45.3332V48.6665C52 49.5506 51.6488 50.3984 51.0237 51.0235C50.3986 51.6487 49.5507 51.9998 48.6667 51.9998H45.3334" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M28.6666 51.9998H25.3333C24.4493 51.9998 23.6014 51.6487 22.9763 51.0235C22.3512 50.3984 22 49.5506 22 48.6665V45.3332" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M41.9999 36.9999C41.9999 39.7614 39.7614 41.9999 36.9999 41.9999C34.2385 41.9999 32 39.7614 32 36.9999C32 34.2385 34.2385 32 36.9999 32C39.7614 32 41.9999 34.2385 41.9999 36.9999Z" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M43.6667 43.6667L40.5 40.5" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
        </svg>
      )}
      {kind === 'prep' && (
        <svg width="73" height="73" viewBox="0 0 73 73" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="36.5" cy="36.5" r="36" fill="white" stroke="#D8E5ED" />
          <svg x="20.5" y="20.5" width="32" height="32" viewBox="0 0 34 34" fill="none">
            <path d="M20.2 1.35516C19.1653 1.14396 18.0987 1.03729 17 1.03516C8.1632 1.03516 1 8.19035 1 17.0176C1 25.8448 8.1632 33 17 33C25.8368 33 33 25.8448 33 17.0176C32.9979 15.9221 32.8912 14.8565 32.68 13.8208" strokeWidth="2" strokeLinecap="round" stroke="#1D63E6" />
            <path d="M17 12.2221C15.232 12.2221 13.8 13.2957 13.8 14.6205C13.8 15.9437 15.232 17.0173 17 17.0173C18.768 17.0173 20.2 18.0893 20.2 19.4141C20.2 20.7389 18.768 21.8125 17 21.8125M17 12.2221C18.392 12.2221 19.5792 12.8893 20.0176 13.8221M17 12.2221V10.6237M17 21.8125C15.608 21.8125 14.4208 21.1453 13.9824 20.2125M17 21.8125V23.4109" strokeWidth="2" strokeLinecap="round" stroke="#1D63E6" />
            <path d="M32.9922 1L26.3121 7.6784M24.9937 1.8336L25.1825 6.7744C25.1825 7.9392 25.8785 8.6656 27.1473 8.7568L32.1457 8.992" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          </svg>
        </svg>
      )}
      {kind === 'confirm' && (
        <svg width="73" height="73" viewBox="0 0 73 73" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="36.5" cy="36.5" r="36" fill="white" stroke="#D8E5ED" />
          <path d="M31.3745 18H42.6245C43.6601 18 44.4995 18.8395 44.4995 19.875V23.625C44.4995 24.6605 43.6601 25.5 42.6245 25.5H31.3745C30.339 25.5 29.4995 24.6605 29.4995 23.625V19.875C29.4995 18.8395 30.339 18 31.3745 18Z" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M44.5 21.7501H48.25C49.2446 21.7501 50.1984 22.1452 50.9016 22.8485C51.6049 23.5517 52 24.5056 52 25.5001V51.7501C52 52.7447 51.6049 53.6985 50.9016 54.4018C50.1984 55.105 49.2446 55.5001 48.25 55.5001H25.75C24.7554 55.5001 23.8016 55.105 23.0983 54.4018C22.3951 53.6985 22 52.7447 22 51.7501V25.5001C22 24.5056 22.3951 23.5517 23.0983 22.8485C23.8016 22.1452 24.7554 21.7501 25.75 21.7501H29.5" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
          <path d="M31.3748 40.5001L35.1248 44.2501L42.6248 36.7501" strokeWidth="2.13333" strokeLinecap="round" strokeLinejoin="round" stroke="#1D63E6" />
        </svg>
      )}
    </span>
  );
}

const pathCards: { title: string; image: string; alt: string; desc: string; bullets: string[]; cta: string }[] = [
  {
    title: 'PCB Quote',
    image: 'PCB-Quote.webp',
    alt: 'Engineer reviewing Gerber files and PCB specifications for a quote',
    desc: "Provide your Gerber files, individual PCB quantity and manufacturing requirements. If you don't have your Gerber files, provide any information you have about the board.",
    bullets: ['Bare PCB fabrication', 'Gerber files for a formal quote', 'PCB Quantity & Specifications'],
    cta: 'Get a PCB Quote',
  },
  {
    title: 'PCBA Quote',
    image: 'PCBA-Quote.webp',
    alt: 'BOM and Gerber files being reviewed for a PCB assembly quote',
    desc: 'Send us the Gerber and a BOM, and let us know who supplies the bare boards and the components. Incomplete files? Share project information and get feedback on next steps.',
    bullets: ['PCB assembly', 'Gerber files and BOM for a formal quote', 'Separate board and component supply choices'],
    cta: 'Get a PCBA Quote',
  },
];

const steps: { icon: StepKind; title: string; text: string }[] = [
  { icon: 'upload', title: 'Upload Your Files', text: 'Submit your Gerber, BOM, or other project files.' },
  { icon: 'review', title: 'Project Review', text: 'Our team reviews your project information, specifications, and quotation requirements.' },
  { icon: 'prep', title: 'Quote Preparation', text: 'We prepare pricing based on your files, project specifications, quantities, and requirements.' },
  { icon: 'confirm', title: 'Review & Confirm', text: 'Review the quotation with our sales team and confirm the project details.' },
];

const faqs: { question: string; answer: string }[] = [
  {
    question: 'Which should I begin with a PCB quote, a PCBA quote, or an engineering question?',
    answer: "If you're looking for bare boards, begin with a PCB quote. If you need components assembled onto the boards, begin with a PCBA quote. If you don't have a design or requirements ready for quotation, you can begin by asking a question related to engineering.",
  },
  {
    question: 'Which information is needed for a PCB quote?',
    answer: 'Usually, a PCB quote would need the fabrication files (Gerber) and quantity, along with board specifications. When applicable, other requirements like impedance control or special PCB technologies can also be provided.',
  },
  {
    question: 'What information is needed for a PCBA quote?',
    answer: 'Generally, a PCBA quote will need PCB fabrication files and a BOM. Special assembly instructions, such as assembly drawings, test programs, or programming instructions, can be given if necessary.',
  },
  {
    question: 'If my design files are not completed yet, can I request a quote?',
    answer: 'Yes. If your files are not ready, you can submit your project needs and choose from the options on the quote form. We will look at the available information and work together to identify what is required to move forward.',
  },
  {
    question: 'Is it possible to get a quote for a PCB assembly without a BOM or a list of components?',
    answer: 'Normally, a BOM is necessary for an accurate PCBA quotation since it contains part data that is essential for sourcing and cost estimation of the assembly. If the BOM is not available, you can tell us what you need for your project, and then we can discuss the next steps with you.',
  },
  {
    question: 'What about updating or replacing files after the submission of a quote request?',
    answer: 'If any files must be updated or replaced, send the most current revision to your sales representative, and specify the name of the file and revision number. The latest confirmed project information should be used for quotation preparation.',
  },
  {
    question: 'What happens once a PCB/PCBA quote has been submitted?',
    answer: 'The information and files you submit are checked for the preparation of your quotation. If additional information or clarification is needed, our team will contact you. After receiving the necessary information, the quotation can be drawn up according to the project requirements.',
  },
];

export default function Page() {
  return (
    <div className="project-home pq-page">
      <section className="pq-hero">
        <div className="pq-hero-inner">
          <h1>PCB Quote and<br />PCB Assembly Quote</h1>
          <p>Get a custom quote for bare PCB manufacturing or PCB assembly. Share your files and requirements for manual review, or start with the project information you have.</p>
          <div className="pq-hero-actions">
            <a className="pq-btn pq-btn-primary" href={quoteHref}>Get a PCB Quote</a>
            <a className="pq-btn pq-btn-outline" href={quoteHref}>Get&nbsp;a&nbsp;PCBA&nbsp;Quote</a>
          </div>
        </div>
      </section>

      <section className="pq-paths">
        <div className="home-inner">
          <h2 className="pq-h2">Choose the Right Quote Path</h2>
          <div className="pq-path-grid">
            {pathCards.map((card) => (
              <article className="pq-path-card" key={card.title}>
                <img className="pq-path-img" src={imagePath(card.image)} alt={card.alt} loading="lazy" />
                <div className="pq-path-body">
                  <h3>{card.title}</h3>
                  <p className="pq-path-desc">{card.desc}</p>
                  <span className="pq-path-rule" aria-hidden="true" />
                  <ul className="pq-path-bullets">
                    {card.bullets.map((b) => (
                      <li key={b}><span className="pq-dot" aria-hidden="true" />{b}</li>
                    ))}
                  </ul>
                  <a className="pq-btn pq-btn-primary pq-btn-sm" href={quoteHref}>{card.cta}</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pq-files">
        <div className="home-inner">
          <h2 className="pq-h2">Not Sure What Files You Need for a Quote?</h2>
          <div className="pq-files-body">
            <img className="pq-files-img" src={imagePath('Not-Sure-What-Files-You-Need-for-a-Quote.webp')} alt="Gerber files and a BOM being prepared for a PCB and PCB assembly quote" loading="lazy" />
            <div className="pq-files-text">
              <p>Find out which files are required or recommended for PCB and PCB assembly quotations.</p>
              <a className="pq-btn pq-btn-primary pq-btn-sm" href={fileReqHref}>View File Requirements</a>
            </div>
          </div>
        </div>
      </section>

      <section className="pq-process">
        <div className="home-inner">
          <h2 className="pq-h2">How the Quote Process Works</h2>
          <div className="pq-process-grid">
            <span className="pq-process-track" aria-hidden="true" />
            {steps.map((step) => (
              <div className="pq-step" key={step.title}>
                <ProcessIcon kind={step.icon} />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pq-faq">
        <div className="home-inner">
          <h2>PCB &amp; PCBA Quote FAQs</h2>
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
