import type { Metadata } from 'next';
import { canonicalUrl, indexable } from '../../lib/site';
import { entryAt, metadata } from '../../lib/wordpress';
import { PcbAssemblyQuoteForm } from '../../components/pcb-assembly-quote-form';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-assembly-quote/';

export async function generateMetadata(): Promise<Metadata> {
  const entry = await entryAt(pagePath);
  if (entry) return metadata(entry);
  return {
    title: 'Request a PCB Assembly Quote | MOKOPCB',
    description:
      "Upload Gerber files and BOM or share all your project information. We'll check the information before making a personalized quote.",
    alternates: { canonical: canonicalUrl(pagePath) },
    robots: { index: indexable, follow: true },
  };
}

export default function Page() {
  return (
    <div className="project-home pqf-page pqa-page">
      <section className="pqf-hero">
        <div className="pqf-hero-inner">
          <h1>Request a PCB Assembly Quote</h1>
          <p>
            Upload Gerber files and BOM or share all your project information. We&apos;ll check the information
            before making a personalized quote.
          </p>
        </div>
      </section>

      <PcbAssemblyQuoteForm />
    </div>
  );
}
