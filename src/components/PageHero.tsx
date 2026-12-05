import Link from 'next/link';

type Crumb = { label: string; href?: string };

type Props = {
  badge: string;
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
};

/** Shared hero for detail pages (service, project, blog) with a visible breadcrumb trail. */
export default function PageHero({ badge, title, subtitle, crumbs = [] }: Props) {
  return (
    <section
      style={{ background: 'linear-gradient(135deg, #0A2342 0%, #0D2D5A 60%, #1E3A6E 100%)' }}
      className="pt-16 pb-20 px-4"
    >
      <div className="max-w-4xl mx-auto text-center">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap justify-center gap-2 text-xs" style={{ color: '#94A3B8' }}>
              {crumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-white transition-colors" style={{ color: '#CBD5E0' }}>
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-5"
          style={{ background: 'rgba(0,180,216,0.15)', color: '#00B4D8', border: '1px solid rgba(0,180,216,0.3)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          {badge}
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-5" style={{ color: '#ffffff' }}>
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg leading-relaxed" style={{ color: '#CBD5E0' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
