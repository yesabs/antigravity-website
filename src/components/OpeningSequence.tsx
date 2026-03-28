'use client';

import React, { useState, useEffect } from 'react';
import data from '@/content/data.json';

interface OpeningSequenceProps {
  onEnter: () => void;
}

export default function OpeningSequence({ onEnter }: OpeningSequenceProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalAssets = data.assets.length;

  useEffect(() => {
    document.documentElement.classList.add('no-scroll');
    document.body.classList.add('no-scroll');
    return () => {
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
    };
  }, []);

  const handleHover = (index: number) => {
    const assetIndex = (index * 7) % totalAssets;
    setActiveIndex(assetIndex);
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-white cursor-none overflow-hidden"
      onClick={onEnter}
    >
      <div className="absolute inset-0 w-full h-full bg-slate-50">
        {data.assets.map((asset, index) => {
          const motif = data.motifs.find(m => m.id === asset.motifTags[0]);
          return (
            <div
              key={asset.id}
              className="absolute inset-0 w-full h-full transition-opacity duration-[120ms] ease-out"
              style={{
                backgroundColor: motif?.color || '#f0f0f0',
                opacity: index === activeIndex ? 1 : 0,
                zIndex: index === activeIndex ? 10 : 0,
                backgroundImage: asset.src ? `url(${asset.src})` : 'none',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          );
        })}
      </div>
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 z-[20]">
        {Array.from({ length: 144 }).map((_, i) => (
          <div
            key={i}
            onMouseEnter={() => handleHover(i)}
            className="w-full h-full"
          />
        ))}
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[30] pointer-events-none text-black/20 font-sans text-[10px] tracking-tighter mix-blend-difference">
        + CLICK TO ENTER
      </div>
    </div>
  );
}
