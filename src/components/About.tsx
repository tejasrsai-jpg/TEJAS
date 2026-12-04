import { PROFILE_INFO } from '../data/portfolioData';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="py-16 border-b border-outline-variant bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Heading Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="w-12 h-1 bg-primary" aria-hidden="true" />
              <h2 className="font-display text-display-lg text-on-surface tracking-tight text-balance">
                BEHIND THE IDEAS.
              </h2>
            </div>

            {/* Right Editorial Text Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              {PROFILE_INFO.aboutParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={`font-body leading-relaxed text-pretty ${
                    index === 0
                      ? 'text-body-lg text-on-surface'
                      : 'text-body-md text-on-surface-variant'
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              {/* Clean Educational Information Layout */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 mt-2 border-t border-outline-variant">
                {PROFILE_INFO.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className={`flex flex-col gap-1 pt-3 border-t-2 ${
                      fact.primary ? 'border-primary' : 'border-outline-variant'
                    }`}
                  >
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      {fact.label}
                    </span>
                    <span
                      className={`font-title text-title-md text-on-surface ${
                        fact.tabular ? 'tabular-nums' : ''
                      }`}
                    >
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
