'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { DemoShell, choiceClass, quietButtonClass } from '@/components/case-studies/DemoShell';

const ACTIONS = [
  {
    id: 'write',
    label: 'Write a file in the Hutch folder',
    rule: 'When the Hutch folder is set up, it is added to the allowed paths with automatic approval turned off, so writes inside it wait for a yes.',
    outcome: 'park',
  },
  {
    id: 'send',
    label: 'Send something new',
    rule: 'A new send always needs a person.',
    outcome: 'park',
  },
  {
    id: 'carveout',
    label: 'Pay, sign, or delete',
    rule: 'Paying, signing and deleting are refused outright by the tool path, even if the policy check would allow them.',
    outcome: 'tool',
  },
];

const RULES = [
  'Every action goes through a policy check that can allow it, deny it, or park it for approval.',
  'Writes in the Hutch folder wait for a yes.',
  'A new send always needs a person.',
  'Paying, signing and deleting are refused by the tool path.',
];

export default function PolicyInbox() {
  const reduce = useReducedMotion();
  const [actionId, setActionId] = useState('write');
  const [phase, setPhase] = useState('idle');
  const [decision, setDecision] = useState(null);
  const action = ACTIONS.find((item) => item.id === actionId);

  useEffect(() => {
    if (phase !== 'travel') return undefined;
    const timer = setTimeout(() => setPhase('landed'), reduce ? 0 : 700);
    return () => clearTimeout(timer);
  }, [phase, reduce]);

  const run = (id) => {
    setActionId(id);
    setDecision(null);
    setPhase(reduce ? 'landed' : 'travel');
  };

  const landed = phase === 'landed';
  const parked = landed && action.outcome === 'park' && !decision;
  const status = !landed
    ? phase === 'travel'
      ? `${action.label} is moving through the policy check.`
      : 'Pick an action, then run the check.'
    : action.outcome === 'tool'
      ? 'The tool path refused this action. Approval does not change that.'
      : decision === 'approve'
        ? 'Approved in the inbox. The write or send may run.'
        : decision === 'deny'
          ? 'Denied in the inbox. The action does not run.'
          : 'Parked. The action waits in the approval inbox.';

  return (
    <DemoShell
      title="Every action hits a policy check"
      intro="Pick an action. The check can allow it, deny it, or park it for approval."
    >
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2" role="group" aria-label="Proposed actions">
        {ACTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === actionId}
            onClick={() => run(item.id)}
            className={choiceClass(item.id === actionId)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="rounded-xl border border-border bg-background p-3">
          <p className="text-xs font-semibold text-foreground/70">Action</p>
          <p className={`mt-2 inline-flex rounded-md border px-2 py-1 text-sm ${phase === 'travel' && !reduce ? 'translate-x-2' : ''} border-primary/40 bg-primary/10`}>
            {action.label}
          </p>
        </div>
        <p className="text-center text-sm text-foreground/70" aria-hidden="true">to</p>
        <div className="rounded-xl border border-border bg-background p-3">
          <p className="text-xs font-semibold text-foreground/70">Policy check</p>
          <ul className="mt-2 space-y-1">
            {RULES.map((rule) => {
              const matched = landed && (
                (action.id === 'write' && rule.startsWith('Writes')) ||
                (action.id === 'send' && rule.startsWith('A new send')) ||
                (action.id === 'carveout' && rule.startsWith('Paying')) ||
                rule.startsWith('Every action')
              );
              return (
                <li
                  key={rule}
                  className={`rounded-md px-2 py-1 text-xs leading-snug ${matched ? 'bg-primary/10 text-foreground font-medium' : 'text-foreground/70'}`}
                >
                  {rule}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2" aria-hidden="true">
        {[
          ['allow', 'Allow'],
          ['deny', 'Deny'],
          ['park', 'Park'],
        ].map(([id, label]) => {
          const lit = landed && ((action.outcome === 'park' && id === 'park') || (action.outcome === 'tool' && id === 'deny'));
          return (
            <div
              key={id}
              className={`rounded-lg border px-2 py-2 text-center text-sm font-semibold ${lit ? 'border-primary bg-primary/10 text-foreground' : 'border-border text-foreground/70'}`}
            >
              {label}
            </div>
          );
        })}
      </div>

      {parked && (
        <div className="mt-3 rounded-xl border border-border bg-background p-3">
          <p className="text-sm font-semibold text-foreground">Approval inbox</p>
          <p className="mt-1 text-sm text-foreground/80">{action.label}</p>
          <div className="mt-3 flex gap-2">
            <button type="button" className={choiceClass(true)} onClick={() => setDecision('approve')}>
              Approve
            </button>
            <button type="button" className={quietButtonClass()} onClick={() => setDecision('deny')}>
              Deny
            </button>
          </div>
        </div>
      )}

      {landed && action.outcome === 'tool' && (
        <div className="mt-3 rounded-xl border border-border bg-background p-3">
          <p className="text-sm font-semibold text-foreground">Tool path</p>
          <p className="mt-1 text-sm text-foreground/80">{action.rule}</p>
          <button
            type="button"
            className={`${quietButtonClass()} mt-3`}
            onClick={() => setDecision('approve')}
          >
            Try to approve anyway
          </button>
          {decision === 'approve' && (
            <p className="mt-2 text-sm text-foreground">Still refused. The tool path does not run this action.</p>
          )}
        </div>
      )}

      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">
        {status}
      </p>
    </DemoShell>
  );
}
