'use client';

import { ClickableImage } from '@/components/ui/ImageLightbox';
import { HUTCH_FIGURES } from '@/data/hutch-figures';

/**
 * Captioned figure for case studies. Pass `id` to look up a row in
 * `src/data/hutch-figures.js`, or pass `src` / `caption` / `alt` directly.
 * An empty or missing `src` renders a tasteful placeholder that shows the
 * caption, so a real file path can be dropped in later without layout work.
 */
export default function CaseStudyFigure({
  id,
  src,
  caption,
  alt,
  width = 850,
  height = 550,
}) {
  const fromMap = id ? HUTCH_FIGURES[id] : null;
  const imageSrc = (src ?? fromMap?.src ?? '').trim();
  const imageCaption = caption || fromMap?.caption || '';
  const imageAlt = alt || fromMap?.alt || imageCaption;
  const hasImage = Boolean(imageSrc);

  return (
    <figure className="my-8">
      {hasImage ? (
        <ClickableImage
          src={imageSrc}
          alt={imageAlt}
          width={width}
          height={height}
        />
      ) : (
        <div
          className="relative w-full aspect-[16/10] overflow-hidden rounded-xl border border-border/50 bg-gradient-to-br from-primary/10 via-muted/30 to-secondary/10 shadow-sm"
          role="img"
          aria-label={imageAlt || imageCaption}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Hutch
            </span>
            <span className="max-w-md text-base md:text-lg font-medium leading-snug text-foreground/80 text-balance">
              {imageCaption || imageAlt}
            </span>
            <span className="text-xs text-muted-foreground">
              Screenshot not published yet
            </span>
          </div>
        </div>
      )}
      {imageCaption ? (
        <figcaption className="mt-3 text-center text-sm italic text-muted-foreground leading-relaxed">
          {imageCaption}
        </figcaption>
      ) : null}
    </figure>
  );
}
