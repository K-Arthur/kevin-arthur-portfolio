'use client';

export function HutchFrame({ title, children }) {
  return (
    <div className="hutch-chrome overflow-hidden rounded-2xl border border-[#2a2a2e] bg-[#0c0c0e] text-[#f4f4f5] shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-[#2a2a2e] px-3 py-2">
        <p className="text-sm font-semibold tracking-tight">
          <span className="text-[#34d399]" aria-hidden="true">● </span>
          hutch.
        </p>
        <p className="truncate text-xs text-[#c8c8d0]">{title}</p>
      </div>
      <div className="p-3 sm:p-4">{children}</div>
    </div>
  );
}

export function hutchChoice(selected) {
  return `min-h-[44px] rounded-lg border px-3 py-2 text-left text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34d399] ${
    selected
      ? 'border-[#34d399] bg-[#12352b] text-[#f4f4f5]'
      : 'border-[#2a2a2e] bg-[#161618] text-[#f4f4f5] hover:bg-[#1e1e22]'
  }`;
}

export function hutchPrimary() {
  return 'inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#34d399] px-3 py-2 text-sm font-semibold text-[#052e22] hover:bg-[#6ee7b7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34d399] disabled:opacity-60';
}

export function hutchQuiet() {
  return 'inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#3f3f46] bg-[#161618] px-3 py-2 text-sm font-medium text-[#f4f4f5] hover:bg-[#1e1e22] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34d399]';
}
