import type { Metadata } from 'next';
import { canonicalUrl, indexable } from '../../lib/site';
import { entryAt, metadata } from '../../lib/wordpress';
import { PcbQuoteForm } from '../../components/pcb-quote-form';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-quote/';

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt(pagePath);
  if (entry) return metadata(entry);
  return {
    title: 'Request a PCB Quote | MOKOPCB',
    description:
      'Provide your Gerber files or the project details you have. Once we have confirmed the required information, we will review your needs and provide you with a customized quote.',
    alternates: { canonical: canonicalUrl(pagePath) },
    robots: { index: indexable, follow: true },
  };
}

export default function Page() {
  return (
    <div className="project-home pqf-page">
      <section className="pqf-hero">
        <div className="pqf-hero-inner">
          <h1>Request a PCB Quote</h1>
          <p>
            Provide your Gerber files or the project details you have. Once we have confirmed the required
            information, we will review your needs and provide you with a customized quote.
          </p>
        </div>
      </section>

      <PcbQuoteForm />
    </div>
  );
}
