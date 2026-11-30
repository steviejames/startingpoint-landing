import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vagas",
  description:
    "Vagas na Starting Point, em Luanda: junta-te à equipa que constrói software, aplicações e produtos digitais de raiz.",
  alternates: { canonical: "/jobs" },
};

export default function JobsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
