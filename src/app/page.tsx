'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { cn, getRandomInt, shuffleWithSeed } from '@/lib/utils';
import data from '@/content/data.json';
import ColorBlock from '@/components/ColorBlock';
import OpeningSequence from '@/components/OpeningSequence';

export default function Home() {
  const [seed, setSeed] = useState<number | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    setSeed(Math.floor(Math.random() * 1000));
  }, []);

  const gridItems = useMemo(() => {
    if (seed === null) return [];
    const shuffled = shuffleWithSeed(data.assets, seed).slice(0, 20);
    let currentColumn = 1;
    let currentRow = 1;

    return shuffled.map((asset, i) => {
      const type = getRandomInt(seed + i, 0, 3);
      let colSpan = 9;
      let rowSpan = 15;

      if (type === 0) { colSpan = 9; rowSpan = 21; }
      else if (type === 1) { colSpan = 12; rowSpan = 16; }
      else if (type === 2) { colSpan = 9; rowSpan = 16; }
      else { colSpan = 16; rowSpan = 15; }

      const gap = getRandomInt(seed + i * 2, 10, 20);
      let startCol = currentColumn + gap;

      if (startCol + colSpan > 56) {
        startCol = getRandomInt(seed + i * 3, 1, 15);
        currentRow += getRandomInt(seed + i * 4, 40, 65);
      }

      currentColumn = startCol + colSpan;

      return {
        ...asset,
        gridStyle: {
          gridColumn: `${startCol} / span ${colSpan}`,
          gridRow: `${currentRow} / span ${rowSpan}`,
        }
      };
    });
  }, [seed]);

  if (seed === null) return null;

  return (
    <>
      {!hasEntered && (
        <OpeningSequence onEnter={() => setHasEntered(true)} />
      )}
      <main className={cn(
        "min-h-screen pt-24 transition-opacity duration-700",
        hasEntered ? "opacity-100" : "opacity-0 pointer-events-none"
      )}>
        <div className="fala-grid px-4">
          {gridItems.map((item) => (
            <ColorBlock
              key={item.id}
              assetId={item.id}
              gridStyle={item.gridStyle}
            />
          ))}
        </div>
        <div className="h-[50vh]" />
      </main>
    </>
  );
}
