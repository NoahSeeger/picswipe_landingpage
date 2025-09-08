import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex items-center justify-start py-6 px-6">
      <Link href="/" className="flex items-center gap-3 transition-transform duration-200 hover:scale-105">
        <Image
          src="/logo.png"
          alt="PicSwipe logo"
          width={40}
          height={40}
          className="rounded-lg"
        />
        <span className="text-2xl font-bold text-gray-900">PicSwipe</span>
      </Link>
    </header>
  );
}
