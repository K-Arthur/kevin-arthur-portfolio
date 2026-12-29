import { recognition } from '@/data/portfolio-data';
import { cn } from '@/lib/utils';

export default function RecognitionSection({ className = '' }) {
  const confirmed = recognition.filter((r) => r.confirmed !== false);
  const impactItems = confirmed.filter((r) => r.type === 'impact');

  if (impactItems.length === 0) {
    return null;
  }

  return (
    <section className={cn('py-2', className)} aria-labelledby="experience-glance">
      <h2 id="experience-glance" className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
        Experience at a glance
      </h2>
      <p className="text-foreground/75 mb-6 max-w-2xl text-sm sm:text-base">
        Figures taken from the resume and the case studies.
      </p>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {impactItems.map((item) => (
          <li
            key={item.label}
            className="p-4 sm:p-5 bg-card rounded-2xl border border-border"
          >
            <p className="text-2xl sm:text-3xl font-bold text-primary mb-1">{item.value}</p>
            <p className="text-sm font-semibold text-foreground">{item.label}</p>
            <p className="text-sm text-foreground/75 mt-1">{item.context}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
