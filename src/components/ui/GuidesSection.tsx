import Link from "next/link";
import { guidePages } from "../../lib/site";
import GuideCard from "./GuideCard";

export default function GuidesSection() {
  return (
    <section id="guides" className="scroll-mt-24 px-4 pb-8 pt-24 md:px-10 md:pt-[112px]" aria-labelledby="guides-heading">
      <div className="mx-auto max-w-[1072px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="guides-heading" className="text-[30px] font-bold leading-[1.08] tracking-[-.03em] md:text-[42px]">
            Guides
          </h2>
          <Link href="/guides" className="text-[14px] font-semibold text-[#204daa] hover:underline">
            All guides →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {guidePages.slice(0, 3).map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </div>
    </section>
  );
}
