import React, { use, useMemo } from 'react';
import data from '@/content/data.json';
import ColorBlock from '@/components/ColorBlock';
import { getRandomInt, shuffleWithSeed } from '@/lib/utils';

type Props = {
  params: Promise<{ tag: string }>;
};

export default function TagGalleryPage({ params }: Props) {
  const { tag } = use(params);
  const motif = data.motifs.find(m => m.id === tag);
  const taggedAssets = data.assets.filter(a => a.motifTags.includes(tag));

  const seed = useMemo(() => {
    let hash = 0;
    for (let i = 0; i < tag.length; i++) {
      hash = tag.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash);
  }, [tag]);

  const gridItems = useMemo(() => {
    const shuffled = shuffleWithSeed(taggedAssets, seed);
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
  }, [taggedAssets, seed]);

  if (!motif) return <div className="p-16">motif not found</div>;

  return (
    <main className="min-h-screen">
      <section className="fala-grid !mt-0 !p-4">
        {gridItems.map((item) => (
          <ColorBlock
            key={item.id}
            assetId={item.id}
            gridStyle={item.gridStyle}
          />
        ))}
      </section>
      <div className="h-[50vh]" />
    </main>
  );
}
