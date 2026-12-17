import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact Flow Meter Sales, Pune | Manas Microsystems",
  description: "Contact Manas Microsystems in Bhosari, Pune for flow meter enquiries. Phone +91 20 2712 7044 or send your gas, line size and flow range.",
  alternates: { canonical: "/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
