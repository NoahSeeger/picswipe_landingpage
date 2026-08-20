import Image from "next/image";
import DownloadButtons from "./DownloadButtons";
export default function HeroSection() {
  return (
    <section className="grid-sky relative isolate overflow-hidden pt-[154px] sm:pt-[172px]">
      <div className="relative z-10 mx-auto flex min-h-[440px] max-w-[1240px] flex-col items-center px-4 text-center sm:min-h-[470px] sm:px-7">
        <div className="mb-7 flex h-11 items-center">
          <Image
            src="/review-badge.png"
            alt="Five-star App Store rating"
            width={140}
            height={73}
            sizes="140px"
            className="h-auto w-[140px]"
            priority
          />
        </div>
        <h1 className="max-w-3xl text-[clamp(40px,4vw,60px)] font-bold leading-[1.08] tracking-[-.035em] text-[#15161a]">
          <span className="block">Your gallery is a mess.</span>
          <span className="mt-1 block text-[#204daa]">
            Let&apos;s clean it up.
          </span>
        </h1>
        <p className="mt-7 max-w-[72ch] text-[clamp(15px,1.2vw,19px)] leading-[1.6] text-[#6c707b]">
          Swipe through your photos, keep the memories, and clear the rest.
          PicSwipe makes your camera roll feel light again.
        </p>
        <div id="download" className="mt-9">
          <DownloadButtons />
        </div>
        <p className="mt-3 text-xs font-medium text-[#6c707b]">
          Available for iPhone and iPad
        </p>
      </div>
    </section>
  );
}
