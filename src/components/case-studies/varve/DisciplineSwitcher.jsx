"use client";

import { useState } from 'react';
import { DemoShell, choiceClass } from '@/components/case-studies/DemoShell';

const WORKSPACES = [
  { id: 'design', label: 'Design', tools: 'Logo tools stay in Design', note: 'Code export is available from every workspace.' },
  { id: 'print', label: 'Print', tools: 'Publishing pages and print controls', note: 'Print workspace over the same poster document.' },
  { id: 'draw', label: 'Draw', tools: 'Illustration on the shared scene', note: 'Draw workspace over the same document.' },
  { id: 'photo', label: 'Photo', tools: 'Photo work on the shared scene', note: 'Photo workspace over the same document. RAW development has documented limits.' },
  { id: 'motion', label: 'Motion', tools: 'Motion stays in public beta', note: 'Motion remains in public beta.' },
  { id: 'email', label: 'Email', tools: 'Template, preview, and HTML output', note: 'Email workspace over the same poster, with template settings, preview, and HTML output.' },
];

export default function DisciplineSwitcher() {
  const [active, setActive] = useState('design');
  const workspace = WORKSPACES.find((item) => item.id === active);

  return (
    <DemoShell
      title="Six workspaces, one document"
      intro="Design, Print, Draw, Photo, Motion, and Email share one scene. Switching workspace does not make a new file."
    >
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Task workspaces">
        {WORKSPACES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`workspace-tab-${item.id}`}
            aria-selected={item.id === active}
            aria-controls="workspace-panel"
            tabIndex={item.id === active ? 0 : -1}
            onClick={() => setActive(item.id)}
            onKeyDown={(event) => {
              const index = WORKSPACES.findIndex((entry) => entry.id === active);
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault();
                const next = WORKSPACES[(index + 1) % WORKSPACES.length];
                setActive(next.id);
                document.getElementById(`workspace-tab-${next.id}`)?.focus();
              }
              if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                event.preventDefault();
                const next = WORKSPACES[(index - 1 + WORKSPACES.length) % WORKSPACES.length];
                setActive(next.id);
                document.getElementById(`workspace-tab-${next.id}`)?.focus();
              }
            }}
            className={choiceClass(item.id === active)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        id="workspace-panel"
        role="tabpanel"
        aria-labelledby={`workspace-tab-${active}`}
        className="mt-4 grid gap-3 md:grid-cols-[1.2fr_0.8fr]"
      >
        <div className="rounded-xl border border-border bg-background p-3">
          <p className="text-xs font-semibold text-foreground/70">Same document</p>
          <div className="mt-2 rounded-lg border border-primary/30 bg-primary/5 p-3">
            <p className="text-sm font-semibold text-foreground">Poster frame</p>
            <div className="mt-2 rounded-md border border-border bg-card px-3 py-4 text-center text-sm text-foreground">
              Vector mark, same object
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-primary/40 bg-primary/10 p-3">
          <p className="text-xs font-semibold text-foreground/70">{workspace.label} workspace</p>
          <p className="mt-2 text-sm font-semibold text-foreground">{workspace.tools}</p>
          <p className="mt-2 text-sm text-foreground/80">{workspace.note}</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">
        {workspace.label}: {workspace.note}
      </p>
    </DemoShell>
  );
}
