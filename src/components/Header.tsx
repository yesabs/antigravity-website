'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 select-none pb-0" style={{ padding: '12px 14px' }}>
      <div className="flex justify-between items-start uppercase tracking-[0.05em] text-[12.5px] leading-[1.32em]" style={{ fontFamily: 'var(--font-logo)' }}>
        <div className="w-1/4">
          <Link href="/" className="hover:opacity-50 transition-opacity">ALMOST</Link>
        </div>
        <div className="w-[40%] flex justify-start">
          <span className="transition-transform duration-300 hover:rotate-6 cursor-default">PARALLEL</span>
        </div>
        <div className="flex-1 flex justify-end">
          <Link href="/info" className="hover:opacity-50 transition-opacity whitespace-nowrap">INFO</Link>
        </div>
      </div>
    </header>
  );
}
