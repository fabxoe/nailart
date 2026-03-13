'use client';

import Image from 'next/image';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between h-16 px-[min(5vw,48px)] bg-transparent">

      {/* Logo + Brand */}
      <Link href="/" className="flex items-center gap-2.5 no-underline shrink-0">
        <Image
          src="/nailart.png"
          alt="Nailart AI logo"
          width={32}
          height={32}
          className="rounded-lg object-contain"
        />
        <span className="text-xl font-bold text-white tracking-tight">
          Nailart AI
        </span>
      </Link>

      {/* Center nav links */}
      <ul className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 list-none m-0 p-0">
        {NAV_LINKS.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="px-4 py-1.5 rounded-lg text-white/75 no-underline text-base font-normal transition-colors duration-150 hover:text-white hover:bg-white/[0.08]"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Get Started button */}
      <Link
        href="#"
        className="shrink-0 px-4 py-2 rounded-[10px] text-white no-underline text-base font-semibold backdrop-blur-md shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25),0_4px_16px_rgba(0,0,0,0.2)] bg-gradient-to-b from-white/[0.18] to-white/[0.06]"
      >
        Get Started
      </Link>
    </nav>
  );
}
