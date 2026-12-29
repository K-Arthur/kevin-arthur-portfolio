'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { DemoShell } from '@/components/case-studies/DemoShell';
import { HutchFrame, hutchChoice, hutchPrimary, hutchQuiet } from './HutchFrame';

const ACTIONS = [
  {
    id: 'write',
    label: 'Write a file in the Hutch folder',
    command: 'Write practice.txt',
    rule: 'Writes in the Hutch folder wait for a yes.',
    outcome: 'park',
  },
  {
    id: 'send',
    label: 'Send something new',
    command: 'Send a new message',
    rule: 'A new send always needs a person.',
    outcome: 'park',
  },
  {
    id: 'carveout',
    label: 'Pay, sign, or delete',
    command: 'Delete a file',
    rule: 'Paying, signing and deleting are refused by the tool path.',
    outcome: 'tool',
  },
];

export default function PolicyInbox() {
  const reduce = useReducedMotion();
  const [actionId, setActionId] = useState(null);
  const [phase, setPhase] = useState('idle');
  const [decision, setDecision] = useState(null);
  const action = ACTIONS.find((item) => item.id === actionId) || null;

  useEffect(() => {
    if (phase !== 'travel') return undefined;
    const timer = setTimeout(() => setPhase('landed'), reduce ? 0 : 500);
    return () => clearTimeout(timer);
  }, [phase, reduce]);

  const run = (id) => {
    setActionId(id);
    setDecision(null);
    setPhase(reduce ? 'landed' : 'travel');
  };

  const landed = phase === 'landed';
  const parked = Boolean(action) && landed && action.outcome === 'park' && !decision;
  const status = !action
    ? 'Pick an action. Hutch checks it before anything runs.'
    : !landed
    ? phase === 'travel'
      ? `${action.label} is moving through the policy check.`
      : 'Pick an action. Hutch checks it before anything runs.'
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
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap" role="group" aria-label="Proposed actions">
        {ACTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === actionId}
            onClick={() => run(item.id)}
            className={`${hutchChoice(item.id === actionId)} sm:flex-1`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <HutchFrame title="Approvals">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#fbbf24]">Waiting on you</p>
          {!action || !landed ? (
            <p className="mt-3 text-sm text-[#d4d4d8]">
              {phase === 'travel' ? 'Checking the policy…' : 'No action is waiting yet.'}
            </p>
          ) : (
            <div className="mt-3 rounded-xl border border-[#2a2a2e] bg-[#161618] p-3">
              <p className="text-sm font-semibold">Hutch wants to: {action.command}</p>
              <p className="mt-2 text-xs font-semibold text-[#a1a1aa]">Why it parked</p>
              <p className="mt-1 text-sm text-[#e4e4e7]">{action.rule}</p>
              {parked && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" className={hutchPrimary()} onClick={() => setDecision('approve')}>
                    Approve once
                  </button>
                  <button type="button" className={hutchQuiet()} onClick={() => setDecision('deny')}>
                    Deny
                  </button>
                </div>
              )}
              {landed && action.outcome === 'tool' && (
                <div className="mt-3">
                  <button type="button" className={hutchQuiet()} onClick={() => setDecision('approve')}>
                    Try to approve anyway
                  </button>
                  {decision === 'approve' && (
                    <p className="mt-2 text-sm text-[#fecaca]">Still refused. The tool path does not run this action.</p>
                  )}
                </div>
              )}
              {decision && action.outcome === 'park' && (
                <p className="mt-3 text-sm text-[#d4d4d8]">
                  {decision === 'approve' ? 'Approved once.' : 'Denied.'}
                </p>
              )}
            </div>
          )}
        </HutchFrame>
      </div>

      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">
        {status}
      </p>
    </DemoShell>
  );
}
