import Image from "next/image";
import Link from "next/link";
export default function Header() {
  return (
    <header className="fixed inset-x-0 top-5 z-50 px-4 md:top-6 md:px-6">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-4 rounded-full border border-black/[.06] bg-[linear-gradient(180deg,#fff_0%,#eef4fc_100%)] px-4 py-2 shadow-[0_10px_30px_-12px_rgba(20,25,60,.14),0_2px_8px_-2px_rgba(20,25,60,.08)] backdrop-blur-[18px] md:px-5">
        <Link
          href="/"
          className="flex flex-shrink-0 items-center gap-2 font-bold tracking-[-.02em]"
        >
          <Image
            src="/logo_transp.png"
            alt="PicSwipe"
            width={24}
            height={24}
            sizes="24px"
            className="rounded-[7px]"
            priority
          />
          <span className="whitespace-nowrap text-[17px]">PicSwipe</span>
        </Link>
        <nav
          className="hidden items-center gap-0.5 text-[14px] font-medium lg:flex"
          aria-label="Main navigation"
        >
          <Link
            href="/#features"
            className="rounded-full px-[10px] py-[6px] text-[#555b68] transition-colors hover:bg-black/[.04] hover:text-[#15161a]"
          >
            Features
          </Link>
          <Link
            href="/#reviews"
            className="rounded-full px-[10px] py-[6px] text-[#555b68] transition-colors hover:bg-black/[.04] hover:text-[#15161a]"
          >
            Reviews
          </Link>
          <Link
            href="/#faq"
            className="rounded-full px-[10px] py-[6px] text-[#555b68] transition-colors hover:bg-black/[.04] hover:text-[#15161a]"
          >
            FAQ
          </Link>
          <Link
            href="/guides"
            className="rounded-full px-[10px] py-[6px] text-[#555b68] transition-colors hover:bg-black/[.04] hover:text-[#15161a]"
          >
            Guides
          </Link>
        </nav>
        <a
          href="https://apps.apple.com/app/picswipe-delete-photos/id6749536503"
          target="_blank"
          rel="noopener noreferrer"
          className="header-cta nav-download rounded-full bg-[#15171c] px-[18px] py-[10px] text-[13px] font-medium leading-none"
        >
          Get the app
        </a>
      </div>
    </header>
  );
}
