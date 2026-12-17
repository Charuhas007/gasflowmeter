import ContentPage, { buildMetadata } from '@/components/ContentPage';

const SLUG = 'applications/compressed-air-audit';

export const metadata = buildMetadata(SLUG);

export default function Page() {
  return <ContentPage slug={SLUG} />;
}
