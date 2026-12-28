'use client';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Turnstile, { TURNSTILE_PENDING, type TurnstileState } from '@/components/Turnstile';
import { useLanguage } from '@/contexts/LanguageContext';
import { PUBLIC_CONTACT_EMAIL, PUBLIC_CONTACT_MAILTO } from '@/lib/contact';
import { SERVICE_KEYS } from '@/lib/services';
import { TURNSTILE_CONTACT_ACTION } from '@/lib/turnstile';

type ContactFormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  projectType: string;
  budget: string;
};

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

const initialFormState: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  projectType: '',
  budget: '',
};

export default function ContactView() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<ContactFormState>(initialFormState);
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [errorDetail, setErrorDetail] = useState('');
  const [turnstileActive, setTurnstileActive] = useState(false);
  const [turnstileAttempt, setTurnstileAttempt] = useState(0);
  const [turnstile, setTurnstile] = useState<TurnstileState>(TURNSTILE_PENDING);

  const isSubmitting = status === 'submitting';

  const handleFieldChange =
    (field: keyof ContactFormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setFormData((current) => ({
        ...current,
        [field]: event.target.value,
      }));

      if (status !== 'idle') {
        setStatus('idle');
      }

      if (errorDetail) {
        setErrorDetail('');
      }
    };

  const renewTurnstile = () => {
    setTurnstile(TURNSTILE_PENDING);
    setTurnstileAttempt((attempt) => attempt + 1);
  };

  const describeError = (body: { error?: string; code?: string } | null) => {
    switch (body?.code) {
      case 'turnstile_failed':
        return t.contact.turnstileFailed;
      case 'turnstile_unavailable':
        return t.contact.turnstileUnavailable;
      case 'rate_limited':
        return t.contact.rateLimited;
      default:
        return body?.error ?? '';
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // A widget that could not load does not block the form: the server decides whether a token is required.
    if (!turnstile.token && !turnstile.failed) {
      setErrorDetail(t.contact.turnstilePending);
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorDetail('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, turnstileToken: turnstile.token }),
      });

      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string; code?: string } | null;
        setErrorDetail(describeError(body));
        setStatus('error');
        return;
      }

      // GA4 recommended event, so form submissions can be marked as a key event.
      window.gtag?.('event', 'generate_lead', {
        form_id: 'contact',
        ...(formData.projectType ? { project_type: formData.projectType } : {}),
      });
      setFormData(initialFormState);
      setStatus('success');
    } catch {
      setErrorDetail('');
      setStatus('error');
    } finally {
      // The token was used, whatever the answer; the typed text stays.
      renewTurnstile();
    }
  };

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh' }}>
      <Header />
      <main>

      {/* Hero */}
      <section
        style={{ background: 'linear-gradient(135deg, #0A2342 0%, #0D2D5A 60%, #1E3A6E 100%)' }}
        className="pt-20 pb-24 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5"
            style={{ background: 'rgba(0,180,216,0.15)', color: '#00B4D8', border: '1px solid rgba(0,180,216,0.3)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current" />
            {t.contact.heroBadge}
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5" style={{ color: '#ffffff' }}>
            {t.contact.heroTitle}
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#94A3B8' }}>
            {t.contact.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div
              className="rounded-2xl p-8"
              style={{ background: '#ffffff', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
            >
              <h2 className="text-2xl font-bold mb-7" style={{ color: '#0A2342' }}>
                {t.contact.formTitle}
              </h2>

              <form className="space-y-5" onSubmit={handleSubmit} onFocus={() => setTurnstileActive(true)}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className="block text-sm font-semibold mb-2"
                      style={{ color: '#374151' }}
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      required
                      autoComplete="name"
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        border: '1px solid #D1D5DB',
                        background: '#F9FAFB',
                        color: '#1A202C',
                      }}
                      onChange={handleFieldChange('name')}
                      onFocus={(e) => (e.currentTarget.style.borderColor = '#1E6FD9')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = '#D1D5DB')}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-semibold mb-2"
                      style={{ color: '#374151' }}
                    >
                      {t.contact.emailLabel}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      required
                      autoComplete="email"
                      placeholder={t.contact.emailPlaceholder}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        border: '1px solid #D1D5DB',
                        background: '#F9FAFB',
                        color: '#1A202C',
                      }}
                      onChange={handleFieldChange('email')}
                      onFocus={(e) => (e.currentTarget.style.borderColor = '#1E6FD9')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = '#D1D5DB')}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-sm font-semibold mb-2"
                    style={{ color: '#374151' }}
                  >
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    required
                    placeholder={t.contact.subjectPlaceholder}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{
                      border: '1px solid #D1D5DB',
                      background: '#F9FAFB',
                      color: '#1A202C',
                    }}
                    onChange={handleFieldChange('subject')}
                    onFocus={(e) => (e.currentTarget.style.borderColor = '#1E6FD9')}
                    onBlur={(e) => (e.currentTarget.style.borderColor = '#D1D5DB')}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-sm font-semibold mb-2"
                      style={{ color: '#374151' }}
                    >
                      {t.contact.projectTypeLabel}
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={formData.projectType}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        border: '1px solid #D1D5DB',
                        background: '#F9FAFB',
                        color: '#1A202C',
                      }}
                      onChange={handleFieldChange('projectType')}
                    >
                      <option value="">{t.contact.projectTypePlaceholder}</option>
                      {SERVICE_KEYS.map((key) => (
                        <option key={key} value={key}>
                          {t.serviceNames[key]}
                        </option>
                      ))}
                      <option value="other">{t.contact.projectTypeOther}</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-sm font-semibold mb-2"
                      style={{ color: '#374151' }}
                    >
                      {t.contact.budgetLabel}
                    </label>
                    <input
                      id="contact-budget"
                      type="text"
                      name="budget"
                      value={formData.budget}
                      maxLength={80}
                      placeholder={t.contact.budgetPlaceholder}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={{
                        border: '1px solid #D1D5DB',
                        background: '#F9FAFB',
                        color: '#1A202C',
                      }}
                      onChange={handleFieldChange('budget')}
                      onFocus={(e) => (e.currentTarget.style.borderColor = '#1E6FD9')}
                      onBlur={(e) => (e.currentTarget.style.borderColor = '#D1D5DB')}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-sm font-semibold mb-2"
                    style={{ color: '#374151' }}
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    rows={6}
                    name="message"
                    value={formData.message}
                    required
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                    style={{
                      border: '1px solid #D1D5DB',
                      background: '#F9FAFB',
                      color: '#1A202C',
                    }}
                    onChange={handleFieldChange('message')}
                    onFocus={(e) => (e.currentTarget.style.borderColor = '#1E6FD9')}
                    onBlur={(e) => (e.currentTarget.style.borderColor = '#D1D5DB')}
                  />
                </div>

                <Turnstile
                  key={turnstileAttempt}
                  action={TURNSTILE_CONTACT_ACTION}
                  active={turnstileActive}
                  onChange={setTurnstile}
                  onRetry={renewTurnstile}
                />

                {status === 'success' && (
                  <div
                    aria-live="polite"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold"
                    style={{ background: 'rgba(0,180,216,0.12)', color: '#0A2342', border: '1px solid rgba(0,180,216,0.4)' }}
                  >
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {t.contact.successMessage}
                  </div>
                )}
                {status === 'error' && (
                  <div
                    aria-live="polite"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold"
                    style={{ background: 'rgba(239,68,68,0.12)', color: '#991B1B', border: '1px solid rgba(239,68,68,0.35)' }}
                  >
                    <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div className="flex flex-col">
                      <span>{t.contact.errorMessage}</span>
                      {errorDetail && (
                        <span className="text-xs font-medium mt-1" style={{ color: '#B91C1C' }}>
                          {t.contact.errorDetailPrefix} {errorDetail}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all"
                  style={{
                    background: '#1E6FD9',
                    color: '#ffffff',
                    opacity: isSubmitting ? 0.75 : 1,
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.background = '#1557B0';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.background = '#1E6FD9';
                    }
                  }}
                >
                  {isSubmitting ? t.contact.submittingBtn : t.contact.submitBtn}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div
              className="rounded-2xl p-7"
              style={{ background: '#0A2342', color: '#ffffff' }}
            >
              <h3 className="text-lg font-bold mb-3">{t.contact.infoTitle}</h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: '#94A3B8' }}>
                {t.contact.infoText}
              </p>

              <div className="space-y-4">
                {[
                  ...(PUBLIC_CONTACT_EMAIL && PUBLIC_CONTACT_MAILTO
                    ? [{
                        label: t.contact.emailLabel2,
                        value: PUBLIC_CONTACT_EMAIL,
                        href: PUBLIC_CONTACT_MAILTO,
                        icon: (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        ),
                      }]
                    : []),
                  {
                    label: t.contact.responseTime,
                    value: t.contact.responseTimeVal,
                    href: null,
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                  },
                  {
                    label: t.contact.location,
                    value: t.contact.locationVal,
                    href: null,
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'rgba(0,180,216,0.15)', color: '#00B4D8' }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#64748B' }}>
                        {item.label}
                      </p>
                      {item.href ? (
                        <a href={item.href} className="text-sm font-medium" style={{ color: '#00B4D8' }}>
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium" style={{ color: '#E2E8F0' }}>{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative card */}
            <div
              className="rounded-2xl p-7"
              style={{ background: 'linear-gradient(135deg, #1E6FD9, #00B4D8)' }}
            >
              <p className="text-sm font-semibold mb-2" style={{ color: 'rgba(255,255,255,0.9)' }}>
                {t.contact.readyTitle}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
                {t.contact.readyText}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-6" style={{ color: '#0A2342' }}>
            {t.contact.stepsTitle}
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {t.contact.steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl p-6" style={{ background: '#ffffff', border: '1px solid #E2E8F0' }}>
                <span className="text-xs font-bold" style={{ color: '#1E6FD9' }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-bold mt-1 mb-2" style={{ color: '#0A2342' }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
          <h2 className="text-2xl font-bold mb-6" style={{ color: '#0A2342' }}>
            {t.contact.faqTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.contact.faq.map((item) => (
              <div key={item.q}>
                <h3 className="text-base font-bold mb-2" style={{ color: '#0A2342' }}>
                  {item.q}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      </main>

      <Footer />
    </div>
  );
}
