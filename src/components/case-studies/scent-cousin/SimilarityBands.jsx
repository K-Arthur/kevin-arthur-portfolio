'use client';

import { useMemo, useState } from 'react';
import { DemoShell, choiceClass } from '@/components/case-studies/DemoShell';

const REFERENCES = [
  {
    id: 'citrus',
    name: 'Bitter orange cologne',
    notes: ['bitter orange', 'neroli', 'petitgrain'],
  },
  {
    id: 'woods',
    name: 'Cedar and vetiver',
    notes: ['cedar', 'vetiver', 'dry woods'],
  },
  {
    id: 'floral',
    name: 'White floral',
    notes: ['jasmine', 'tuberose', 'orange blossom'],
  },
];

const CANDIDATES = [
  {
    id: 'neroli-soap',
    name: 'Neroli soap',
    notes: ['neroli', 'petitgrain', 'clean musk'],
    against: {
      citrus: { band: 'close', shared: 'Neroli and petitgrain stay through the drydown.', parted: 'The soap accord is cleaner, and the bitter orange is gone.' },
      woods: { band: 'distant', shared: 'Both dry down quietly.', parted: 'One is citrus blossom. The other is wood.' },
      floral: { band: 'near', shared: 'Both open on a white flower.', parted: 'Neroli is greener. The floral is heavier and sweeter.' },
    },
  },
  {
    id: 'vetiver-tonic',
    name: 'Vetiver tonic',
    notes: ['vetiver', 'grapefruit', 'cedar'],
    against: {
      citrus: { band: 'near', shared: 'Both have a bitter citrus edge.', parted: 'The tonic finishes on vetiver, not orange blossom.' },
      woods: { band: 'close', shared: 'Cedar and vetiver carry both scents.', parted: 'The tonic adds grapefruit at the start.' },
      floral: { band: 'distant', shared: 'Both can feel dressed up.', parted: 'One is floral. The other is dry wood.' },
    },
  },
  {
    id: 'jasmine-tea',
    name: 'Jasmine tea',
    notes: ['jasmine', 'green tea', 'orange blossom'],
    against: {
      citrus: { band: 'near', shared: 'Orange blossom sits in both.', parted: 'Jasmine tea is floral. The cologne is bitter citrus.' },
      woods: { band: 'distant', shared: 'Both are easy to wear in the day.', parted: 'Tea and jasmine do not share the wood notes.' },
      floral: { band: 'close', shared: 'Jasmine and orange blossom run through both.', parted: 'The tea is lighter, with less tuberose.' },
    },
  },
  {
    id: 'amber-resin',
    name: 'Amber resin',
    notes: ['labdanum', 'vanilla', 'benzoin'],
    against: {
      citrus: { band: 'distant', shared: 'Both can be worn in the evening.', parted: 'Resin and vanilla do not share the citrus notes.' },
      woods: { band: 'near', shared: 'Both dry down warm and dark.', parted: 'Amber is sweet resin. The wood scent stays dry.' },
      floral: { band: 'near', shared: 'Both feel rich rather than sharp.', parted: 'Amber has no jasmine. The floral has no resin.' },
    },
  },
];

const BANDS = [
  { id: 'close', label: 'Close cousin' },
  { id: 'near', label: 'Near cousin' },
  { id: 'distant', label: 'Distant cousin' },
];

export default function SimilarityBands() {
  const [referenceId, setReferenceId] = useState('citrus');
  const [bandId, setBandId] = useState('close');
  const reference = REFERENCES.find((item) => item.id === referenceId);

  const matches = useMemo(
    () => CANDIDATES.filter((item) => item.against[referenceId].band === bandId),
    [referenceId, bandId]
  );
  const [pickedId, setPickedId] = useState(null);
  const picked = matches.find((item) => item.id === pickedId) || matches[0];
  const relation = picked?.against[referenceId];

  const chooseReference = (id) => {
    setReferenceId(id);
    setBandId('close');
    setPickedId(null);
  };

  const chooseBand = (id) => {
    setBandId(id);
    setPickedId(null);
  };

  return (
    <DemoShell
      title="Try the three similarity bands"
      intro="Pick a scent you like. The Finder groups relatives into bands and names the shared notes and the differences. It does not show a match percentage. These bottles are examples for the walkthrough, not a live catalogue lookup."
    >
      <p className="text-sm font-semibold text-foreground">A scent you already like</p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Reference scent">
        {REFERENCES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === referenceId}
            className={choiceClass(item.id === referenceId)}
            onClick={() => chooseReference(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm text-foreground/80">Notes: {reference.notes.join(', ')}.</p>

      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Similarity bands">
        {BANDS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`band-tab-${item.id}`}
            aria-selected={item.id === bandId}
            aria-controls="band-panel"
            tabIndex={item.id === bandId ? 0 : -1}
            className={choiceClass(item.id === bandId)}
            onClick={() => chooseBand(item.id)}
            onKeyDown={(event) => {
              const index = BANDS.findIndex((entry) => entry.id === bandId);
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault();
                const next = BANDS[(index + 1) % BANDS.length];
                chooseBand(next.id);
                document.getElementById(`band-tab-${next.id}`)?.focus();
              }
              if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                event.preventDefault();
                const next = BANDS[(index - 1 + BANDS.length) % BANDS.length];
                chooseBand(next.id);
                document.getElementById(`band-tab-${next.id}`)?.focus();
              }
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div id="band-panel" role="tabpanel" aria-labelledby={`band-tab-${bandId}`} className="mt-4 rounded-xl border border-border bg-background p-3">
        {matches.length === 0 ? (
          <p className="text-sm text-foreground">No example in this band for that scent.</p>
        ) : (
          <>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Cousins in this band">
              {matches.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === picked.id}
                  className={choiceClass(item.id === picked.id)}
                  onClick={() => setPickedId(item.id)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs font-semibold text-foreground/70">Shared</p>
                <p className="mt-1 text-sm text-foreground">{relation.shared}</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs font-semibold text-foreground/70">Different</p>
                <p className="mt-1 text-sm text-foreground">{relation.parted}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-foreground/80">Notes on {picked.name}: {picked.notes.join(', ')}.</p>
          </>
        )}
        <p className="mt-3 text-sm text-foreground" role="status" aria-live="polite">
          {picked
            ? `${picked.name} is a ${BANDS.find((item) => item.id === bandId).label.toLowerCase()} of ${reference.name}. ${relation.shared} ${relation.parted}`
            : `No example sits in this band for ${reference.name}.`}
        </p>
      </div>
    </DemoShell>
  );
}
