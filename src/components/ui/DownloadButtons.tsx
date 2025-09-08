import Image from 'next/image';

export default function DownloadButtons() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 px-4">
      <a
        href="https://apps.apple.com/app/brainrot"
        target="_blank"
        rel="noopener noreferrer"
        className="block transform transition-transform duration-300 hover:scale-110"
      >
        <Image
          src="/app-store-badge.png"
          alt="Download on App Store"
          width={180}
          height={53}
          className="h-[53px] w-auto object-contain"
        />
      </a>
      <a
        href="/android-waitlist"
        className="block transform transition-transform duration-300 hover:scale-110"
      >
        <Image
          src="/google-play-badge.png"
          alt="Get it on Google Play"
          width={180}
          height={53}
          className="h-[53px] w-auto object-contain"
        />
      </a>
    </div>
  );
}
