import { NAV_ITEMS, PROFILE_INFO } from '../data/portfolioData';

export default function Footer() {
  const { contact } = PROFILE_INFO;

  return (
    <footer className="bg-charcoal-surface text-on-charcoal-surface">
      <div className="w-full h-1 bg-primary" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-headline-md text-on-charcoal-surface uppercase">
              TEJAS.
            </span>
            <span className="font-label text-label-sm text-surface-container-high uppercase">
              BUILT WITH CURIOSITY. DRIVEN BY IDEAS.
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="font-label text-label-sm uppercase text-surface-container-high hover:text-on-charcoal-surface transition-colors duration-180 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-outline/40 flex flex-wrap items-center justify-between gap-4">
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-on-charcoal-surface hover:text-primary-container transition-colors duration-180"
          >
            {contact.githubHandle}
          </a>
          <span className="font-label text-label-sm text-surface-container-high">
            Copyright 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
