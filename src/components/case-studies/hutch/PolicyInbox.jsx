'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ACTIONS = [
  {
    id: 'write',
    label: 'Write a file in the Hutch folder',
    outcome: 'park',
    outcomeLabel: 'Parked for approval',
    detail:
      'When the Hutch folder is set up, it is added to the allowed paths with automatic approval turned off, so writes inside it wait for a yes.',
  },
  {
    id: 'send',
    label: 'Send something new',
    outcome: 'park',
    outcomeLabel: 'Needs a person',
    detail: 'A new send always needs a person.',
  },
  {
    id: 'carveout',
    label: 'Pay, sign, or delete',
    outcome: 'deny',
    outcomeLabel: 'Refused outright',
    detail:
      'Paying, signing and deleting are refused outright by the tool path, even if the policy check would allow them.',
  },
];

const OUTCOMES = [
  { id: 'allow', label: 'Allow', hint: 'The action may run.' },
  { id: 'deny', label: 'Deny', hint: 'The action is refused.' },
  { id: 'park', label: 'Park', hint: 'It waits in the approval inbox.' },
];

export default function PolicyInbox() {
  const [active, setActive] = useState('write');
  const reduce = useReducedMotion();
  const action = ACTIONS.find((item) => item.id === active);

  return (
    <div className="w-full max-w-3xl mx-auto my-12 p-6 md:p-8 rounded-2xl border border-border bg-card shadow-xl">
      <div className="mb-6">
        <h3 className="font-bold text-lg">Every action hits a policy check</h3>
        <p className="text-sm text-muted-foreground">
          Pick an action. The check can allow it, deny it, or park it for approval.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 mb-5" role="tablist" aria-label="Proposed actions">
        {ACTIONS.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(item.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium border text-left min-h-[44px] transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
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

      <div className="grid grid-cols-3 gap-2 mb-5" aria-hidden="true">
        {OUTCOMES.map((outcome) => {
          const lit = action?.outcome === outcome.id;
          return (
            <div
              key={outcome.id}
              className={`rounded-xl border px-3 py-3 text-center transition-colors ${
                lit
                  ? 'border-primary bg-primary/10 text-foreground'
                  : 'border-border/60 bg-background/60 text-muted-foreground'
              }`}
            >
              <div className="text-sm font-semibold">{outcome.label}</div>
              <div className="text-[11px] mt-1 leading-snug">{outcome.hint}</div>
            </div>
          );
        })}
      </div>

      <motion.div
        key={action.id}
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-border bg-background p-4"
        role="status"
        aria-live="polite"
      >
        <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
          {action.outcomeLabel}
        </div>
        <p className="text-sm text-foreground/85 leading-relaxed">{action.detail}</p>
      </motion.div>
    </div>
  );
}
