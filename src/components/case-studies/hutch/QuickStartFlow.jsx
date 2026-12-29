'use client';

import { useState } from 'react';
import { DemoShell, choiceClass, quietButtonClass } from '@/components/case-studies/DemoShell';

const TASKS = [
  { id: 'week', label: 'Plan my week' },
  { id: 'files', label: 'Tidy my files' },
];

export default function QuickStartFlow() {
  const [task, setTask] = useState('week');
  const [ollama, setOllama] = useState(true);
  const [enoughMemory, setEnoughMemory] = useState(true);
  const [step, setStep] = useState(-1);
  const chosen = TASKS.find((item) => item.id === task);

  const localSteps = [
    'Hutch makes its own folder.',
    'It looks for Ollama.',
    enoughMemory
      ? 'It downloads Qwen3 4B, the starter model for a computer with enough memory.'
      : 'It downloads Qwen3 1.7B, the starter model when memory is tighter.',
    `It connects the model with the same tested call as the full setup, then sends the chosen task: ${chosen.label}.`,
    'While the model runs locally, nothing typed leaves the computer.',
  ];

  const started = step >= 0;
  const done = ollama && step >= localSteps.length - 1;

  return (
    <DemoShell
      title="Pick one thing to try first"
      intro="Someone who has not connected an AI yet opens on a quick start. Choose a starting point, then press Start."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {TASKS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === task}
            onClick={() => { setTask(item.id); setStep(-1); }}
            className={choiceClass(item.id === task)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-col gap-2">
        <label className="flex items-center gap-2 text-sm text-foreground min-h-[44px]">
          <input
            type="checkbox"
            checked={ollama}
            onChange={(event) => { setOllama(event.target.checked); setStep(-1); }}
            className="h-5 w-5"
          />
          Ollama is installed
        </label>
        <label className="flex items-center gap-2 text-sm text-foreground min-h-[44px]">
          <input
            type="checkbox"
            checked={enoughMemory}
            onChange={(event) => { setEnoughMemory(event.target.checked); setStep(-1); }}
            className="h-5 w-5"
          />
          The computer has enough memory for Qwen3 4B
        </label>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={choiceClass(true)} onClick={() => setStep(0)}>
          Start
        </button>
        <button type="button" className={quietButtonClass()} onClick={() => setStep(-1)}>
          Reset
        </button>
      </div>

      {started && ollama && (
        <ol className="mt-4 space-y-2">
          {localSteps.map((item, index) => (
            <li
              key={item}
              className={`rounded-lg border px-3 py-2 text-sm ${index === step ? 'border-primary bg-primary/10 text-foreground' : 'border-border text-foreground/75'}`}
            >
              {item}
            </li>
          ))}
        </ol>
      )}

      {started && ollama && !done && (
        <button type="button" className={`${choiceClass(true)} mt-3`} onClick={() => setStep((value) => value + 1)}>
          Next step
        </button>
      )}

      {started && !ollama && (
        <div className="mt-4 rounded-xl border border-border bg-background p-3 space-y-2">
          <p className="text-sm text-foreground">If Ollama is not installed, Hutch offers three routes.</p>
          <ul className="text-sm text-foreground/80 list-disc pl-5">
            <li>Install Ollama</li>
            <li>Use a free Groq key</li>
            <li>Use an AI service the person already pays for</li>
          </ul>
          <p className="text-sm text-foreground/80">
            The Groq route needs a sign-in with Google or an email address, but no card, and Hutch says plainly that chats go to Groq while that account is in use.
          </p>
        </div>
      )}

      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">
        {!started
          ? 'Choose a task, then press Start.'
          : !ollama
            ? 'Ollama is not installed, so Hutch offers another way to connect a model.'
            : done
              ? `Quick start finished for ${chosen.label}.`
              : localSteps[step]}
      </p>
    </DemoShell>
  );
}
