import { useEffect, useState } from 'react';
import { X, ShieldAlert, CheckCircle2, RotateCcw, ExternalLink, GitBranch } from 'lucide-react';
import {
  type ProjectItem,
  type ScannerLanguage,
  SAMPLE_SNIPPETS,
  runCodePatternScan,
} from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const LANGUAGES: ScannerLanguage[] = ['JavaScript', 'HTML', 'Python'];

const CAMPUS_CONCEPT_FACILITIES = [
  { name: 'Central AI & ML Lab', building: 'Academic Block C', state: 'Open · 18 Seats Free' },
  { name: 'Library Quiet Reading Wing', building: 'Knowledge Center', state: 'Open · Until 8:00 PM' },
  { name: 'Robotics & Hardware Bench', building: 'Innovation Hub', state: 'Scheduled Session' },
];

const SUBSCRIBELY_CONCEPT_ITEMS = [
  { service: 'Cloud Workspace', cadence: 'Monthly', renewal: 'Renews in 4 days', cost: 'INR 499' },
  { service: 'Code Hosting Pro', cadence: 'Monthly', renewal: 'Renews in 12 days', cost: 'INR 340' },
  { service: 'Design Suite', cadence: 'Annual', renewal: 'Renews in 48 days', cost: 'INR 4,800' },
];

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'interactive'>('overview');
  const [language, setLanguage] = useState<ScannerLanguage>('JavaScript');
  const [codeInput, setCodeInput] = useState(SAMPLE_SNIPPETS.JavaScript);

  useEffect(() => {
    setActiveTab('overview');
    setLanguage('JavaScript');
    setCodeInput(SAMPLE_SNIPPETS.JavaScript);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const handleLanguageChange = (nextLang: ScannerLanguage) => {
    setLanguage(nextLang);
    setCodeInput(SAMPLE_SNIPPETS[nextLang]);
  };

  const findings =
    project.interactiveMode === 'scanner' ? runCodePatternScan(codeInput, language) : [];

  const interactiveLabel =
    project.interactiveMode === 'scanner'
      ? 'Rule Scanner'
      : project.interactiveMode === 'campus'
      ? 'Resource Preview'
      : 'Dashboard Concept';

  return (
    <div
      className="fixed inset-0 z-50 bg-charcoal-surface/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface border border-on-surface rounded-md max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-outline-variant">
          <div>
            <span className="font-label text-label-sm text-primary uppercase block">
              {project.number} · {project.subtitle}
            </span>
            <h3 id="modal-title" className="font-headline text-headline-md text-on-surface mt-1">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 border border-outline-variant rounded-sm hover:border-on-surface transition-colors duration-180 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-1 p-1 bg-surface-container rounded-sm self-start">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 font-label text-label-sm uppercase rounded-xs transition-colors duration-180 whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-surface-container-low text-on-surface'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Project Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('interactive')}
            className={`px-3 py-1.5 font-label text-label-sm uppercase rounded-xs transition-colors duration-180 whitespace-nowrap ${
              activeTab === 'interactive'
                ? 'bg-surface-container-low text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {interactiveLabel}
          </button>
        </div>

        {activeTab === 'overview' && (
          <>
            <p className="font-body text-body-md text-on-surface leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Key Features &amp; Architecture
              </span>
              <ul className="flex flex-col gap-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="font-body text-body-sm text-on-surface-variant flex items-start gap-2.5"
                  >
                    <span className="w-2 h-2 bg-primary mt-2 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="font-label text-label-sm text-on-surface-variant bg-surface-container p-4 rounded-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-primary" aria-hidden="true" />
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-on-surface hover:text-primary"
                  >
                    <span>GitHub Repository</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span>Repository · {project.statusLabel}</span>
                )}
              </div>
              <span className="text-on-surface">{project.technologies.join(' · ')}</span>
            </div>
          </>
        )}

        {activeTab === 'interactive' && project.interactiveMode === 'scanner' && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Language:
                </span>
                <div className="flex items-center gap-1 p-1 bg-surface-container rounded-sm">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => handleLanguageChange(lang)}
                      className={`px-2.5 py-1 font-label text-label-sm rounded-xs transition-colors whitespace-nowrap ${
                        language === lang
                          ? 'bg-surface-container-low text-primary'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCodeInput(SAMPLE_SNIPPETS[language])}
                className="inline-flex items-center gap-1.5 font-label text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Sample</span>
              </button>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface uppercase">
                Code Input Interface
              </span>
              <textarea
                rows={5}
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder={`Paste ${language} snippet to inspect...`}
                className="w-full p-3 bg-surface-container-low text-on-surface font-mono text-xs border border-outline-variant rounded-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-on-surface uppercase">
                  Security Result Presentation
                </span>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  {findings.length} {findings.length === 1 ? 'finding' : 'findings'}
                </span>
              </div>

              {findings.length === 0 ? (
                <div className="p-4 bg-surface-container-low border border-outline-variant rounded-sm flex items-center gap-2.5 text-body-sm text-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-on-surface shrink-0" aria-hidden="true" />
                  <span>No suspicious patterns matched current {language} security rules.</span>
                </div>
              ) : (
                <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
                  {findings.map((finding) => (
                    <div
                      key={finding.id}
                      className="p-3 bg-surface-container-low border border-outline-variant rounded-sm flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-title text-body-sm font-semibold text-on-surface">
                          <ShieldAlert
                            className="w-4 h-4 text-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span>{finding.rule}</span>
                        </span>
                        <span className="font-label text-label-sm text-primary uppercase tabular-nums shrink-0">
                          {finding.severity} · Line {finding.line}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {finding.reason}
                      </p>
                      <code className="font-mono text-xs text-on-surface bg-surface-container px-2 py-1 rounded-xs overflow-x-auto">
                        {finding.snippet}
                      </code>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'interactive' && project.interactiveMode === 'campus' && (
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              Resource Availability Concept Layout
            </span>
            {CAMPUS_CONCEPT_FACILITIES.map((facility) => (
              <div
                key={facility.name}
                className="p-4 bg-surface-container-low border border-outline-variant rounded-sm flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <p className="font-title text-body-md font-semibold text-on-surface">
                    {facility.name}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {facility.building}
                  </p>
                </div>
                <span className="font-label text-label-sm text-primary uppercase tabular-nums">
                  {facility.state}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'interactive' && project.interactiveMode === 'subscriptions' && (
          <div className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Centralized Renewal &amp; Expense Concept
              </span>
              <span className="font-title text-body-sm font-semibold text-primary tabular-nums">
                Status: Coming Soon
              </span>
            </div>
            {SUBSCRIBELY_CONCEPT_ITEMS.map((item) => (
              <div
                key={item.service}
                className="p-4 bg-surface-container-low border border-outline-variant rounded-sm flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <p className="font-title text-body-md font-semibold text-on-surface">
                    {item.service}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.cadence} · {item.renewal}
                  </p>
                </div>
                <span className="font-title text-body-md font-semibold text-on-surface tabular-nums">
                  {item.cost}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
