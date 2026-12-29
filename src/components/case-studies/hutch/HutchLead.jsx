'use client';

import ResultsHighlight from '@/components/ResultsHighlight';
import CaseStudySummary from '@/components/case-studies/CaseStudySummary';

const RESULTS = [
  {
    value: 'Policy',
    label: 'Allow, deny, or park',
    context: 'Every action goes through a check before files change or anything is sent.',
  },
  {
    value: 'Local',
    label: 'Windows and Linux',
    context: 'Optional small model on the computer via Ollama.',
  },
  {
    value: 'Never',
    label: 'Telegram approvals',
    context: 'A channel can ask for things. It can never approve one.',
  },
  {
    value: 'In progress',
    label: 'Nothing published yet',
    context: 'Installers exist. No public release yet.',
  },
];

export default function HutchLead() {
  return (
    <>
      <ResultsHighlight results={RESULTS} />
      <CaseStudySummary
        problem='Many assistants ask for an account, sometimes a card, and setup screens full of words like "provider" and "API key" before they help. For someone who just wants to plan a week or tidy a folder, that is a wall.'
        solution="Hutch is a desktop assistant that runs on Windows and Linux on your own computer, can use a small AI model that runs locally, and stops to ask before it changes your files or sends anything. The first minute is about a task, not about setup."
        role="Creator & Software Developer. I designed the screens in Figma, including the quick start. I wrote the Rust code: a local background service, a desktop app built with Tauri, and a terminal app. I tested the Windows installers on a cloud Windows machine and the Linux installers on a fresh home folder."
        impact="Still in development, and nothing is published yet. The local service, desktop and terminal apps, the approval flow, Telegram as a request channel, and Linux and Windows installers that carry everything needed to start are in place."
      />
    </>
  );
}
