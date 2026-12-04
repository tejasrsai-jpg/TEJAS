import { useState } from 'react';
import { SKILLS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Skills() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section id="skills" className="py-16 border-b border-outline-variant bg-surface">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-2 mb-8">
            <div className="w-12 h-1 bg-primary" aria-hidden="true" />
            <h2 className="font-display text-display-lg text-on-surface tracking-tight">
              THE TOOLKIT.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS.map((skill, index) => {
            const isSelected = selectedId === skill.id;
            return (
              <Reveal key={skill.id} delay={index * 0.05}>
                <button
                  type="button"
                  aria-expanded={isSelected}
                  onClick={() => setSelectedId((prev) => (prev === skill.id ? null : skill.id))}
                  className={`w-full h-full text-left bg-surface-container-low border rounded-md p-8 flex flex-col justify-between gap-6 transition-colors duration-180 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? 'border-primary'
                      : 'border-outline-variant hover:border-primary'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`w-3 h-1 ${
                        skill.accentColor === 'primary' ? 'bg-primary' : 'bg-on-surface'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      {skill.group}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="font-headline text-headline-md text-on-surface">
                      {skill.name}
                    </h3>
                    {isSelected && (
                      <p className="font-body text-body-sm text-on-surface-variant pt-2 border-t border-outline-variant">
                        {skill.context}
                      </p>
                    )}
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
