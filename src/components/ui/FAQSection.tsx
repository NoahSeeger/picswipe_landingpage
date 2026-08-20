"use client";
import { useState } from "react";
const faqs = [
  [
    "What is PicSwipe?",
    "PicSwipe is a photo clean-up app for iPhone and iPad. It turns a packed gallery into simple, focused swipe sessions.",
  ],
  [
    "Do my photos leave my device?",
    "No. PicSwipe processes your selections on your device. Your photos are not uploaded to a PicSwipe server.",
  ],
  [
    "What happens when I swipe left?",
    "A photo is marked for deletion. You can review every marked photo before confirming, so nothing disappears by accident.",
  ],
  [
    "Can I clean up a specific album?",
    "Yes. You can work through your full library or focus on individual albums and dates.",
  ],
  [
    "Is PicSwipe available for Android?",
    "PicSwipe is currently built for iPhone and iPad. There is no Android version at the moment.",
  ],
  [
    "What does PicSwipe cost?",
    "PicSwipe is free to download. Any optional premium offers are clearly shown in the app before you buy.",
  ],
];
export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      id="faq"
      className="scroll-mt-24 px-4 pt-24 md:px-10 md:pt-[112px]"
    >
      <div className="mx-auto max-w-[1072px]">
        <h2 className="mb-7 text-[30px] font-bold leading-none tracking-[-.03em] md:text-[38px]">
          FAQs
        </h2>
        <div className="border-t border-black/[.09]">
          {faqs.map(([question, answer], index) => (
            <div className="border-b border-black/[.09]" key={question}>
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="flex w-full items-center justify-between gap-6 py-[21px] text-left text-[17px] font-medium tracking-[-.01em]"
                aria-expanded={open === index}
              >
                <span>{question}</span>
                <span
                  className={`flex w-6 flex-shrink-0 items-center justify-center text-[21px] font-normal text-[#15161a] transition-transform ${open === index ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              {open === index && (
                <p className="max-w-[860px] pb-[21px] pr-8 text-[15px] leading-[1.6] text-[#6c707b] md:pr-12">
                  {answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
