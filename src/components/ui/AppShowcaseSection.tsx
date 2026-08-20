import Image from "next/image";

export default function AppShowcaseSection() {
  return (
    <section className="-mt-20 px-4 pb-8 pt-2 md:-mt-20 md:px-10 md:pt-4">
      <div className="mx-auto max-w-[1072px]">
        <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <div className="order-1 flex min-h-[470px] items-end justify-center px-6 pt-0">
            <Image
              src="/picswipe_1.png"
              alt="PicSwipe swipe interface for deleting unwanted photos"
              width={1008}
              height={2059}
              sizes="(min-width: 640px) 300px, 260px"
              className="w-[260px] translate-y-[32px] sm:w-[300px]"
            />
          </div>
          <div className="order-2 max-w-[420px] md:justify-self-start">
            <h2 className="mt-4 text-[30px] font-bold leading-[1.08] tracking-[-.03em] md:text-[42px]">
              Swipe, delete, done.
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.6] text-[#6c707b]">
              Tiny victory. Big camera roll energy.
            </p>
          </div>
        </div>
        <div className="mt-14 grid items-center gap-8 md:mt-20 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <div className="order-2 max-w-[420px] md:order-1 md:justify-self-end">
            <h2 className="mt-4 text-[30px] font-bold leading-[1.08] tracking-[-.03em] md:text-[42px]">
              Pick an album. Find your flow.
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.6] text-[#6c707b]">
              Jump into your full library, a month, or a favourite album.
              PicSwipe keeps the next clean-up session simple and focused.
            </p>
          </div>
          <div className="order-1 flex min-h-[470px] items-end justify-center px-6 pt-10 md:order-2">
            <Image
              src="/picswipe_2.png"
              alt="PicSwipe photo albums"
              width={1095}
              height={2238}
              sizes="(min-width: 640px) 300px, 260px"
              className="w-[260px] translate-y-[36px] sm:w-[300px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
