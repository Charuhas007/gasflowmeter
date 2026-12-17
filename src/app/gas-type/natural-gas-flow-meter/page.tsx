import ContentPage, { buildMetadata } from '@/components/ContentPage';

const SLUG = 'gas-type/natural-gas-flow-meter';

export const metadata = buildMetadata(SLUG);

export default function Page() {
  return <ContentPage slug={SLUG} />;
}
