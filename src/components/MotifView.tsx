'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import data from '@/content/data.json';

interface MotifViewProps {
  id: string;
  isOverlay?: boolean;
}

export default function MotifView({ id, isOverlay }: MotifViewProps) {
  const motif = data.motifs.find(m => m.id === id);
  const relatedAssets = data.assets.filter(a => a.motifTags.includes(id));

  if (!motif) return <div className="p-16">motif not found</div>;

  return (
    <div className={cn(
      "flex flex-col gap-16 p-4 pt-20",
      isOverlay ? "bg-white w-full h-full overflow-auto z-[60]" : "min-h-screen"
    )}>
      <header className="max-w-xl">
        <h2 className="text-4xl font-black lowercase tracking-tighter">{motif.label}</h2>
        <p className="mt-4 text-sm opacity-40 lowercase">{motif.description}</p>
      </header>
      <div className="fala-grid !mt-0 !p-0">
        {relatedAssets.map((asset, index) => (
          <div
            key={asset.id}
            style={{
              gridColumn: `${(index * 12) % 40 + 1} / span 12`,
              gridRowStart: Math.floor(index / 2) * 20 + 1
            }}
            className="fala-cell group"
          >
            <div className="aspect-[0.789/1] bg-zinc-100 flex items-center justify-center">
              <span className="text-[10px] opacity-10 group-hover:opacity-100 transition-opacity">
                {asset.projectId} / {asset.id}
              </span>
            </div>
            <span className="fala-label">{asset.id}</span>
          </div>
        ))}
      </div>
      <div className="h-[20vh]" />
    </div>
  );
}
