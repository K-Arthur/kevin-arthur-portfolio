'use client';

import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { DemoShell, choiceClass, quietButtonClass } from '@/components/case-studies/DemoShell';

const FIX_STEPS = [
  'The desktop app finds ZeroClaw\'s release archive and passes it to the background service.',
  'The service checks the archive against its pinned hash.',
  'It unpacks only the engine into a fresh folder.',
  'It checks the engine\'s size and hash, installs it, and starts it.',
];

export default function EnginePinExplorer() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState('broken');
  const [rewritten, setRewritten] = useState(false);
  const [step, setStep] = useState(0);

  const showBroken = mode === 'broken';
  const mismatch = showBroken && rewritten;
  const verified = !showBroken && step >= FIX_STEPS.length;

  return (
    <DemoShell
      title="Size and SHA-256 against a pin"
      intro="Hutch checks the engine's size and SHA-256 hash against pinned values and refuses anything that does not match."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Packaging story">
        <button type="button" className={choiceClass(showBroken)} aria-pressed={showBroken} onClick={() => { setMode('broken'); setRewritten(false); }}>
          What broke
        </button>
        <button type="button" className={choiceClass(!showBroken)} aria-pressed={!showBroken} onClick={() => { setMode('fixed'); setStep(reduce ? FIX_STEPS.length : 0); }}>
          The fix
        </button>
      </div>

      {showBroken ? (
        <div className="mt-4 space-y-3">
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-xs font-semibold text-foreground/70">Pinned values</p>
              <p className="mt-2 text-sm text-foreground">Expected size and SHA-256</p>
              <div className="mt-2 flex gap-1" aria-hidden="true">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className="h-6 flex-1 rounded-sm bg-primary/30" />
                ))}
              </div>
            </div>
            <div className={`rounded-xl border p-3 ${mismatch ? 'border-red-700 bg-red-50 dark:border-red-400 dark:bg-red-950' : 'border-border bg-background'}`}>
              <p className="text-xs font-semibold text-foreground/70">Engine on disk</p>
              <p className="mt-2 text-sm text-foreground">{mismatch ? 'Size changed after the builder rewrite' : 'Same bytes as the pin'}</p>
              <div className="mt-2 flex gap-1" aria-hidden="true">
                {Array.from({ length: mismatch ? 10 : 8 }).map((_, i) => (
                  <span key={i} className={`h-6 flex-1 rounded-sm ${mismatch ? 'bg-red-700/70 dark:bg-red-400/70' : 'bg-primary/30'}`} />
                ))}
              </div>
            </div>
          </div>
          <button type="button" className={choiceClass(true)} onClick={() => setRewritten(true)}>
            Run the AppImage builder
          </button>
          <p className="text-sm text-foreground" role="status" aria-live="polite">
            {mismatch
              ? 'The AppImage builder rewrites every program file it bundles, patching library paths. The pin no longer matched, and Hutch refused to run it.'
              : 'The engine still matches the pin. Run the builder to see the rewrite.'}
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <ol className="space-y-2">
            {FIX_STEPS.map((item, index) => {
              const done = step > index;
              const current = step === index;
              return (
                <li
                  key={item}
                  className={`rounded-lg border px-3 py-2 text-sm ${done || verified ? 'border-emerald-700 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950 dark:text-emerald-50' : current ? 'border-primary bg-primary/10 text-foreground' : 'border-border text-foreground/70'}`}
                >
                  {item}
                </li>
              );
            })}
          </ol>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={choiceClass(true)}
              onClick={() => setStep((value) => Math.min(FIX_STEPS.length, value + 1))}
              disabled={verified}
            >
              Next step
            </button>
            <button type="button" className={quietButtonClass()} onClick={() => setStep(0)}>
              Reset steps
            </button>
          </div>
          <p className="text-sm text-foreground" role="status" aria-live="polite">
            {verified
              ? 'The archive and the unpacked engine both match. Hutch installs the engine and starts it. Any mismatch stops with a plain error.'
              : 'The installers carry ZeroClaw\'s own release archive, copied byte for byte. Step through first launch.'}
          </p>
        </div>
      )}
    </DemoShell>
  );
}
