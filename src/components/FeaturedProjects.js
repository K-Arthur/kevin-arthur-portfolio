import Link from 'next/link';
import { FaArrowRight, FaHammer, FaLock } from '@/lib/icons';
import { cn } from '@/lib/utils';
import ProjectThumb from '@/components/ProjectThumb';
import { industryLabel } from '@/lib/industry-label';
import { cardHighlight, cardMeta, cardSummary, cardTitle } from '@/lib/card-presentation';

export function FeaturedProjects({ posts = [], titleAs: TitleTag = 'h2', priorityFirst = false }) {
    if (!posts || posts.length === 0) return null;

    return (
        <div className="w-full space-y-24 md:space-y-32">
            {posts.map((post, index) => {
                const isEven = index % 2 === 0;
                const tileImage = post.cardImage || post.heroImage;
                const title = cardTitle(post);
                const summary = cardSummary(post);
                const highlight = cardHighlight(post);
                const meta = cardMeta(post);
                const tileImageAlt = post.cardImage
                    ? (post.cardImageAlt || title)
                    : (post.heroImageAlt || title);

                return (
                    <div
                        key={post.id}
                        className="group relative w-full transition-transform duration-300 hover:-translate-y-1"
                    >
                        <div className={cn(
                            "flex flex-col gap-8 md:gap-12 items-center",
                            isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                        )}>
                            <div className="w-full lg:w-3/5 relative">
                                <Link href={`/case-studies/${post.id}`} aria-label={`Read the ${title} case study`} className="block relative w-full overflow-hidden rounded-2xl md:rounded-[2rem] bg-card border border-white/5 transition-[border-color,box-shadow] duration-500 group-hover:border-primary/30 group-hover:shadow-2xl group-hover:shadow-primary/10 p-2 sm:p-3">

                                    {post.status === 'in-progress' && (
                                        <div className="absolute top-4 right-4 md:top-6 md:right-6 z-20">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold bg-sky-100 text-sky-950 dark:bg-sky-200 dark:text-sky-950 rounded-full shadow-sm">
                                                <FaHammer className="w-3.5 h-3.5" aria-hidden="true" />
                                                In development
                                            </span>
                                        </div>
                                    )}
                                    {post.status === 'live-buildout' && (
                                        <div className="absolute top-4 right-4 md:top-6 md:right-6 z-20">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold bg-emerald-100 text-emerald-950 dark:bg-emerald-200 dark:text-emerald-950 rounded-full shadow-sm">
                                                Live, in buildout
                                            </span>
                                        </div>
                                    )}

                                    <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl md:rounded-3xl bg-muted/30">
                                        <ProjectThumb
                                            src={tileImage}
                                            alt={tileImageAlt}
                                            id={post.id}
                                            title={post.title}
                                            role={post.role}
                                            industry={post.industry}
                                            fill
                                            preset="featured"
                                            priority={priorityFirst && index === 0}
                                            fetchPriority={priorityFirst && index === 0 ? 'high' : undefined}
                                            loading={priorityFirst && index === 0 ? 'eager' : undefined}
                                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 750px"
                                        />
                                    </div>

                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 bg-background/80 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 shadow-xl border border-primary/20">
                                        <FaArrowRight className="w-5 h-5 text-primary -rotate-45" aria-hidden="true" />
                                    </div>
                                </Link>
                            </div>

                            <div className="w-full lg:w-2/5 flex flex-col justify-center space-y-5 md:space-y-6 pl-4 lg:pl-0">

                                <div className="flex flex-wrap gap-2">
                                    <span className="px-3 py-1 text-xs font-medium bg-card text-muted-foreground border border-border/40 rounded-full">
                                        {industryLabel(post.industry)}
                                    </span>
                                    <span className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary border border-primary/20 rounded-full">
                                        {post.role}
                                    </span>
                                    {post.protected && (
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-[#1a1a1a] text-amber-500/90 border border-amber-500/20 rounded-full whitespace-nowrap">
                                            <FaLock className="w-3 h-3" aria-hidden="true" />
                                            Available on request
                                        </span>
                                    )}
                                </div>

                                <div className="space-y-3">
                                    <Link href={`/case-studies/${post.id}`} aria-label={`Read the ${title} case study`} className="group-hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md">
                                        <TitleTag className="text-2xl md:text-3xl font-bold leading-[1.15] text-balance text-foreground">
                                            {title}
                                        </TitleTag>
                                    </Link>
                                    <p className="text-base md:text-lg text-foreground/80 leading-relaxed text-pretty max-w-xl">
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
                                        <span className="font-medium text-foreground">{post.role}</span>
                                        {meta ? <span> · {meta}</span> : null}
                                    </p>
                                </div>

                                <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                                    <Link
                                        href={`/case-studies/${post.id}`}
                                        className="inline-flex items-center gap-2 text-primary font-semibold text-base hover:text-primary/80 transition-colors group/link"
                                    >
                                        Read the case study
                                        <FaArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                                    </Link>
                                    {post.extraLinks?.map((link) => (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center min-h-[44px] text-sm font-medium text-muted-foreground hover:text-primary underline-offset-4 hover:underline"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                </div>

                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
