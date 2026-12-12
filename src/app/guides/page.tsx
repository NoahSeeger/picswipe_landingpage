import type { Metadata } from "next";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import GuideCard from "../../components/ui/GuideCard";
import { guidePages } from "../../lib/site";

export const metadata: Metadata = {
  title: "Guides | PicSwipe",
  description: "Short, practical guides for cleaning up and organising the photos on your iPhone.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndex() {
  return (
    <main className="site-shell">
      <Header />
      <section className="px-4 pb-24 pt-[150px] md:px-10 md:pt-[170px]">
        <div className="mx-auto max-w-[1072px]">
          <h1 className="text-[36px] font-bold leading-[1.08] tracking-[-.03em] md:text-[48px]">Guides</h1>
          <p className="mt-4 max-w-[520px] text-[15.5px] leading-[1.6] text-[#6c707b]">
            Short, practical guides for cleaning up and organizing the photos on your iPhone.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guidePages.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
