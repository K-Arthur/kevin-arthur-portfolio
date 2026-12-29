'use client';

import { useState } from 'react';
import { DemoShell } from '@/components/case-studies/DemoShell';
import { HutchFrame, hutchChoice, hutchPrimary, hutchQuiet } from './HutchFrame';

const TASKS = [
  { id: 'week', label: 'Plan my week', detail: 'Reads the notes in your Hutch folder and drafts your week.' },
  { id: 'files', label: 'Tidy my files', detail: 'Hutch plans how to sort a messy folder and moves nothing until you agree.' },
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
      <HutchFrame title="Setup">
        <p className="text-lg font-semibold">Welcome to Hutch</p>
        <p className="mt-1 text-sm text-[#d4d4d8]">Pick one thing to try first. Hutch asks before it changes anything.</p>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {TASKS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === task}
              onClick={() => { setTask(item.id); setStep(-1); }}
              className={hutchChoice(item.id === task)}
            >
              <span className="block font-semibold">{item.label}</span>
              <span className="mt-1 block text-xs font-normal text-[#d4d4d8]">{item.detail}</span>
            </button>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          <label className="flex min-h-[44px] items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={ollama}
              onChange={(event) => { setOllama(event.target.checked); setStep(-1); }}
              className="h-5 w-5 accent-[#34d399]"
            />
            Ollama is installed
          </label>
          <label className="flex min-h-[44px] items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={enoughMemory}
              onChange={(event) => { setEnoughMemory(event.target.checked); setStep(-1); }}
              className="h-5 w-5 accent-[#34d399]"
            />
            The computer has enough memory for Qwen3 4B
          </label>
        </div>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <button type="button" className={`${hutchPrimary()} w-full sm:w-auto`} onClick={() => setStep(0)}>
            Start: {chosen.label}
          </button>
          <button type="button" className={hutchQuiet()} onClick={() => setStep(-1)}>
            Reset
          </button>
        </div>

        {started && ollama && (
          <ol className="mt-3 space-y-2">
            {localSteps.map((item, index) => (
              <li
                key={item}
                className={`rounded-lg border px-3 py-2 text-sm ${index === step ? 'border-[#34d399] bg-[#12352b]' : 'border-[#2a2a2e] text-[#d4d4d8]'}`}
              >
                {item}
              </li>
            ))}
          </ol>
        )}

        {started && ollama && !done && (
          <button type="button" className={`${hutchPrimary()} mt-3`} onClick={() => setStep((value) => value + 1)}>
            Next step
          </button>
        )}

        {started && !ollama && (
          <div className="mt-3 rounded-lg border border-[#2a2a2e] bg-[#161618] p-3 text-sm text-[#e4e4e7]">
            <p>If Ollama is not installed, Hutch offers three routes: install Ollama, use a free Groq key, or use an AI service the person already pays for.</p>
            <p className="mt-2 text-[#d4d4d8]">The Groq route needs a sign-in, but no card, and Hutch says that chats go to Groq while that account is in use.</p>
          </div>
        )}
      </HutchFrame>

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
