import './globals.css';
import { Jost, Fira_Code } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';
import { CursorProvider } from '@/components/CursorProvider';
import WebVitalsWrapper from '@/components/WebVitalsWrapper';
import Script from 'next/script';
import { personSchema, websiteSchema } from '@/lib/structured-data';
import { getSiteUrl } from '@/lib/site-url';

// Load fonts
const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
  display: 'swap'
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira-code',
  display: 'swap'
});

const siteUrl = getSiteUrl();

export const metadata = {
  title: {
    default: 'Kevin Arthur | Software Developer & Product Engineer in Vancouver',
    template: '%s | Kevin Arthur Design'
  },
  description: 'Kevin Arthur is a software developer and product engineer in Vancouver, Canada. He designs product interfaces and ships them in React, TypeScript, and Rust, including Varve, Hutch, and Scent Cousin.',
  keywords: ['Software Developer', 'Product Engineer', 'React', 'TypeScript', 'Next.js', 'Vancouver', 'Canada', 'Varve', 'Hutch', 'Scent Cousin'],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'Kevin Arthur | Software Developer & Product Engineer in Vancouver',
    description: 'Kevin Arthur is a software developer and product engineer in Vancouver, Canada. He designs product interfaces and ships them in React, TypeScript, and Rust, including Varve, Hutch, and Scent Cousin.',
    url: '/',
    siteName: 'Kevin Arthur Design',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Kevin Arthur, software developer and product engineer in Vancouver, Canada. I design product interfaces and ship them in code.',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: 'Kevin Arthur | Software Developer & Product Engineer in Vancouver',
    card: 'summary_large_image',
    description: 'Software developer and product engineer in Vancouver, Canada. I design product interfaces and ship them in code.',
    images: ['/images/og-default.png'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Theme color for address bar - matches manifest */}
        <meta name="theme-color" content="#0f172a" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#f8fafc" media="(prefers-color-scheme: light)" />

        {/* Apple mobile web app config */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Kevin Arthur" />

        {/* Preconnect to external resources used above-the-fold */}
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />

        {/* Icons - loaded with standard priority */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.svg" />

        {/* Web Manifest - standard loading (doesn't block rendering) */}
        <link rel="manifest" href="/site.webmanifest" crossOrigin="use-credentials" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

      </head>
      <body suppressHydrationWarning className={`${jost.variable} ${firaCode.variable} font-sans antialiased min-h-screen flex flex-col bg-background text-foreground`}>
        {/* Analytics scripts - using Next.js Script with lazyOnload strategy
            This loads scripts after all other resources, improving page load performance */}
        {process.env.NODE_ENV === 'production' && (
          <Script
            src="https://plausible.io/js/script.js"
            data-domain="kevinarthur.design"
            data-api="https://plausible.io/api/event"
            strategy="lazyOnload"
          />
        )}

        {/* Unregister the old home-page cache SW so returning visitors drop it */}
        <Script
          id="service-worker-unregister"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistrations().then(function (registrations) {
                  registrations.forEach(function (registration) {
                    registration.unregister();
                  });
                });
              }
              if (window.caches) {
                caches.keys().then(function (keys) {
                  keys.forEach(function (key) {
                    caches.delete(key);
                  });
                });
              }
            `,
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <CursorProvider>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
                {children}
              </main>
              <Footer />
              <StickyCTA />
              {process.env.NODE_ENV === 'production' && <WebVitalsWrapper />}
            </div>
          </CursorProvider>
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
