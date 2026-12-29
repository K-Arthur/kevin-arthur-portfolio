import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-bold text-foreground mb-4">Page not found</h1>
      <p className="text-foreground/80 mb-8">
        That address is not a page on this site.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-primary text-primary-foreground font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        Back to the homepage
      </Link>
    </div>
  );
}
