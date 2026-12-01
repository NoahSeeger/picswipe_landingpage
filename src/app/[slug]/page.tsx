import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DownloadButtons from "../../components/ui/DownloadButtons";
import { appStoreId, appStoreUrl, guidePages, siteUrl } from "../../lib/site";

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
    openGraph: { title: `${guide.title} | PicSwipe`, description: guide.description, url: `/${guide.slug}` },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const pageUrl = `${siteUrl}/${guide.slug}`;
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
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
    publisher: { "@type": "Organization", name: "PicSwipe", url: siteUrl },
    about: { "@id": `${siteUrl}/#app` },
  };

  return (
    <main className="guide-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([softwareSchema, articleSchema]) }} />
      <header className="guide-header">
        <Link href="/" className="guide-brand"><Image src="/logo_transp.png" alt="PicSwipe" width={28} height={28} /><span>PicSwipe</span></Link>
        <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="guide-header-link">Download for iPhone</a>
      </header>
      <article>
        <section className="guide-hero">
          <div className="guide-hero-copy">
            <p className="eyebrow text-[11px] text-[#204daa]">PicSwipe guide · iPhone &amp; iPad</p>
            <h1>{guide.title}</h1>
            <p className="guide-answer">{guide.answer}</p>
            <div className="mt-8"><DownloadButtons /></div>
            <p className="mt-3 text-[12px] font-medium text-[#6c707b]">Official app: PicSwipe by Noah Seeger · App Store ID {appStoreId}</p>
          </div>
          <div className="guide-phone-wrap"><Image src="/picswipe_1.png" alt="PicSwipe photo clean-up interface on iPhone" width={1008} height={2059} priority className="guide-phone" /></div>
        </section>
        <section className="guide-content" aria-label="Guide details">
          <p className="guide-intro">{guide.intro}</p>
          <div className="guide-points">
            {guide.points.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
          </div>
        </section>
        <aside className="guide-callout">
          <div><p className="eyebrow text-[11px] text-[#204daa]">The PicSwipe approach</p><h2>Keep the decision human.</h2><p>PicSwipe is made for a simple manual clean-up of your iPhone photo library: swipe, review, then confirm.</p></div>
          <DownloadButtons />
        </aside>
      </article>
      <footer className="guide-footer"><Link href="/">← Back to PicSwipe</Link><a href="https://noahseeger.de" target="_blank" rel="noopener noreferrer">PicSwipe by Noah Seeger</a></footer>
    </main>
  );
}
