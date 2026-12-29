import { Suspense } from 'react';
import { FaLinkedin, FaEnvelope, FaPhone, FaGithub, FaArrowRight, FaCalendarAlt } from 'react-icons/fa';
import { personalInfo, socialProfiles } from '@/data/portfolio-data';
import { workingWithMeFaq, workingWithMeFaqSchema } from '@/lib/structured-data';
import PageBackdrop from '@/components/PageBackdrop';
import ContactForm from './ContactForm';

export const dynamic = 'force-static';

export const metadata = {
  title: { absolute: 'Contact Kevin Arthur | Software Developer & Product Engineer' },
  description: 'Contact Kevin Arthur in Vancouver about software developer, full-stack, frontend and product engineering roles or project work.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Kevin Arthur | Software Developer & Product Engineer',
    description: 'Software developer, full-stack, frontend and product engineering roles, or project work. Based in Vancouver, Canada.',
  },
};

const methods = [
  {
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: FaEnvelope,
  },
  {
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.tel}`,
    icon: FaPhone,
  },
  {
    label: 'Book a call',
    value: 'A 15 minute intro call',
    href: 'https://calendly.com/arthurkevin27/15min',
    external: true,
    icon: FaCalendarAlt,
  },
  {
    label: 'GitHub',
    value: 'github.com/K-Arthur',
    href: socialProfiles.github,
    external: true,
    icon: FaGithub,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/kevinoarthur',
    href: socialProfiles.linkedin,
    external: true,
    icon: FaLinkedin,
  },
];

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <PageBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto space-y-10 px-6 sm:px-8 lg:px-10 py-12 md:py-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-4">
            Get in touch
          </h1>
          <p className="text-lg text-foreground/80 leading-relaxed">
            Roles and project work. Based in Vancouver, Canada.
          </p>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-8 lg:gap-12 items-start">
          <section aria-labelledby="contact-methods">
            <h2 id="contact-methods" className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Ways to reach me
            </h2>
            <ul className="space-y-3">
              {methods.map((method) => {
                const Icon = method.icon;
                return (
                  <li key={method.label}>
                    <a
                      href={method.href}
                      target={method.external ? '_blank' : undefined}
                      rel={method.external ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 min-h-[44px] p-4 rounded-2xl border border-border bg-card text-foreground no-underline hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <Icon className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="block text-sm text-foreground/70">{method.label}</span>
                        <span className="block font-medium break-words">{method.value}</span>
                      </span>
                      <FaArrowRight className="w-3.5 h-3.5 ml-auto text-primary shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>

          <Suspense fallback={<div className="rounded-2xl border border-border bg-card p-8 min-h-[28rem]" />}>
            <ContactForm />
          </Suspense>
        </div>

        <section aria-labelledby="working-with-me">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(workingWithMeFaqSchema) }}
          />
          <h2 id="working-with-me" className="text-2xl sm:text-3xl font-bold text-foreground mb-6">Working with me</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
            {workingWithMeFaq.map((item) => (
              <div key={item.question}>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.question}</h3>
                <p className="text-foreground/75 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
