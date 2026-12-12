import Link from "next/link";
import { readingMinutes, type GuidePage } from "../../lib/site";

export default function GuideCard({ guide }: { guide: GuidePage }) {
  return (
    <Link
      href={`/${guide.slug}`}
      className="guide-card group flex flex-col rounded-[20px] border border-black/[.09] bg-white p-6"
    >
      <h3 className="text-[18px] font-semibold leading-[1.25] tracking-[-.02em]">{guide.title}</h3>
      <p className="mt-2 text-[14px] leading-[1.55] text-[#6c707b]">{guide.description}</p>
      <span className="mt-auto flex items-center justify-between pt-5 text-[13px]">
        <span className="text-[#a1a5ae]">{readingMinutes(guide)} min read</span>
        <span className="font-semibold text-[#204daa]">
          Read <span aria-hidden="true" className="guide-arrow inline-block">→</span>
        </span>
      </span>
    </Link>
  );
}
