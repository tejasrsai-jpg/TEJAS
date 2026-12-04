import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE_INFO } from '../data/portfolioData';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-center border-b border-outline-variant overflow-hidden py-16"
    >
      {/* Abstract Racing Stripe Crossing Composition */}
      <div className="w-full overflow-hidden mb-8" aria-hidden="true">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center gap-4">
          <div className="h-2.5 w-36 md:w-64 bg-primary abstract-stripe-motion" />
          <div className="h-0.5 flex-1 bg-outline-variant" />
        </div>
      </div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
        className="max-w-7xl w-full mx-auto px-4 md:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Majority Typography Column (9 cols) */}
          <div className="lg:col-span-9 flex flex-col gap-5">
            <p className="font-label text-label-lg text-primary uppercase">
              {PROFILE_INFO.kicker}
            </p>

            <h1 className="font-display text-display-xl text-on-surface tracking-tight text-balance max-w-4xl">
              {PROFILE_INFO.headline}
            </h1>

            <p className="font-title text-title-lg text-on-surface max-w-prose text-pretty">
              {PROFILE_INFO.subheadline}
            </p>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {PROFILE_INFO.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-on-primary font-label text-label-lg uppercase rounded-sm border border-primary transition-colors duration-180 hover:bg-on-surface hover:border-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-transparent text-on-surface font-label text-label-lg uppercase rounded-sm border border-on-surface transition-colors duration-180 hover:bg-on-surface hover:text-on-charcoal-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
              >
                <span>Get In Touch</span>
              </a>
            </div>
          </div>

          {/* Abstract Geometric Speed Lines & Motion Motif (3 cols) */}
          <div className="lg:col-span-3 flex lg:justify-end">
            <svg
              className="w-44 h-44 md:w-64 md:h-64 text-on-surface"
              viewBox="0 0 240 240"
              fill="none"
              role="img"
              aria-label="Abstract geometric motorsport apex lines"
            >
              <circle cx="120" cy="120" r="96" stroke="#E8E6E0" strokeWidth="2" />
              <path
                d="M120 24 A96 96 0 0 1 216 120"
                stroke="#C62828"
                strokeWidth="4"
                strokeLinecap="square"
              />
              <line x1="24" y1="100" x2="160" y2="100" stroke="#242424" strokeWidth="2" />
              <line x1="48" y1="120" x2="208" y2="120" stroke="#C62828" strokeWidth="4" />
              <line x1="72" y1="140" x2="184" y2="140" stroke="#242424" strokeWidth="2" />
              <rect x="114" y="114" width="12" height="12" fill="#242424" />
            </svg>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
