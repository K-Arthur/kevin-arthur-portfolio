'use client';

import { useState } from 'react';
import { DemoShell, choiceClass } from '@/components/case-studies/DemoShell';

const VIEWS = [
  {
    id: 'split',
    label: 'Separate files',
    detail: 'A vector illustration lives in one app. The page lives in another. Each hop costs design intent.',
  },
  {
    id: 'one',
    label: 'One scene graph',
    detail: 'A vector illustration inside a layout frame stays the same object, not a flattened proxy.',
  },
];

export default function DocumentModelExplorer() {
  const [view, setView] = useState('one');
  const current = VIEWS.find((item) => item.id === view);

  return (
    <DemoShell
      title="Separate files, or one scene"
      intro="Design, Print, Draw, Photo, Motion, and Email are workspaces over the same document."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Document model">
        {VIEWS.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === view} className={choiceClass(item.id === view)} onClick={() => setView(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {view === 'split' ? (
          <>
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-sm font-semibold">Illustration file</p>
              <p className="mt-2 text-sm text-foreground/80">Vector mark, copied out</p>
            </div>
            <div className="rounded-xl border border-border bg-background p-3">
              <p className="text-sm font-semibold">Layout file</p>
              <p className="mt-2 text-sm text-foreground/80">Page with a flattened stand-in</p>
            </div>
          </>
        ) : (
          <div className="sm:col-span-2 rounded-xl border border-primary/40 bg-background p-3">
            <p className="text-sm font-semibold">One document</p>
            <div className="mt-2 rounded-lg border border-border p-3">
              <p className="text-sm">Layout frame</p>
              <div className="mt-2 rounded-md border border-primary/40 bg-primary/10 px-3 py-2 text-sm">
                Vector mark, same object
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">{current.detail}</p>
    </DemoShell>
  );
}
