import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Flow Meter Videos | Manas Microsystems",
  description: "Videos from Manas Microsystems on the company, steam flow meter principles and mass flow meter calibration.",
  alternates: { canonical: "/resources/videos" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
