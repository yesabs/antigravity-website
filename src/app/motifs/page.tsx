'use client';
import React from 'react';
import Link from 'next/link';
import data from '@/content/data.json';

export default function MotifsPage() {
  return (
    <main className='p-8 lg:p-16'>
      <h2 className='text-4xl font-black mb-16 lowercase tracking-tighter'>index / motifs</h2>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-8 uppercase tracking-[0.2em] text-[10px]'>
        {data.motifs.map(m => (
          <Link key={m.id} href={`/tags/${m.id}`} className='aspect-square border border-black/10 flex items-center justify-center hover:bg-black hover:text-white transition-all text-center p-4'>
            {m.label}
          </Link>
        ))}
      </div>
    </main>
  );
}
