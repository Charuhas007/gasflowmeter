import ContentPage, { buildMetadata } from '@/components/ContentPage';

const SLUG = 'applications/furnace-burner-control';

export const metadata = buildMetadata(SLUG);

export default function Page() {
  return <ContentPage slug={SLUG} />;
}
