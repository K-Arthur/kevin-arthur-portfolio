'use client';

import { useState } from 'react';
import { DemoShell, choiceClass, quietButtonClass } from '@/components/case-studies/DemoShell';

const LOOKS_LIKE_DECISION = new Set(['yes', 'approve', 'ok']);

export default function ChannelApprovalDemo() {
  const [draft, setDraft] = useState('yes');
  const [telegram, setTelegram] = useState(null);
  const [desktop, setDesktop] = useState(null);
  const [phoneSigned, setPhoneSigned] = useState(false);
  const [phone, setPhone] = useState(null);

  const sendTelegram = (event) => {
    event.preventDefault();
    const text = draft.trim().toLowerCase();
    if (!text) return;
    setTelegram(LOOKS_LIKE_DECISION.has(text) ? 'decision' : 'other');
  };

  const status = phone
    ? phone === 'refused'
      ? 'The phone decision was refused because it did not carry a valid signature from a paired device.'
      : 'The phone decision carried a valid signature from a paired device.'
    : desktop
      ? desktop === 'approve'
        ? 'Decided on the Hutch desktop. The parked action may run.'
        : 'Denied on the Hutch desktop. The parked action does not run.'
      : telegram === 'decision'
        ? 'Hutch refuses it, records the refusal, and answers that approvals are decided on the Hutch desktop or phone approval surface.'
        : telegram === 'other'
          ? 'Any other message sent while the job waits is refused too, so a channel reply can never be taken as the decision.'
          : 'A job is waiting. A channel can ask for things. It can never approve one.';

  return (
    <DemoShell
      title="Channels can ask. They cannot approve."
      intro="A channel is a request surface. Send a Telegram reply while a job waits, then decide it on the desktop."
    >
      <div className="grid gap-3 md:grid-cols-2">
        <form onSubmit={sendTelegram} className="rounded-xl border border-border bg-background p-3">
          <p className="text-sm font-semibold text-foreground">Telegram</p>
          <label htmlFor="hutch-telegram-reply" className="mt-2 block text-sm text-foreground">
            Reply while the job waits
          </label>
          <input
            id="hutch-telegram-reply"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="mt-1 w-full min-h-[44px] px-3 rounded-lg border border-border bg-card text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            autoComplete="off"
          />
          <button type="submit" className={`${choiceClass(true)} mt-2 w-full`}>
            Send reply
          </button>
        </form>

        <div className="rounded-xl border border-border bg-background p-3">
          <p className="text-sm font-semibold text-foreground">Desktop approval</p>
          <p className="mt-1 text-sm text-foreground/80">The parked action waits here.</p>
          <div className="mt-3 flex gap-2">
            <button type="button" className={choiceClass(true)} onClick={() => setDesktop('approve')}>
              Approve
            </button>
            <button type="button" className={quietButtonClass()} onClick={() => setDesktop('deny')}>
              Deny
            </button>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-border bg-background p-3">
        <p className="text-sm font-semibold text-foreground">Phone approval</p>
        <p className="mt-1 text-sm text-foreground/80">A phone decision must also carry a valid signature from a paired device.</p>
        <label className="mt-2 flex items-center gap-2 text-sm text-foreground min-h-[44px]">
          <input
            type="checkbox"
            checked={phoneSigned}
            onChange={(event) => setPhoneSigned(event.target.checked)}
            className="h-5 w-5"
          />
          Paired device signature is present
        </label>
        <button
          type="button"
          className={`${quietButtonClass()} mt-2`}
          onClick={() => setPhone(phoneSigned ? 'accepted' : 'refused')}
        >
          Decide on the phone
        </button>
      </div>

      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">{status}</p>
      <button
        type="button"
        className={`${quietButtonClass()} mt-3`}
        onClick={() => {
          setDraft('yes');
          setTelegram(null);
          setDesktop(null);
          setPhone(null);
          setPhoneSigned(false);
        }}
      >
        Reset
      </button>
    </DemoShell>
  );
}
