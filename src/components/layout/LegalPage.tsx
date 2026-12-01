import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { encodedEmail } from "../../lib/legal";
import { ProtectedEmail } from "../ui/Protected";

type LegalPageId = "privacy" | "terms" | "imprint";

type Props = {
  page: LegalPageId;
  title: string;
  updated: string;
  intro?: ReactNode;
  children: ReactNode;
};

const tabs = [
  { page: "privacy", href: "/privacy", label: "Privacy" },
  { page: "terms", href: "/terms", label: "Terms" },
  { page: "imprint", href: "/imprint", label: "Imprint" },
] as const;

/** Legal pages stay reachable but are kept out of search engines. */
export function legalMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  };
}

export default function LegalPage({ page, title, updated, intro, children }: Props) {
  return (
    <main className="guide-page">
      <header className="guide-header">
        <Link href="/" className="guide-brand">
          <Image src="/logo_transp.png" alt="PicSwipe" width={28} height={28} />
          <span>PicSwipe</span>
        </Link>
        <Link href="/" className="legal-home">
          ← Back to home
        </Link>
      </header>
      <article className="legal">
        <nav className="legal-tabs" aria-label="Legal pages">
          {tabs.map((tab) => (
            <Link
              key={tab.page}
              href={tab.href}
              aria-current={tab.page === page ? "page" : undefined}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
        <h1>{title}</h1>
        <p className="legal-updated">Last updated {updated}</p>
        {intro && <div className="legal-intro">{intro}</div>}
        {children}
      </article>
      <footer className="guide-footer">
        <Link href="/">← Back to PicSwipe</Link>
        <ProtectedEmail encoded={encodedEmail()} />
      </footer>
    </main>
  );
}
