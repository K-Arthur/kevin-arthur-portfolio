'use client';

import { useState } from 'react';
import { DemoShell } from '@/components/case-studies/DemoShell';
import { HutchFrame, hutchPrimary, hutchQuiet } from './HutchFrame';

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
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="hutch-chrome overflow-hidden rounded-2xl border border-[#2a2a2e] bg-[#0e1621] text-[#f4f4f5]">
          <div className="border-b border-[#2a2a2e] px-3 py-2 text-sm font-semibold">Hutch Demo</div>
          <div className="space-y-2 p-3">
            <p className="max-w-[90%] rounded-2xl rounded-tl-sm bg-[#2b5278] px-3 py-2 text-sm">
              Use the shell tool to run a command.
            </p>
            <p className="max-w-[95%] rounded-2xl bg-[#182533] px-3 py-2 text-sm text-[#e4e4e7]">
              Action waiting for approval. Decide on the Hutch desktop or phone approval surface.
            </p>
            {telegram && (
              <p className="max-w-[95%] rounded-2xl bg-[#182533] px-3 py-2 text-sm text-[#e4e4e7]">
                {telegram === 'decision'
                  ? 'Approvals are decided on the Hutch desktop or phone approval surface, not in this channel. Nothing was approved.'
                  : 'That message was refused. A channel reply cannot be taken as the decision.'}
              </p>
            )}
            <form onSubmit={sendTelegram} className="pt-1">
              <label htmlFor="hutch-telegram-reply" className="block text-sm text-[#e4e4e7]">
                Reply while the job waits
              </label>
              <input
                id="hutch-telegram-reply"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="mt-1 w-full min-h-[44px] rounded-lg border border-[#3f3f46] bg-[#0c0c0e] px-3 text-sm text-[#f4f4f5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34d399]"
                autoComplete="off"
              />
              <button type="submit" className={`${hutchPrimary()} mt-2 w-full`}>
                Send reply
              </button>
            </form>
          </div>
        </div>

        <HutchFrame title="Approvals">
          <p className="text-sm text-[#d4d4d8]">The parked action waits here. A channel cannot decide it.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={hutchPrimary()} onClick={() => setDesktop('approve')}>
              Approve once
            </button>
            <button type="button" className={hutchQuiet()} onClick={() => setDesktop('deny')}>
              Deny
            </button>
          </div>
          <div className="mt-4 border-t border-[#2a2a2e] pt-3">
            <p className="text-sm font-semibold">Phone approval</p>
            <p className="mt-1 text-sm text-[#d4d4d8]">A phone decision must carry a valid signature from a paired device.</p>
            <label className="mt-2 flex min-h-[44px] items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={phoneSigned}
                onChange={(event) => setPhoneSigned(event.target.checked)}
                className="h-5 w-5 accent-[#34d399]"
              />
              Paired device signature is present
            </label>
            <button
              type="button"
              className={`${hutchQuiet()} mt-2`}
              onClick={() => setPhone(phoneSigned ? 'accepted' : 'refused')}
            >
              Decide on the phone
            </button>
          </div>
        </HutchFrame>
      </div>

      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">{status}</p>
      <button
        type="button"
        className="mt-3 inline-flex min-h-[44px] items-center rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground"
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
