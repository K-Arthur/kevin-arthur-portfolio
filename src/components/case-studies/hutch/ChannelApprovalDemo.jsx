'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const LOOKS_LIKE_DECISION = new Set(['yes', 'approve', 'ok']);

export default function ChannelApprovalDemo() {
  const [draft, setDraft] = useState('yes');
  const [log, setLog] = useState(
    'A job is waiting. Try sending a Telegram reply. Approvals stay on the desktop.'
  );
  const [telegramRefused, setTelegramRefused] = useState(false);
  const [desktopDecision, setDesktopDecision] = useState(null);
  const reduce = useReducedMotion();

  const sendTelegram = (event) => {
    event.preventDefault();
    const text = draft.trim().toLowerCase();
    if (!text) return;
    setTelegramRefused(true);
    if (LOOKS_LIKE_DECISION.has(text)) {
      setLog(
        'Hutch refuses it, records the refusal, and answers that approvals are decided on the Hutch desktop or phone approval surface.'
      );
    } else {
      setLog(
        'Any other message sent while the job waits is refused too, so a channel reply can never be taken as the decision.'
      );
    }
  };

  const decideDesktop = (decision) => {
    setDesktopDecision(decision);
    setLog(
      decision === 'approve'
        ? 'The approval is decided on the Hutch desktop. A phone decision must also carry a valid signature from a paired device.'
        : 'The parked action stays refused. The decision happened on the desktop, not in Telegram.'
    );
  };

  const reset = () => {
    setDraft('yes');
    setTelegramRefused(false);
    setDesktopDecision(null);
    setLog('A job is waiting. Try sending a Telegram reply. Approvals stay on the desktop.');
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-12 p-6 md:p-8 rounded-2xl border border-border bg-card shadow-xl">
      <div className="mb-6">
        <h3 className="font-bold text-lg">Channels can ask. They cannot approve.</h3>
        <p className="text-sm text-muted-foreground">
          A channel is a request surface. Send a Telegram reply while a job waits, then decide it on the desktop.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-border/70 bg-background p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Telegram
          </div>
          <form onSubmit={sendTelegram} className="space-y-3">
            <label htmlFor="hutch-telegram-reply" className="sr-only">
              Telegram reply
            </label>
            <input
              id="hutch-telegram-reply"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="yes, approve, ok, or anything else"
              autoComplete="off"
            />
            <button
              type="submit"
              className="w-full px-3 py-2 rounded-lg bg-secondary text-foreground text-sm font-semibold hover:bg-secondary/80 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              Send reply
            </button>
          </form>
          {telegramRefused && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-sm text-amber-800 dark:text-amber-300 leading-relaxed"
            >
              Refused. Only the paired Telegram account is listened to, and it still cannot approve.
            </motion.p>
          )}
        </div>

        <div className="rounded-xl border border-primary/30 bg-primary/[0.06] p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            Desktop approval
          </div>
          <p className="text-sm text-foreground/85 leading-relaxed mb-4">
            The parked action waits here. This is the surface that can decide it.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => decideDesktop('approve')}
              className="flex-1 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              Approve
            </button>
            <button
              type="button"
              onClick={() => decideDesktop('deny')}
              className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm font-semibold hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              Deny
            </button>
          </div>
          {desktopDecision && (
            <p className="mt-3 text-sm font-medium text-foreground">
              Decided on the desktop: {desktopDecision === 'approve' ? 'yes' : 'no'}.
            </p>
          )}
        </div>
      </div>

      <p className="mt-5 text-sm rounded-lg border border-border bg-background px-4 py-3 leading-relaxed" role="status" aria-live="polite">
        {log}
      </p>
      <p className="mt-3 text-sm font-medium text-foreground/90">
        A channel can ask for things. It can never approve one.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 text-sm font-medium text-primary hover:text-primary/80 focus:outline-none focus:ring-2 focus:ring-ring rounded-md"
      >
        Reset
      </button>
    </div>
  );
}
