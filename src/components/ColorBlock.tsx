'use client';

import React from 'react';
import Link from 'next/link';
import data from '@/content/data.json';

interface ColorBlockProps {
  assetId: string;
  gridStyle: React.CSSProperties;
}

export default function ColorBlock({ assetId, gridStyle }: ColorBlockProps) {
  const asset = data.assets.find(a => a.id === assetId);
  if (!asset) return null;

  const primaryTag = asset.motifTags[0];
  const otherTags = asset.motifTags.filter(t => t !== primaryTag);
  const jumpTag = otherTags.length > 0
    ? otherTags[Math.floor(Math.random() * otherTags.length)]
    : primaryTag;

  const motif = data.motifs.find(m => m.id === primaryTag);
  const color = motif?.color || "#F3F4F6";

  return (
    <div style={gridStyle} className="group flex flex-col gap-2">
      <Link
        href={`/tags/${jumpTag}`}
        style={{ backgroundColor: color }}
        className="flex-1 w-full border border-black/5 transition-opacity duration-200 hover:opacity-70"
      />
      <div className="flex justify-start items-center mt-2 font-mono text-[9px] uppercase tracking-[-0.01em] opacity-40 select-none">
        <span>{asset.id.split('-').join('')} // {asset.projectId}</span>
      </div>
    </div>
  );
}
