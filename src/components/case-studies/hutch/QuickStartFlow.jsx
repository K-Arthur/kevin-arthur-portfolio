'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const TASKS = [
  { id: 'week', label: 'Plan my week' },
  { id: 'files', label: 'Tidy my files' },
];

const LOCAL_STEPS = [
  'Hutch makes its own folder.',
  'It looks for Ollama.',
  'It downloads a small starter model that suits the computer\'s memory: Qwen3 4B when there is enough, otherwise Qwen3 1.7B.',
  'It connects the model with the same tested call as the full setup, then sends the chosen task.',
  'While the model runs locally, nothing typed leaves the computer.',
];

const FALLBACKS = [
  'Install Ollama',
  'Use a free Groq key',
  'Use an AI service the person already pays for',
];

export default function QuickStartFlow() {
  const [task, setTask] = useState('week');
  const [started, setStarted] = useState(false);
  const [ollama, setOllama] = useState(true);
  const reduce = useReducedMotion();
  const chosen = TASKS.find((item) => item.id === task);

  return (
    <div className="w-full max-w-3xl mx-auto my-12 p-6 md:p-8 rounded-2xl border border-border bg-card shadow-xl">
      <div className="mb-6">
        <h3 className="font-bold text-lg">Pick one thing to try first</h3>
        <p className="text-sm text-muted-foreground">
          Someone who has not connected an AI yet opens on a quick start. Choose a starting point, then press Start.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {TASKS.map((item) => {
          const selected = item.id === task;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setTask(item.id);
                setStarted(false);
              }}
              className={`rounded-xl border p-4 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-ring ${
                selected
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-background hover:bg-secondary/40'
              }`}
            >
              <span className="font-semibold text-sm">{item.label}</span>
            </button>
          );
        })}
      </div>

      <label className="flex items-center gap-2 mb-4 text-sm text-foreground/85">
        <input
          type="checkbox"
          checked={ollama}
          onChange={(event) => {
            setOllama(event.target.checked);
            setStarted(false);
          }}
          className="h-4 w-4 rounded border-border text-primary focus:ring-ring"
        />
        Ollama is installed
      </label>

      <div className="flex flex-wrap gap-3 mb-5">
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold shadow hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          Start
        </button>
        <button
          type="button"
          onClick={() => setStarted(false)}
          className="px-4 py-2 rounded-lg border border-border text-sm font-medium hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          Reset
        </button>
      </div>

      <AnimatePresence mode="wait">
        {started && (
          <motion.div
            key={`${task}-${ollama}`}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0 }}
            className="rounded-xl border border-border bg-background p-4"
            role="status"
            aria-live="polite"
          >
            <p className="text-sm font-semibold mb-3">Starting: {chosen.label}</p>
            {ollama ? (
              <ol className="space-y-2">
                {LOCAL_STEPS.map((step) => (
                  <li key={step} className="text-sm text-foreground/85 leading-relaxed pl-4 relative">
                    <span className="absolute left-0 text-primary" aria-hidden="true">
                      ▸
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-foreground/85 leading-relaxed">
                  If Ollama is not installed, Hutch offers to install it, to use a free Groq key, or to use an AI service the person already pays for.
                </p>
                <ul className="space-y-1.5">
                  {FALLBACKS.map((item) => (
                    <li key={item} className="text-sm text-foreground/85">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  The Groq route needs a sign-in with Google or an email address, but no card, and Hutch says plainly that chats go to Groq while that account is in use.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
