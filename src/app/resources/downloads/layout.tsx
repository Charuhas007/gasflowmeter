import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Brochures and Datasheets | Manas Microsystems",
  description: "Download brochures and datasheets for thermal mass, gas, air and steam flow meters from Manas Microsystems, Pune.",
  alternates: { canonical: "/resources/downloads" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
