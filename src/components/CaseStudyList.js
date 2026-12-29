'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { CursorTrigger } from '@/components/CursorProvider';
import { FaArrowRight, FaRocket, FaFlask, FaHammer } from '@/lib/icons';
import ProjectThumb from '@/components/ProjectThumb';
import { industryLabel } from '@/lib/industry-label';
import { cardHighlight, cardMeta, cardSummary, cardTitle } from '@/lib/card-presentation';

const CometCard = dynamic(
  () => import('@/components/ui/comet-card').then(mod => mod.CometCard),
  { ssr: false }
);

function StatusBadge({ status }) {
  if (status === 'concept') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-amber-100 text-amber-950 dark:bg-amber-200 dark:text-amber-950 rounded-full shadow-sm">
        <FaFlask className="w-3 h-3" aria-hidden="true" />
        Concept
      </span>
    );
  }
  if (status === 'in-progress') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-sky-100 text-sky-950 dark:bg-sky-200 dark:text-sky-950 rounded-full shadow-sm">
        <FaHammer className="w-3 h-3" aria-hidden="true" />
        In development
      </span>
    );
  }
  if (status === 'live-buildout') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-emerald-100 text-emerald-950 dark:bg-emerald-200 dark:text-emerald-950 rounded-full shadow-sm">
        <FaRocket className="w-3 h-3" aria-hidden="true" />
        Live, in buildout
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-emerald-100 text-emerald-950 dark:bg-emerald-200 dark:text-emerald-950 rounded-full shadow-sm">
      <FaRocket className="w-3 h-3" aria-hidden="true" />
      Shipped
    </span>
  );
}

const CaseStudyList = ({ posts }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
      {posts.map((post, index) => {
        const { id, role, industry, status, heroImage, heroImageAlt, cardImage, cardImageAlt } = post;
        const title = cardTitle(post);
        const summary = cardSummary(post);
        const meta = cardMeta(post);
        const highlight = cardHighlight(post);
        const cardSrc = cardImage || heroImage;
        const cardAlt = cardImage ? (cardImageAlt || title) : (heroImageAlt || title);
        const isConcept = status === 'concept';

        return (
          <div key={id} className="h-full">
            <CometCard rotateDepth={8} translateDepth={10} className="h-full">
              <article className={`h-full bg-card border border-border rounded-2xl overflow-hidden shadow-lg flex flex-col ${isConcept ? 'opacity-90' : ''}`}>
                <CursorTrigger type="view" text="View">
                  <Link
                    href={`/case-studies/${id}`}
                    className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-muted/30">
                      <ProjectThumb
                        src={cardSrc}
                        alt={cardAlt}
                        id={id}
                        title={title}
                        role={role}
                        industry={industry}
                        fill
                        preset="caseStudy"
                        priority={index === 0}
                        fetchPriority={index === 0 ? 'high' : undefined}
                        loading={index === 0 ? 'eager' : undefined}
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 560px"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-2 max-w-[calc(100%-1.5rem)]">
                        <StatusBadge status={status} />
                        {industry && (
                          <span className="px-2.5 py-1 text-xs font-medium bg-background text-foreground border border-border rounded-full shadow-sm">
                            {industryLabel(industry)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-5 flex flex-col flex-1 gap-3">
                      <h3 className="text-xl font-bold text-foreground leading-snug">
                        {title}
                      </h3>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {summary}
                      </p>
                      {highlight && (
                        <p className="text-sm text-foreground">
                          <span className={highlight.kind === 'metric' ? 'font-semibold text-primary' : 'font-semibold'}>
                            {highlight.value}
                          </span>
                          <span className="text-foreground/75"> · {highlight.label}</span>
                        </p>
                      )}
                      <p className="text-sm text-foreground/75">
                        <span className="font-medium text-foreground">{role}</span>
                        {meta ? <span> · {meta}</span> : null}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-2 text-primary font-semibold text-sm pt-1">
                        Read the case study
                        <span className="sr-only"> for {title}</span>
                        <FaArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </CursorTrigger>
              </article>
            </CometCard>
          </div>
        );
      })}
    </div>
  );
};

export default CaseStudyList;
