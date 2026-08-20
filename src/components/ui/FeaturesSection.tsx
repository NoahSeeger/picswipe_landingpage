import {
  ArrowLeftRight,
  Check,
  FolderOpen,
  House,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const features: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ArrowLeftRight,
    title: "Swipe with intention",
    text: "Keep favourites to the right. Let the clutter go to the left.",
  },
  {
    icon: FolderOpen,
    title: "Choose your focus",
    text: "Clean your full library, a month, or one specific album.",
  },
  {
    icon: RotateCcw,
    title: "Undo in a second",
    text: "Reconsidered? Bring a photo right back before you finish.",
  },
  {
    icon: Check,
    title: "Review before deleting",
    text: "You always see every selection before anything is removed.",
  },
  {
    icon: Sparkles,
    title: "A little every day",
    text: "Short sessions make even a huge camera roll feel manageable.",
  },
  {
    icon: House,
    title: "Private by default",
    text: "Your photos stay on your device. Nothing is uploaded in between.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-24 px-4 pb-9 pt-24 md:px-10 md:pt-[112px]"
    >
      <div className="mx-auto max-w-[1072px]">
        <h2 className="mx-auto max-w-[700px] text-center text-[30px] font-bold leading-[1.08] tracking-[-.03em] md:text-[42px]">
          Small swipes. A much lighter gallery.
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="flex flex-col items-center gap-4 px-4 text-center"
            >
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-black/[.025] text-[#15161a]">
                <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="flex flex-col items-center gap-[10px]">
                <h3 className="text-[18px] font-bold tracking-[-.02em]">
                  {title}
                </h3>
                <p className="max-w-[290px] text-[15.5px] leading-[1.6] text-[#6c707b]">
                  {text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
