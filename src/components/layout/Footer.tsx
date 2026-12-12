import Image from "next/image";
import Link from "next/link";
import { guidePages } from "../../lib/site";

const importantLinks = [
  [
    "Download",
    "https://apps.apple.com/app/picswipe-delete-photos/id6749536503",
  ],
  ["Features", "/#features"],
  ["FAQ", "/#faq"],
  ["Reviews", "/#reviews"],
];
const companyLinks = [
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Imprint", "/imprint"],
];

export default function Footer() {
  return (
    <footer
      className="overflow-hidden border-t border-black/[.09] bg-white"
    >
      <div className="grid grid-cols-2 gap-11 px-6 pb-10 pt-14 md:grid-cols-[1.5fr_repeat(3,minmax(0,1fr))] md:px-14 lg:px-20">
        <div className="col-span-2 flex max-w-[310px] flex-col gap-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <Image
              src="/logo_transp.png"
              alt="PicSwipe"
              width={23}
              height={23}
              sizes="23px"
              className="object-contain"
            />
            <span className="text-[17px] font-bold tracking-[-.02em] text-[#15161a]">
              PicSwipe
            </span>
          </div>
          <p className="text-[14px] leading-[1.6] text-[#6c707b]">
            A calmer way to decide what stays in your camera roll — and what
            does not.
          </p>
          <a
            href="https://noahseeger.de"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link w-fit text-[13px] text-[#a1a5ae]"
          >
            A project by Noah Seeger
          </a>
        </div>
        <div className="flex flex-col gap-[15px]">
          <span className="text-[14px] font-semibold text-[#15161a]">
            Important
          </span>
          {importantLinks.map(([label, href]) => (
            <a
              href={href}
              key={label}
              className="footer-link text-[14px] text-[#6c707b]"
            >
              {label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-[15px]">
          <Link href="/guides" className="text-[14px] font-semibold text-[#15161a]">
            Guides
          </Link>
          {guidePages.slice(0, 4).map((guide) => (
            <a
              href={`/${guide.slug}`}
              key={guide.slug}
              className="footer-link text-[14px] text-[#6c707b]"
            >
              {guide.short}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-[15px]">
          <span className="text-[14px] font-semibold text-[#15161a]">
            Company
          </span>
          {companyLinks.map(([label, href]) => (
            <a
              href={href}
              key={label}
              className="footer-link text-[14px] text-[#6c707b]"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-10 px-6 pb-9 md:px-14 lg:px-20">
        <span className="text-[13px] text-[#a1a5ae]">
          © {new Date().getFullYear()} PicSwipe. All rights reserved.
        </span>
        <span className="text-[13px] text-[#a1a5ae]">
          Made for iPhone and iPad
        </span>
      </div>
      <div className="overflow-hidden border-t border-black/[.06] pt-7">
        <span
          aria-hidden="true"
          className="block whitespace-nowrap text-center text-[18vw] font-bold leading-[.82] tracking-[-.05em] text-[#f1f2f5] md:text-[clamp(85px,9.5vw,130px)]"
        >
          PicSwipe
        </span>
      </div>
    </footer>
  );
}
