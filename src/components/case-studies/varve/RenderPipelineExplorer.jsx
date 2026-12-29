'use client';

import { useState } from 'react';
import { DemoShell, choiceClass, quietButtonClass } from '@/components/case-studies/DemoShell';

const STAGES = [
  { id: 'scene', title: 'Scene graph', detail: 'One document holds the scene the workspaces share.' },
  { id: 'engine', title: 'Rust engine', detail: 'The native engine computes the scene and emits a compact render IR.' },
  { id: 'ir', title: 'Render IR', detail: 'The draw list crosses the Tauri boundary between the engine and the editor.' },
  { id: 'canvas', title: 'Canvas2D', detail: 'The React editor replays the IR. Canvas2D is the default. WebGPU and WebGL2 are opt-in experiments.' },
];

export default function RenderPipelineExplorer() {
  const [step, setStep] = useState(0);
  const stage = STAGES[step];

  return (
    <DemoShell
      title="The IR-replay pipeline"
      intro="A native GPU surface cannot live in the webview. The engine emits a compact draw list, and the editor replays it."
    >
      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((item, index) => (
          <li key={item.id} className="relative">
            <button
              type="button"
              aria-current={index === step ? 'step' : undefined}
              onClick={() => setStep(index)}
              className={`${choiceClass(index <= step)} w-full`}
            >
              <span className="block text-xs">Step {index + 1}</span>
              {item.title}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-3 rounded-xl border border-border bg-background p-3">
        <p className="text-xs font-semibold text-foreground/70">Draw list</p>
        <div className="mt-2 flex items-center gap-2" aria-hidden="true">
          {STAGES.map((item, index) => (
            <span
              key={item.id}
              className={`h-3 flex-1 rounded-full ${index <= step ? 'bg-primary' : 'bg-secondary'}`}
            />
          ))}
        </div>
        <p className="mt-3 text-sm font-semibold text-foreground">{stage.title}</p>
        <p className="mt-1 text-sm text-foreground/80">{stage.detail}</p>
      </div>

      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">
        {stage.title}. {stage.detail}
      </p>
      <p className="mt-2 text-sm text-foreground/80">
        ADR-0001 measured IR-replay at 86.4 fps vs 8.5 fps pixel-push at 960×600 on CachyOS / WebKitGTK.
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className={choiceClass(true)}
          onClick={() => setStep((value) => Math.min(STAGES.length - 1, value + 1))}
        >
          Send the draw list on
        </button>
        <button type="button" className={quietButtonClass()} onClick={() => setStep(0)}>
          Reset
        </button>
      </div>
    </DemoShell>
  );
}
