'use client';

export function DemoShell({ title, intro, children }) {
  return (
    <section className="not-prose w-full max-w-3xl mx-auto my-8 rounded-2xl border border-border bg-card p-4 sm:p-5">
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      {intro ? <p className="mt-1 text-sm text-foreground/80 leading-relaxed">{intro}</p> : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function choiceClass(selected) {
  return `min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
    selected
      ? 'bg-primary text-primary-foreground border-primary'
      : 'bg-background text-foreground border-border hover:bg-secondary'
  }`;
}

export function quietButtonClass() {
  return 'min-h-[44px] px-3 py-2 rounded-lg text-sm font-medium border border-border bg-background text-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';
}
