'use client';

import { useState } from 'react';
import { DemoShell, choiceClass, quietButtonClass } from '@/components/case-studies/DemoShell';

const BOTTLES = ['Bitter orange cologne', 'Cedar and vetiver', 'Jasmine tea'];

export default function WardrobeBoundary() {
  const [place, setPlace] = useState('wardrobe');
  const [wardrobe, setWardrobe] = useState(['Cedar and vetiver']);
  const [exported, setExported] = useState(false);
  const [cleared, setCleared] = useState(false);

  const addBottle = (name) => {
    setCleared(false);
    setWardrobe((current) => (current.includes(name) ? current : [...current, name]));
  };

  const clearDevice = () => {
    setWardrobe([]);
    setCleared(true);
    setPlace('wardrobe');
  };

  const status = cleared
    ? exported
      ? 'Browser data was cleared. The wardrobe on this device is gone. The export is the only copy left.'
      : 'Browser data was cleared without an export. The wardrobe is gone.'
    : place === 'catalogue'
      ? 'The catalogue page is public. The wardrobe is not on this page, and no account was needed to open it.'
      : wardrobe.length
        ? `This device holds ${wardrobe.length} bottle${wardrobe.length === 1 ? '' : 's'}. Nothing here is sent to the catalogue.`
        : 'The wardrobe on this device is empty. Add a bottle to see where it stays.';

  return (
    <DemoShell
      title="See what stays on the device"
      intro="Catalogue pages are public web pages. The wardrobe, wear log, and plans stay on the device. This walkthrough keeps the wardrobe in the page, the same way the product keeps it in the browser."
    >
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Where you are looking">
        {[
          ['catalogue', 'Public catalogue'],
          ['wardrobe', 'Wardrobe on this device'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`place-tab-${id}`}
            aria-selected={place === id}
            aria-controls="place-panel"
            tabIndex={place === id ? 0 : -1}
            className={choiceClass(place === id)}
            onClick={() => setPlace(id)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                const next = place === 'catalogue' ? 'wardrobe' : 'catalogue';
                setPlace(next);
                document.getElementById(`place-tab-${next}`)?.focus();
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div id="place-panel" role="tabpanel" aria-labelledby={`place-tab-${place}`} className="mt-4 rounded-xl border border-border bg-background p-3">
        {place === 'catalogue' ? (
          <div>
            <p className="text-sm font-semibold text-foreground">Public catalogue page</p>
            <p className="mt-1 text-sm text-foreground/80">Anyone can read and share this page. No account. The wardrobe is not listed here.</p>
            <ul className="mt-3 space-y-2">
              {BOTTLES.map((name) => (
                <li key={name} className="rounded-lg border border-border px-3 py-2 text-sm text-foreground">{name}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div>
            <p className="text-sm font-semibold text-foreground">Wardrobe on this device</p>
            <p className="mt-1 text-sm text-foreground/80">Add a bottle. It stays in this wardrobe view. It does not appear on the public catalogue.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {BOTTLES.map((name) => (
                <button
                  key={name}
                  type="button"
                  className={choiceClass(wardrobe.includes(name))}
                  aria-pressed={wardrobe.includes(name)}
                  onClick={() => addBottle(name)}
                >
                  {wardrobe.includes(name) ? `${name}, in the wardrobe` : `Add ${name}`}
                </button>
              ))}
            </div>
            <ul className="mt-3 space-y-2">
              {wardrobe.length === 0 ? (
                <li className="text-sm text-foreground/80">Nothing saved on this device.</li>
              ) : (
                wardrobe.map((name) => (
                  <li key={name} className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-sm text-foreground">{name}</li>
                ))
              )}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className={quietButtonClass()}
          onClick={() => setExported(true)}
        >
          Export the wardrobe
        </button>
        <button type="button" className={quietButtonClass()} onClick={clearDevice}>
          Clear browser data
        </button>
        <button
          type="button"
          className={quietButtonClass()}
          onClick={() => {
            setWardrobe(['Cedar and vetiver']);
            setExported(false);
            setCleared(false);
            setPlace('wardrobe');
          }}
        >
          Reset
        </button>
      </div>
      {exported && !cleared ? (
        <p className="mt-2 text-sm text-foreground/80">Export saved. You can clear the browser and still have a copy.</p>
      ) : null}

      <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">{status}</p>
    </DemoShell>
  );
}
