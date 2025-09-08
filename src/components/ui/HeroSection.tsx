import Image from 'next/image';
import DownloadButtons from '../ui/DownloadButtons';

export default function HeroSection() {
  return (
    <section className="text-center px-6 py-12">
      {/* Rating Badge */}
      <div className="flex items-center justify-center mb-8">
        <Image
          src="/review-badge.png"
          alt="4.8 star rating on both stores"
          width={120}
          height={24}
        />
      </div>

      {/* Main Headline */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight px-4">
        Your gallery is a mess.
      </h1>

      {/* Subheadline */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-red-500 mb-12 leading-tight px-4">
        Let&apos;s clean it up.
      </h2>

      {/* Download Buttons */}
      <DownloadButtons />

      {/* Phone Mockup */}
      <div className="flex justify-center mb-20 px-4 overflow-hidden">
        <div className="w-full max-w-[300px] flex justify-center">
          <Image
            src="/phone-mockup.png"
            alt="PicSwipe app interface showing photo cleanup with swipe gestures"
            width={300}
            height={600}
            className="w-auto h-auto max-w-full max-h-[600px] object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
