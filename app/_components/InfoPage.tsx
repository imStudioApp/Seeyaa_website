import Link from "next/link";
import type { ReactNode } from "react";

type InfoSection = { title: string; content: ReactNode };

export function InfoPage({ label, title, intro, note, sections = [] }: {
  label: string;
  title: string;
  intro: string;
  note?: string;
  sections?: InfoSection[];
}) {
  return (
    <main id="main" className="info">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p>{intro}</p>
      {note && <p>{note}</p>}
      {sections.map(({ title, content }) => (
        <section key={title}>
          <h2>{title}</h2>
          {content}
        </section>
      ))}
      <Link href="/" className="text-link">Back to Seeyaa</Link>
    </main>
  );
}
