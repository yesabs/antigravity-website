'use client';

import React from 'react';
import DigitalClock from '@/components/DigitalClock';

export default function InfoPage() {
  return (
    <main className="h-screen w-screen flex flex-col p-4 pt-20 normal-case font-sans text-[14.5px] leading-[1.3] overflow-hidden select-none relative">
      <div className="flex flex-1 gap-8 md:gap-16 pb-16">
        <section className="flex flex-col gap-6 w-1/2 max-w-lg">
          <p className="max-w-md">
            Almost—Parallel is an architecture office where research, registration and essay are the main fundaments of the work.
            Leading its ideas to different fields of exploration – drawing links with people, disciplines, materials and cities.
          </p>
          <div>
            <h3 className="mb-3">Members</h3>
            <ul className="flex flex-col gap-0.5">
              <li>Abhishek Sharma</li>
              <li>Malvina Stamatiadi</li>
              <li>Ashutosh Sharma</li>
              <li>Gauri Sharma</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3">Studio</h3>
            <div className="flex flex-col">
              <span>Santiago Apostol 69</span>
              <span>BCN 08903</span>
              <span>Barcelona, Spain</span>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 mt-auto pb-4">
            <a href="mailto:11@almostparallel.studio" className="hover:opacity-50 transition-opacity">11@almostparallel.studio</a>
            <a href="https://instagram.com/almost__parallel" className="hover:opacity-50 transition-opacity">@almost__parallel</a>
          </div>
        </section>
        <section className="flex-1 flex justify-center items-center pb-8">
          <div className="w-full max-w-[420px] lg:max-w-[480px] aspect-square relative opacity-60">
            <svg viewBox="0 0 500 500" className="w-full h-full stroke-black stroke-[0.35] fill-none">
              <circle cx="250" cy="250" r="230" />
              <circle cx="250" cy="250" r="10" />
              <path d="M250 250 L450 250 M250 250 L250 50 M250 250 L50 250 M250 250 L250 450" className="opacity-20" />
              <path d="M250 250 L380 120 M250 250 L420 380 M250 250 L120 380 M250 250 L80 150 M250 250 L460 250 M250 250 L250 40" />
              <path d="M250 250 L310 100 M250 250 L380 440 M250 250 L40 320 M250 250 L100 80" />
              <circle cx="150" cy="150" r="40" />
              <circle cx="150" cy="150" r="5" fill="black" />
              <path d="M150 150 L100 100 M150 150 L200 200" />
              <rect x="320" y="320" width="40" height="40" strokeDasharray="2,2" />
              <circle cx="340" cy="340" r="15" />
              <path d="M380 120 Q390 100 400 120 T420 120" stroke="black" strokeWidth="0.5" />
              <g className="opacity-30">
                <line x1="250" y1="460" x2="250" y2="480" />
                <line x1="230" y1="470" x2="270" y2="470" />
              </g>
            </svg>
          </div>
        </section>
      </div>
      <footer className="fixed bottom-0 left-0 w-full flex justify-between items-end font-sans uppercase text-[12.5px] opacity-80 leading-[1.32em]" style={{ fontFamily: 'var(--font-logo)', padding: '8px 14px' }}>
        <div>©2026</div>
        <DigitalClock />
      </footer>
    </main>
  );
}
