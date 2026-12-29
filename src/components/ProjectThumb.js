'use client';

import { useState } from 'react';
import { CloudinaryImage } from '@/components/OptimizedImage';
import { industryLabel } from '@/lib/industry-label';

const FALLBACK_TONES = {
  hutch: 'from-emerald-500/15 via-card to-emerald-900/10',
  varve: 'from-primary/15 via-card to-secondary/20',
  'scent-cousin': 'from-amber-500/15 via-card to-rose-500/10',
  'opencode-harness': 'from-sky-500/15 via-card to-primary/10',
  'moremi-ai-multimodal-medical-platform': 'from-teal-500/15 via-card to-primary/10',
  'moremi-collaborate': 'from-cyan-500/15 via-card to-primary/10',
  'minohealth-ai-blog': 'from-stone-500/15 via-card to-primary/10',
};

function shortTitle(title = '') {
  return title.split(':')[0].trim() || title;
}

export function ProjectFallback({ id, title, role, industry, className = '' }) {
  const tone = FALLBACK_TONES[id] || 'from-primary/10 via-muted/20 to-secondary/10';
  const label = industryLabel(industry);

  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br ${tone} px-6 text-center ${className}`}
      role="img"
      aria-label={title ? `${shortTitle(title)} project preview` : 'Project preview'}
    >
      {label ? (
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
          {label}
        </span>
      ) : null}
      <span className="text-2xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
        {shortTitle(title)}
      </span>
      {role ? (
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {role}
        </span>
      ) : null}
    </div>
  );
}

export default function ProjectThumb({
  src,
  alt,
  id,
  title,
  role,
  industry,
  fill = false,
  width,
  height,
  preset = 'featured',
  priority = false,
  fetchPriority,
  loading,
  className,
  sizes,
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  if (!showImage) {
    return <ProjectFallback id={id} title={title} role={role} industry={industry} />;
  }

  return (
    <CloudinaryImage
      src={src}
      alt={alt || title || ''}
      fill={fill}
      width={width}
      height={height}
      preset={preset}
      priority={priority}
      fetchPriority={fetchPriority}
      loading={loading}
      className={className}
      sizes={sizes}
      onError={() => setFailed(true)}
    />
  );
}
