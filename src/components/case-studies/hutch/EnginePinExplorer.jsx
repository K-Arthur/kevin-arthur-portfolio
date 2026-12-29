'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const STAGES = [
  {
    id: 'broken',
    label: 'What broke',
    pin: 'mismatch',
    pinLabel: 'Pin refused the engine',
    body: 'The AppImage builder rewrites every program file it bundles, patching library paths. That changed the engine\'s size, the pin no longer matched, and Hutch refused to run it. The check was doing its job; the packaging step was the problem.',
  },
  {
    id: 'fixed',
    label: 'The fix',
    pin: 'match',
    pinLabel: 'Archive and engine both match',
    body: 'The installers now carry ZeroClaw\'s own release archive, copied byte for byte, which the packagers leave untouched. On first launch the desktop app finds that archive and passes it to the background service. The service checks the archive against its pinned hash, unpacks only the engine into a fresh folder, checks the engine\'s size and hash as before, installs it and starts it. Any mismatch stops with a plain error.',
  },
];

export default function EnginePinExplorer() {
  const [active, setActive] = useState('broken');
  const reduce = useReducedMotion();
  const stage = STAGES.find((item) => item.id === active);
  const matched = stage.pin === 'match';

  return (
    <div className="w-full max-w-3xl mx-auto my-12 p-6 md:p-8 rounded-2xl border border-border bg-card shadow-xl">
      <div className="mb-6">
        <h3 className="font-bold text-lg">Size and SHA-256 against a pin</h3>
        <p className="text-sm text-muted-foreground">
          Hutch checks the engine&apos;s size and SHA-256 hash against pinned values and refuses anything that does not match.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-5" role="tablist" aria-label="Packaging story">
        {STAGES.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(item.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
                selected
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background border-border text-foreground/80 hover:bg-secondary'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        className={`rounded-xl border px-4 py-3 mb-4 font-mono text-sm ${
          matched
            ? 'border-emerald-500/40 bg-emerald-500/[0.08] text-emerald-800 dark:text-emerald-300'
            : 'border-red-500/40 bg-red-500/[0.08] text-red-800 dark:text-red-300'
        }`}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span>engine size + SHA-256</span>
          <span>{matched ? 'matches pin' : 'size changed, pin fails'}</span>
        </div>
      </div>

      <motion.div
        key={stage.id}
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-background p-4"
        role="status"
        aria-live="polite"
      >
        <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
          {stage.pinLabel}
        </div>
        <p className="text-sm text-foreground/85 leading-relaxed">{stage.body}</p>
      </motion.div>
    </div>
  );
}
