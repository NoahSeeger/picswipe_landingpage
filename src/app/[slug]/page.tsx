import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Image from "next/image";
import CTASection from "../../components/ui/CTASection";
import { appStoreId, appStoreUrl, guidePages, readingMinutes, siteUrl } from "../../lib/site";

type Props = { params: Promise<{ slug: string }> };

function getGuide(slug: string) {
  return guidePages.find((guide) => guide.slug === slug);
}

export function generateStaticParams() {
  return guidePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return {
    title: `${guide.title} | PicSwipe`,
    description: guide.description,
    alternates: { canonical: `/${guide.slug}` },
    openGraph: { title: `${guide.title} | PicSwipe`, description: guide.description, url: `/${guide.slug}`, type: "article" },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const index = guidePages.findIndex((g) => g.slug === guide.slug);
  const prev = guidePages[index - 1];
  const next = guidePages[index + 1];

  const pageUrl = `${siteUrl}/${guide.slug}`;
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": `${siteUrl}/#app`,
    name: "PicSwipe",
    alternateName: "PicSwipe by Noah Seeger",
    description: "PicSwipe is an iPhone and iPad app for manually cleaning up and organising your photo library with a swipe workflow.",
    url: siteUrl,
    installUrl: appStoreUrl,
    sameAs: [appStoreUrl],
    identifier: `Apple App Store ID ${appStoreId}`,
    operatingSystem: "iOS, iPadOS",
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Photo management",
    image: `${siteUrl}/logo.png`,
    author: { "@type": "Person", name: "Noah Seeger", url: "https://noahseeger.de" },
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", availability: "https://schema.org/InStock", url: appStoreUrl },
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    mainEntityOfPage: pageUrl,
    author: { "@type": "Person", name: "Noah Seeger", url: "https://noahseeger.de" },
    publisher: { "@type": "Organization", name: "PicSwipe", url: siteUrl },
    about: { "@id": `${siteUrl}/#app` },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "PicSwipe", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${siteUrl}/guides` },
      { "@type": "ListItem", position: 3, name: guide.short, item: pageUrl },
    ],
  };

  return (
    <main className="site-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([softwareSchema, articleSchema, breadcrumbSchema]) }}
      />
      <Header />
      <article className="article mx-auto max-w-[680px] px-5 pb-8 pt-[140px] md:pt-[164px]">
        <Link href="/guides" className="text-[14px] font-medium text-[#6c707b] transition-colors hover:text-[#15161a]">
          ← All guides
        </Link>
        <h1 className="mt-6 text-[34px] font-bold leading-[1.1] tracking-[-.035em] md:text-[44px]">{guide.title}</h1>
        <p className="mt-4 text-[14px] text-[#a1a5ae]">
          By Noah Seeger · {readingMinutes(guide)} min read
        </p>
        <p className="mt-8 text-[18px] leading-[1.65] text-[#15161a]">{guide.lede}</p>

        {guide.sections.map((section, i) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {guide.image.after === i && (
              <figure className="my-12 flex flex-col items-center">
                <Image
                  src={guide.image.src}
                  alt={guide.image.alt}
                  width={guide.image.width}
                  height={guide.image.height}
                  sizes="260px"
                  className="w-[240px] md:w-[260px]"
                />
                <figcaption className="mt-4 text-[13px] text-[#a1a5ae]">{guide.image.caption}</figcaption>
              </figure>
            )}
          </section>
        ))}

        <nav aria-label="More guides" className="mt-14 flex justify-between gap-6 border-t border-black/[.09] pt-6 text-[14px]">
          {prev ? (
            <Link href={`/${prev.slug}`} className="group max-w-[45%]">
              <span className="block text-[#a1a5ae]">Previous</span>
              <span className="mt-1 block font-semibold text-[#15161a] group-hover:text-[#204daa]">← {prev.short}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/${next.slug}`} className="group max-w-[45%] text-right">
              <span className="block text-[#a1a5ae]">Next</span>
              <span className="mt-1 block font-semibold text-[#15161a] group-hover:text-[#204daa]">{next.short} →</span>
            </Link>
          ) : (
            <Link href="/guides" className="group max-w-[45%] text-right">
              <span className="block text-[#a1a5ae]">Next</span>
              <span className="mt-1 block font-semibold text-[#15161a] group-hover:text-[#204daa]">All guides →</span>
            </Link>
          )}
        </nav>
      </article>
      <CTASection />
      <div className="h-24" />
      <Footer />
    </main>
  );
}
