'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { getContextualMessage } from '@/data/contact-config';

const fieldClass =
  'w-full px-4 py-3 bg-background/50 border border-border/30 rounded-xl shadow-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-muted-foreground/50';

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [message, setMessage] = useState(() =>
    getContextualMessage({
      source: searchParams.get('source'),
      caseStudyTitle: searchParams.get('caseStudyTitle'),
    })
  );
  const [formStatus, setFormStatus] = useState('idle');
  const [errors, setErrors] = useState({});

  const validate = (form) => {
    const next = {};
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const body = form.message.value.trim();
    if (!name) next.name = 'Enter your name.';
    if (!email) next.email = 'Enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.';
    if (!body) next.message = 'Enter a message.';
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const nextErrors = validate(form);
    setErrors(nextErrors);
    const firstInvalid = ['name', 'email', 'message'].find((key) => nextErrors[key]);
    if (firstInvalid) {
      form[firstInvalid]?.focus();
      return;
    }

    setFormStatus('submitting');
    const formData = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/xojnpqrv', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setFormStatus('success');
        form.reset();
        setMessage('');
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setFormStatus('error');
    }
  };

  return (
    <div className="card-base p-8 prevent-sticky-cta">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">Send a message</h2>
        <p className="text-foreground/75">
          Tell me about the role or the team. I&apos;ll get back to you within 24 hours.
        </p>
        <p className="text-sm text-foreground/70 mt-2">Required fields are marked.</p>
      </div>

      {formStatus === 'success' && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-8 text-center" role="status">
          <FaCheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" aria-hidden="true" />
          <h3 className="text-xl font-bold text-foreground mb-2">Message sent</h3>
          <p className="text-foreground/75">Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
        </div>
      )}

      {formStatus === 'error' && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 mb-6 flex items-center gap-3" role="alert">
          <FaExclamationCircle className="w-5 h-5 text-destructive flex-shrink-0" aria-hidden="true" />
          <p className="text-destructive text-sm">
            There was an error sending your message. Please try again or email me directly at{' '}
            <a href="mailto:hello@kevinarthur.design" className="underline">hello@kevinarthur.design</a>
          </p>
        </div>
      )}

      {formStatus !== 'success' && (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-2">
                Name <span className="text-foreground/70">(required)</span>
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                required
                aria-required="true"
                aria-invalid={errors.name ? 'true' : undefined}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                autoComplete="name"
                className={fieldClass}
                placeholder="Your full name"
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-2 text-sm text-destructive" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-2">
                Email <span className="text-foreground/70">(required)</span>
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                required
                aria-required="true"
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                autoComplete="email"
                className={fieldClass}
                placeholder="your.email@example.com"
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-2 text-sm text-destructive" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-2">
              Message <span className="text-foreground/70">(required)</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              required
              aria-required="true"
              aria-invalid={errors.message ? 'true' : undefined}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`${fieldClass} resize-none`}
              placeholder="Role, team, or what you'd like to talk about..."
            ></textarea>
            {errors.message && (
              <p id="contact-message-error" className="mt-2 text-sm text-destructive" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={formStatus === 'submitting'}
            className="w-full bg-primary text-primary-foreground py-4 px-8 rounded-xl text-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-h-[48px]"
          >
            {formStatus === 'submitting' ? (
              <>
                <span className="inline-block w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              'Send a message'
            )}
          </button>
        </form>
      )}
    </div>
  );
}
