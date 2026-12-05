import Link from 'next/link';
import { getMainPageHref } from '@/lib/routes';
import type { Locale } from '@/lib/site-config';
import { getTranslations } from '@/lib/translations';

/** Closing call-to-action that sends visitors to the contact form. */
export default function ContactCta({ locale }: { locale: Locale }) {
  const t = getTranslations(locale);

  return (
    <section
      className="py-16 px-4"
      style={{ background: 'linear-gradient(135deg, #0A2342 0%, #1E3A6E 100%)' }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4" style={{ color: '#ffffff' }}>
          {t.cta.title}
        </h2>
        <p className="text-lg mb-8" style={{ color: '#CBD5E0' }}>
          {t.cta.text}
        </p>
        <Link
          href={getMainPageHref(locale, 'contact')}
          className="inline-flex px-8 py-4 rounded-xl font-semibold text-sm"
          style={{ background: '#1E6FD9', color: '#ffffff' }}
        >
          {t.cta.button}
        </Link>
      </div>
    </section>
  );
}
