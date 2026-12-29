'use client';

import { useState } from 'react';

export default function ConfidenceSimulator() {
  const [confidence, setConfidence] = useState(92);
  const low = confidence < 80;
  const moderate = confidence >= 80 && confidence < 90;
  const label = low ? 'Low confidence' : moderate ? 'Moderate confidence' : 'High confidence';
  const alert = low
    ? 'Human review required. The model is unsure.'
    : moderate
      ? 'Verify the findings with the clinical picture.'
      : 'The example score is high. The clinician can still disagree.';

  return (
    <section className="not-prose my-8 rounded-2xl border border-border bg-card p-4 sm:p-5">
      <h3 className="text-lg font-semibold text-foreground">Confidence on the diagnostic view</h3>
      <p className="mt-1 text-sm text-foreground/80">
        Example only. Move the slider to see how the screen changes when the score drops. This is not a real scan.
      </p>

      <div className="mt-4 rounded-xl border border-border bg-background p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="font-semibold text-foreground">Chest X-ray, example</p>
          <p className="text-sm font-medium text-foreground">{label}</p>
        </div>
        <p className="mt-3 text-sm text-foreground">
          Score: <span className="font-semibold">{confidence}%</span>
        </p>
        <p className="mt-2 text-sm text-foreground/80">{alert}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="min-h-[44px] rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
          >
            {low ? 'Request specialist review' : 'Add to report'}
          </button>
          <button
            type="button"
            className="min-h-[44px] rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground"
          >
            Clinician disagrees
          </button>
        </div>
      </div>

      <label htmlFor="confidence-level" className="mt-4 block text-sm font-medium text-foreground">
        Example confidence score
      </label>
      <input
        id="confidence-level"
        type="range"
        min="50"
        max="99"
        value={confidence}
        onChange={(event) => setConfidence(Number(event.target.value))}
        className="mt-2 h-11 w-full accent-primary"
      />
      <p className="text-sm text-foreground/80">Below 80%, the screen asks for review before proceed.</p>
      <p className="mt-2 text-sm text-foreground" role="status" aria-live="polite">
        {label}. {alert}
      </p>
    </section>
  );
}
