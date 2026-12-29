'use client';

import { useState } from 'react';

export default function SmartComments() {
  const [pins, setPins] = useState([
    { id: 1, text: 'Check the patient ID on this finding.' },
  ]);
  const [draft, setDraft] = useState('');
  const [activeId, setActiveId] = useState(1);

  const addComment = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const id = Date.now();
    setPins((current) => [...current, { id, text }]);
    setActiveId(id);
    setDraft('');
  };

  return (
    <section className="not-prose my-8 rounded-2xl border border-border bg-card p-4 sm:p-5">
      <h3 className="text-lg font-semibold text-foreground">Comment on a finding</h3>
      <p className="mt-1 text-sm text-foreground/80">
        Walkthrough of the commenting pattern. Add a note, open it, or remove it. This is not a live report.
      </p>

      <ul className="mt-4 space-y-2">
        {pins.map((pin) => (
          <li key={pin.id}>
            <button
              type="button"
              className="min-h-[44px] w-full rounded-lg border border-border bg-background px-3 py-2 text-left text-sm text-foreground"
              aria-pressed={activeId === pin.id}
              onClick={() => setActiveId(pin.id)}
            >
              {pin.text}
            </button>
          </li>
        ))}
      </ul>

      {activeId ? (
        <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">
          Open comment: {pins.find((pin) => pin.id === activeId)?.text}
        </p>
      ) : null}

      <form onSubmit={addComment} className="mt-4">
        <label htmlFor="collaborate-comment" className="block text-sm font-medium text-foreground">
          New comment
        </label>
        <input
          id="collaborate-comment"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          className="mt-1 min-h-[44px] w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="submit" className="min-h-[44px] rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">
            Add comment
          </button>
          <button
            type="button"
            className="min-h-[44px] rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground"
            onClick={() => {
              setPins((current) => current.filter((pin) => pin.id !== activeId));
              setActiveId(null);
            }}
            disabled={!activeId}
          >
            Remove open comment
          </button>
        </div>
      </form>
    </section>
  );
}
