import { EDUCATION } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Education() {
  return (
    <section
      id="education"
      className="py-16 border-b border-outline-variant bg-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-2 mb-8">
            <div className="w-12 h-1 bg-primary" aria-hidden="true" />
            <h2 className="font-display text-display-lg text-on-surface tracking-tight">
              THE JOURNEY.
            </h2>
          </div>
        </Reveal>

        {/* Modern Timeline with Thin Racing-Red Line */}
        <div className="relative">
          <div
            className="hidden lg:block absolute top-2.5 left-0 right-0 h-0.5 bg-primary"
            aria-hidden="true"
          />
          <div
            className="lg:hidden absolute top-2.5 bottom-2.5 left-2.5 w-0.5 bg-primary"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {EDUCATION.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06} className="flex">
                <article className="relative pl-10 lg:pl-0 lg:pt-10 w-full">
                  <span
                    className={`absolute top-0 left-0 w-5 h-5 border-4 border-surface-container-low ${
                      item.accent === 'primary' ? 'bg-primary' : 'bg-on-surface'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="bg-surface border border-outline-variant rounded-md p-6 h-full flex flex-col justify-between gap-3">
                    <div>
                      <span
                        className={`font-label text-label-sm uppercase ${
                          item.accent === 'primary' ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        {item.period}
                      </span>
                      <h3 className="font-title text-title-lg text-on-surface mt-1">
                        {item.title}
                      </h3>
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {item.detail}
                      </p>
                      {item.subdetail && (
                        <p className="font-body text-body-sm text-on-surface font-medium">
                          {item.subdetail}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
