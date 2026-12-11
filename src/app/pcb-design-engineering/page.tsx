import { notFound } from 'next/navigation';
import { PcbDesignEngineeringPage } from '../../components/pages/pcb-design-engineering';
import { entryAt, metadata } from '../../lib/wordpress';

export const dynamic = 'force-dynamic';

const pagePath = '/pcb-design-engineering/';

export async function generateMetadata() {
  const entry = await entryAt(pagePath);
  if (!entry || entry.__typename !== 'Page') notFound();
  return metadata(entry);
}

export default function Page() {
  return <PcbDesignEngineeringPage locale="en" />;
}
