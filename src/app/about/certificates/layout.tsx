import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Quality Certificates | Manas Microsystems",
  description: "ISO 9001:2015, ISO 14001:2015, ISO 45001:2018 and regulatory certificates held by Manas Microsystems Pvt. Ltd., Pune, India.",
  alternates: { canonical: "/about/certificates" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
