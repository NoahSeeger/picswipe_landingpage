import Link from "next/link";
import { guidePages } from "../../lib/site";

export default function GuidesSection() {
  return (
    <section className="px-4 pb-8 pt-24 md:px-10 md:pt-[112px]" aria-labelledby="guides-heading">
      <div className="mx-auto max-w-[1072px]">
        <div className="max-w-[650px]">
          <p className="eyebrow text-[11px] text-[#204daa]">Photo clean-up guides</p>
          <h2 id="guides-heading" className="mt-3 text-[30px] font-bold leading-[1.08] tracking-[-.03em] md:text-[42px]">
            Clear answers for a calmer camera roll.
          </h2>
          <p className="mt-5 text-[15.5px] leading-[1.6] text-[#6c707b]">
            Short, practical guides for the questions people ask before they start cleaning up their iPhone photos.
          </p>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[20px] border border-black/[.09] bg-black/[.09] md:grid-cols-2">
          {guidePages.map((guide) => (
            <Link key={guide.slug} href={`/${guide.slug}`} className="guide-card group bg-white p-6 md:p-7">
              <h3 className="text-[18px] font-semibold leading-[1.25] tracking-[-.02em]">{guide.title}</h3>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#6c707b]">{guide.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-[#204daa]">Read the guide <span aria-hidden="true" className="guide-arrow">→</span></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
