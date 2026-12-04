import { useState, type FormEvent } from 'react';
import { Mail, Phone, ExternalLink, Send, Copy, Check } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string>('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);

  const { contact } = PROFILE_INFO;

  const handleCopy = async (value: string, field: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored cleanly in restricted contexts
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) return;

    const bodyText = `From: ${cleanName} (${cleanEmail})\n\n${cleanMessage}`;
    const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyText)}`;

    setPreparedMailto(mailtoHref);
    setPreparedSummary(`To: ${contact.email}\nSubject: ${cleanSubject}\n\n${bodyText}`);

    // Launch user's configured mail client without opening popup windows
    window.location.href = mailtoHref;
  };

  return (
    <section id="contact" className="py-16 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-2 mb-8">
            <div className="w-12 h-1 bg-primary" aria-hidden="true" />
            <h2 className="font-display text-display-lg text-on-surface tracking-tight">
              LET&apos;S BUILD SOMETHING.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              Have an idea, an opportunity, or simply want to connect? Let&apos;s talk.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details (5 cols) */}
          <Reveal className="lg:col-span-5">
            <div className="bg-surface border border-outline-variant rounded-md p-8 flex flex-col gap-6">
              <dl className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <dt className="font-label text-label-sm text-on-surface-variant uppercase">
                    Name
                  </dt>
                  <dd className="font-title text-title-md text-on-surface">{contact.name}</dd>
                </div>

                <div className="flex flex-col">
                  <dt className="font-label text-label-sm text-on-surface-variant uppercase">
                    Email
                  </dt>
                  <dd className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-title text-title-md text-on-surface hover:text-primary transition-colors duration-180 truncate"
                    >
                      {contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(contact.email, 'email')}
                      aria-label="Copy email address"
                      className="inline-flex items-center justify-center w-8 h-8 border border-outline-variant rounded-sm text-on-surface-variant hover:text-primary hover:border-primary transition-colors shrink-0"
                    >
                      {copiedField === 'email' ? (
                        <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </dd>
                </div>

                <div className="flex flex-col">
                  <dt className="font-label text-label-sm text-on-surface-variant uppercase">
                    Phone
                  </dt>
                  <dd className="flex items-center justify-between gap-2">
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                      className="font-title text-title-md text-on-surface hover:text-primary transition-colors tabular-nums"
                    >
                      {contact.phone}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(contact.phone, 'phone')}
                      aria-label="Copy phone number"
                      className="inline-flex items-center justify-center w-8 h-8 border border-outline-variant rounded-sm text-on-surface-variant hover:text-primary hover:border-primary transition-colors shrink-0"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </dd>
                </div>

                <div className="flex flex-col">
                  <dt className="font-label text-label-sm text-on-surface-variant uppercase">
                    Location
                  </dt>
                  <dd className="font-title text-title-md text-on-surface">{contact.location}</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-on-primary font-label text-label-lg uppercase rounded-sm border border-primary transition-colors duration-180 hover:bg-on-surface hover:border-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email Me</span>
                </a>

                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-transparent text-on-surface font-label text-label-lg uppercase rounded-sm border border-on-surface transition-colors duration-180 hover:bg-on-surface hover:text-on-charcoal-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call</span>
                </a>

                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-transparent text-on-surface font-label text-label-lg uppercase rounded-sm border border-on-surface transition-colors duration-180 hover:bg-on-surface hover:text-on-charcoal-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Contact Form (7 cols) */}
          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="bg-surface border border-outline-variant rounded-md p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 bg-surface-container-low text-on-surface placeholder-outline font-body text-body-md border border-outline-variant rounded-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-on-surface">Email</span>
                    <input
                      type="email"
                      name="email"
                      required
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 bg-surface-container-low text-on-surface placeholder-outline font-body text-body-md border border-outline-variant rounded-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">Subject</span>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project collaboration, internship, or inquiry"
                    className="w-full px-4 py-3 bg-surface-container-low text-on-surface placeholder-outline font-body text-body-md border border-outline-variant rounded-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">Message</span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your idea, opportunity, or note..."
                    className="w-full px-4 py-3 bg-surface-container-low text-on-surface placeholder-outline font-body text-body-md border border-outline-variant rounded-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-on-primary font-label text-label-lg uppercase rounded-sm border border-primary transition-colors duration-180 hover:bg-on-surface hover:border-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>Compose Email</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <span className="font-body text-body-sm text-on-surface-variant">
                    Opens your default email client addressed to {contact.email}.
                  </span>
                </div>

                {preparedMailto && (
                  <div
                    role="status"
                    className="mt-2 p-4 bg-surface-container-low border border-outline-variant rounded-sm flex flex-wrap items-center justify-between gap-3"
                  >
                    <span className="font-body text-body-sm text-on-surface">
                      Email draft prepared for{' '}
                      <a href={preparedMailto} className="text-primary underline underline-offset-2">
                        {contact.email}
                      </a>
                      .
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(preparedSummary, 'draft')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-outline-variant rounded-sm font-label text-label-sm uppercase text-on-surface hover:border-primary hover:text-primary transition-colors"
                    >
                      {copiedField === 'draft' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                          <span>Copied Draft</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
