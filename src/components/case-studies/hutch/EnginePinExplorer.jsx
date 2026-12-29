'use client';

import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { DemoShell } from '@/components/case-studies/DemoShell';
import { HutchFrame, hutchChoice, hutchPrimary, hutchQuiet } from './HutchFrame';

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
        <button type="button" className={hutchChoice(showBroken)} aria-pressed={showBroken} onClick={() => { setMode('broken'); setRewritten(false); }}>
          What broke
        </button>
        <button type="button" className={hutchChoice(!showBroken)} aria-pressed={!showBroken} onClick={() => { setMode('fixed'); setStep(reduce ? FIX_STEPS.length : 0); }}>
          The fix
        </button>
      </div>

      <div className="mt-4">
        <HutchFrame title="Engine check">
          {showBroken ? (
            <div className="space-y-3">
              <pre className="overflow-x-auto rounded-lg bg-[#09090b] p-3 font-mono text-xs leading-6 text-[#e4e4e7] sm:text-sm">
{`pinned   size and SHA-256 from the release
on disk  ${mismatch ? 'size changed after the AppImage rewrite' : 'same bytes as the pin'}
result   ${mismatch ? 'pin failed. Hutch refused to start the engine.' : 'match. The engine can start.'}`}
              </pre>
              <button type="button" className={hutchPrimary()} onClick={() => setRewritten(true)}>
                Run the AppImage builder
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <ol className="space-y-2">
                {FIX_STEPS.map((item, index) => {
                  const done = step > index || verified;
                  const current = step === index && !verified;
                  return (
                    <li
                      key={item}
                      className={`rounded-lg border px-3 py-2 text-sm ${done ? 'border-[#34d399]/50 bg-[#12352b] text-[#f4f4f5]' : current ? 'border-[#34d399] bg-[#161618] text-[#f4f4f5]' : 'border-[#2a2a2e] text-[#d4d4d8]'}`}
                    >
                      {item}
                    </li>
                  );
                })}
              </ol>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className={hutchPrimary()}
                  onClick={() => setStep((value) => Math.min(FIX_STEPS.length, value + 1))}
                  disabled={verified}
                >
                  Next step
                </button>
                <button type="button" className={hutchQuiet()} onClick={() => setStep(0)}>
                  Reset steps
                </button>
              </div>
            </div>
          )}
        </HutchFrame>
      </div>

      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">
        {showBroken
          ? mismatch
            ? 'The AppImage builder rewrites every program file it bundles, patching library paths. The pin no longer matched, and Hutch refused to run it.'
            : 'The engine still matches the pin. Run the builder to see the rewrite.'
          : verified
            ? 'The archive and the unpacked engine both match. Hutch installs the engine and starts it. Any mismatch stops with a plain error.'
            : 'The installers carry ZeroClaw\'s own release archive, copied byte for byte. Step through first launch.'}
      </p>
    </DemoShell>
  );
}
