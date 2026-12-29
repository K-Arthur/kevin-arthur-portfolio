'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function HeatmapToggle() {
  const [showHeatmap, setShowHeatmap] = useState(false);

  return (
    <section className="not-prose my-8 rounded-2xl border border-border bg-card p-4 sm:p-5">
      <h3 className="text-lg font-semibold text-foreground">Show where the model looked</h3>
      <p className="mt-1 text-sm text-foreground/80">
        Example overlay on a chest X-ray. The heatmap is a design illustration, not a model result.
      </p>
      <div className="relative mx-auto mt-4 aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl bg-black">
        <Image
          src="/chest-xray-pa.jpg"
          alt={showHeatmap ? 'Chest X-ray with an example heatmap overlay' : 'Chest X-ray without the heatmap'}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
        />
        {showHeatmap ? (
          <div
            className="pointer-events-none absolute inset-0 opacity-70 mix-blend-screen"
            style={{
              background:
                'radial-gradient(circle at 35% 45%, #ff0d0d 0%, #ff8e0d 25%, transparent 60%), radial-gradient(circle at 65% 55%, #ff0d0d 0%, #ff4e0d 20%, transparent 50%)',
            }}
            aria-hidden="true"
          />
        ) : null}
      </div>
      <button
        type="button"
        className="mt-4 min-h-[44px] rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground"
        aria-pressed={showHeatmap}
        onClick={() => setShowHeatmap((value) => !value)}
      >
        {showHeatmap ? 'Hide the heatmap' : 'Show the heatmap'}
      </button>
      <p className="mt-2 text-sm text-foreground" role="status" aria-live="polite">
        {showHeatmap ? 'Heatmap shown on the example image.' : 'Heatmap hidden.'}
      </p>
    </section>
  );
}
