"use client";

import { useState } from 'react';
import { choiceClass } from '@/components/case-studies/DemoShell';

export default function PaperToggle() {
  const [paper, setPaper] = useState(false);

  return (
    <section className="not-prose my-8 w-full max-w-3xl mx-auto rounded-2xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Reading preview</h3>
          <p className="mt-1 text-sm leading-relaxed text-foreground/80">
            A sample column. This is not a published minoHealth article.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Reading layout">
          <button type="button" className={choiceClass(!paper)} aria-pressed={!paper} onClick={() => setPaper(false)}>
            Digital
          </button>
          <button type="button" className={choiceClass(paper)} aria-pressed={paper} onClick={() => setPaper(true)}>
            Paper
          </button>
        </div>
      </div>

      <article
        data-paper-preview={paper ? 'true' : 'false'}
        className={`mt-4 rounded-xl border px-5 py-6 sm:px-8 ${
          paper
            ? 'border-[#e4d7c3] bg-[#FAF5EA]'
            : 'border-border bg-background'
        }`}
      >
        <p className={`paper-kicker text-xs font-semibold uppercase tracking-wider ${paper ? '' : 'text-primary'}`}>
          Research
        </p>
        <h4 className={`mt-3 text-2xl font-semibold leading-tight ${paper ? 'font-serif text-[#1c1917]' : 'font-sans text-foreground'}`}>
          How a long post stays readable
        </h4>
        <p className={`mt-4 text-base leading-relaxed ${paper ? 'font-serif' : 'font-sans text-foreground'}`}>
          One column, a short category label, and room around a figure. The sample uses the same spacing as the blog, without a sidebar.
        </p>
      </article>

      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">
        {paper ? 'Paper layout: warm background and serif type.' : 'Digital layout: the site surface and sans type.'}
      </p>
    </section>
  );
}
