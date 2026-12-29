import { Suspense } from 'react';
import { FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaArrowRight, FaCalendarAlt } from 'react-icons/fa';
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

const contactInfo = [
  { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.tel}` },
  { label: 'Location', value: personalInfo.location, href: null },
];

const quickActions = [
  {
    label: 'Email',
    description: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    primary: true,
    cta: 'Send an email',
    icon: FaEnvelope,
  },
  {
    label: 'Book a call',
    description: 'A 15 minute intro call.',
    href: 'https://calendly.com/arthurkevin27/15min',
    external: true,
    cta: 'Pick a time',
    icon: FaCalendarAlt,
  },
  {
    label: 'GitHub',
    description: 'github.com/K-Arthur',
    href: socialProfiles.github,
    external: true,
    cta: 'Open GitHub',
    icon: FaGithub,
  },
  {
    label: 'LinkedIn',
    description: 'linkedin.com/in/kevinoarthur',
    href: socialProfiles.linkedin,
    external: true,
    cta: 'Open LinkedIn',
    icon: FaLinkedin,
  },
];

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <PageBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto space-y-12 px-6 sm:px-8 lg:px-10 py-12 md:py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-4">
            Get in touch
          </h1>
          <p className="text-lg text-foreground/80 leading-relaxed">
            Roles and project work. Based in Vancouver, Canada.
          </p>
        </div>

        <section aria-labelledby="ways-to-connect">
          <h2 id="ways-to-connect" className="sr-only">Ways to connect</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <li key={action.label}>
                  <a
                    href={action.href}
                    target={action.external ? '_blank' : undefined}
                    rel={action.external ? 'noopener noreferrer' : undefined}
                    className={`group h-full flex flex-col items-start text-left no-underline rounded-2xl border p-5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      action.primary
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card border-border text-foreground'
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-3" aria-hidden="true" />
                    <span className="text-lg font-semibold">{action.label}</span>
                    <span className={`text-sm mt-1 flex-1 ${action.primary ? 'text-primary-foreground' : 'text-foreground/75'}`}>
                      {action.description}
                    </span>
                    <span className="inline-flex items-center gap-2 font-medium text-sm mt-4">
                      {action.cta}
                      <FaArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">Contact details</h2>
              <p className="text-foreground/80 leading-relaxed">
                Email or phone is the fastest way to reach me. The form on this page works the same way.
              </p>
            </div>

            <ul className="space-y-3">
              {contactInfo.map((info) => (
                <li
                  key={info.label}
                  className="flex items-center p-4 rounded-xl border border-border bg-card"
                >
                  <div className="text-primary text-2xl mr-4" aria-hidden="true">
                    {info.label === 'Email' && <FaEnvelope />}
                    {info.label === 'Phone' && <FaPhone />}
                    {info.label === 'Location' && <FaMapMarkerAlt />}
                  </div>
                  <div>
                    <p className="text-sm text-foreground/70">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-foreground font-medium hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium">{info.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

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
