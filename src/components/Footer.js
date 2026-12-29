'use client';

import { FaLinkedin, FaGithub, FaBehanceSquare, FaEnvelope } from '@/lib/icons';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import FooterLeadMagnet from './FooterLeadMagnet';

const socialLinks = [
  {
    href: 'mailto:hello@kevinarthur.design',
    label: 'Email',
    icon: FaEnvelope,
  },
  {
    href: 'https://github.com/K-Arthur',
    label: 'GitHub',
    icon: FaGithub,
  },
  {
    href: 'https://www.linkedin.com/in/kevinoarthur/',
    label: 'LinkedIn',
    icon: FaLinkedin,
  },
  {
    href: 'https://www.behance.net/arthurkevin',
    label: 'Behance',
    icon: FaBehanceSquare,
  },
];

const Footer = ({ transparent = false, showLeadMagnet = false }) => {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  // Hide the global footer on homepage since it has its own inline footer with shader
  if (!transparent && pathname === '/') {
    return null;
  }

  // Lead magnets stay on /lab only — not on every page
  const hideLeadMagnet = pathname !== '/lab';

  // Calculate exact height based on what's shown to prevent layout shift
  // Without lead magnet: ~120px, with lead magnet: ~280px
  const footerHeight = (showLeadMagnet && !hideLeadMagnet && !transparent) ? 'min-h-[280px]' : 'min-h-[160px]';

  return (
    <footer
      className={`${transparent ? 'bg-transparent border-t-0 mt-0 relative z-10' : 'glass-premium border-t border-border/50 mt-24'} ${footerHeight} prevent-sticky-cta`}
      aria-label="Footer"
      style={{ 
        contain: 'layout style',
        willChange: 'auto'
      }}
    >
      {/* Lead Magnet Section */}
      {showLeadMagnet && !hideLeadMagnet && !transparent && (
        <FooterLeadMagnet />
      )}

      <div className="container-responsive py-12 pb-36 md:pb-12">
        <div className="flex flex-col items-center gap-6">
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
            <Link href="/about" className="min-h-[44px] inline-flex items-center text-muted-foreground hover:text-primary transition-colors">About</Link>
            <Link href="/case-studies" className="min-h-[44px] inline-flex items-center text-muted-foreground hover:text-primary transition-colors">Case studies</Link>
            <Link href="/contact" className="min-h-[44px] inline-flex items-center text-muted-foreground hover:text-primary transition-colors">Contact</Link>
            <Link href="/lab" className="min-h-[44px] inline-flex items-center text-muted-foreground hover:text-primary transition-colors">Lab</Link>
          </nav>

          {/* Social Links */}
          <nav aria-label="Social media links" className="flex gap-6">
            {socialLinks.map((link) => {
              const isExternal = !link.href.startsWith('mailto:');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-muted-foreground hover:text-primary transition-colors duration-300"
                  aria-label={link.label}
                >
                  <span className="sr-only">{link.label}</span>
                  <link.icon className="h-6 w-6" aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          {/* Copyright & Credits */}
          <p className="text-sm text-muted-foreground text-center">
            &copy; {currentYear} Kevin Arthur. Designed & Built by Kevin Arthur.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;