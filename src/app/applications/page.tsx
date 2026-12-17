import ContentPage, { buildMetadata } from '@/components/ContentPage';

const SLUG = 'applications';

export const metadata = buildMetadata(SLUG);

export default function Page() {
  return <ContentPage slug={SLUG} />;
}
