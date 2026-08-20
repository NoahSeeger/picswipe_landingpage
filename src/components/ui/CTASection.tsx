import DownloadButtons from "./DownloadButtons";
export default function CTASection() {
  return (
    <section className="px-4 pb-0 pt-16 md:px-10 md:pb-0">
      <div className="relative mx-auto max-w-[880px] overflow-hidden rounded-[28px] border border-black/[.09] px-6 py-16 text-center md:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 0%, #dce6ff 0%, #e8ecf8 45%, #fafbfc 78%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(32,77,170,.08) 1px, transparent 1px), linear-gradient(180deg, rgba(32,77,170,.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(60% 75% at 50% 15%, #000 0%, transparent 85%)",
          }}
        />
        <div className="relative flex flex-col items-center gap-[18px]">
          <h2 className="max-w-[620px] text-center text-[30px] font-bold leading-[1.08] tracking-[-.03em] md:text-[40px]">
            Make room for the photos you actually want to keep.
          </h2>
          <DownloadButtons />
          <span className="text-[13px] font-medium leading-none text-[#555b68]">
            Free to download. Available for iPhone and iPad.
          </span>
        </div>
      </div>
    </section>
  );
}
