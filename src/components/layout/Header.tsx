import Image from 'next/image';

export default function Header() {
  return (
    <header className="flex items-center justify-start py-6 px-6">
      <a href="/" className="flex items-center gap-3 transition-transform duration-200 hover:scale-105">
        <Image
          src="/logo.png"
          alt="brainrot logo"
          width={40}
          height={40}
          className="rounded-lg"
        />
        <span className="text-2xl font-bold text-gray-900">brainrot</span>
      </a>
    </header>
  );
}
