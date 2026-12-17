import ContentPage, { buildMetadata } from '@/components/ContentPage';

const SLUG = 'applications/boiler-steam-monitoring';

export const metadata = buildMetadata(SLUG);

export default function Page() {
  return <ContentPage slug={SLUG} />;
}
