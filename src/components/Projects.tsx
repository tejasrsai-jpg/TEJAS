import { ArrowRight, ExternalLink, GitBranch } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import Reveal from './Reveal';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectGraphic({ type, title }: { type: ProjectItem['graphicType']; title: string }) {
  if (type === 'pulse') {
    return (
      <svg
        className="w-full h-48 text-on-surface transition-transform duration-350 group-hover:scale-[1.03]"
        viewBox="0 0 320 180"
        fill="none"
        role="img"
        aria-label={`${title} geometric signal waveform`}
      >
        <rect x="20" y="20" width="280" height="140" stroke="#242424" strokeWidth="1.5" />
        <line x1="20" y1="90" x2="300" y2="90" stroke="#DCDAD3" strokeWidth="1" />
        <line x1="160" y1="20" x2="160" y2="160" stroke="#DCDAD3" strokeWidth="1" />
        <polyline
          points="40,115 95,115 120,55 155,130 190,70 220,90 280,90"
          stroke="#C62828"
          strokeWidth="4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle cx="120" cy="55" r="5" fill="#242424" />
        <circle cx="190" cy="70" r="5" fill="#C62828" />
      </svg>
    );
  }

  if (type === 'scan') {
    return (
      <svg
        className="w-full h-40 transition-transform duration-350 group-hover:scale-[1.03]"
        viewBox="0 0 280 140"
        fill="none"
        role="img"
        aria-label={`${title} geometric code scan lines`}
      >
        <rect x="24" y="20" width="232" height="100" stroke="#242424" strokeWidth="1.5" />
        <line x1="44" y1="45" x2="180" y2="45" stroke="#242424" strokeWidth="3" />
        <line x1="44" y1="68" x2="230" y2="68" stroke="#C62828" strokeWidth="4" />
        <line x1="44" y1="91" x2="145" y2="91" stroke="#242424" strokeWidth="3" />
        <rect x="210" y="38" width="24" height="14" fill="#C62828" />
      </svg>
    );
  }

  return (
    <svg
      className="w-full h-40 transition-transform duration-350 group-hover:scale-[1.03]"
      viewBox="0 0 280 140"
      fill="none"
      role="img"
      aria-label={`${title} geometric recurring cycle rings`}
    >
      <circle cx="95" cy="70" r="42" stroke="#242424" strokeWidth="2" />
      <circle cx="140" cy="70" r="42" stroke="#C62828" strokeWidth="3" />
      <circle cx="185" cy="70" r="42" stroke="#242424" strokeWidth="2" />
      <circle cx="140" cy="70" r="6" fill="#C62828" />
    </svg>
  );
}

function ProjectRepoControl({ project }: { project: ProjectItem }) {
  if (project.repoUrl) {
    return (
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-on-surface hover:text-primary transition-colors duration-180 whitespace-nowrap"
      >
        <GitBranch className="w-4 h-4" aria-hidden="true" />
        <span>GitHub Repository</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-on-surface-variant whitespace-nowrap">
      <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
      <span>GitHub · {project.statusLabel}</span>
    </span>
  );
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  const featuredProject = PROJECTS.find((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="py-16 border-b border-outline-variant bg-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-2 mb-8">
            <div className="w-12 h-1 bg-primary" aria-hidden="true" />
            <h2 className="font-display text-display-lg text-on-surface tracking-tight">
              SELECTED WORK.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Project 01 — CampusPulse */}
          {featuredProject && (
            <Reveal className="lg:col-span-12">
              <article className="group bg-surface border border-outline-variant rounded-md p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center transition-colors duration-180 hover:border-on-surface">
                <div className="lg:col-span-5 bg-surface-container rounded-sm p-8 flex items-center justify-center overflow-hidden">
                  <ProjectGraphic
                    type={featuredProject.graphicType}
                    title={featuredProject.title}
                  />
                </div>

                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <span className="font-display text-display-lg text-primary leading-none tabular-nums">
                      {featuredProject.number}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      {featuredProject.category}
                    </span>
                  </div>

                  <h3 className="font-headline text-headline-lg text-on-surface">
                    {featuredProject.title}
                  </h3>

                  <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                    {featuredProject.description}
                  </p>

                  <ul className="flex flex-col gap-1.5 text-body-sm text-on-surface">
                    {featuredProject.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-primary mt-2 shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2 font-label text-label-sm text-on-surface-variant">
                    {featuredProject.technologies.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span className={idx === 0 ? 'text-on-surface' : ''}>{tech}</span>
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(featuredProject)}
                      className="inline-flex items-center gap-2 font-label text-label-lg uppercase text-primary hover:text-on-surface transition-colors duration-180 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <ProjectRepoControl project={featuredProject} />
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Projects 02 & 03 */}
          {secondaryProjects.map((project, index) => (
            <Reveal key={project.id} className="lg:col-span-6 flex" delay={index * 0.08}>
              <article className="w-full group bg-surface border border-outline-variant rounded-md p-6 md:p-8 flex flex-col justify-between gap-6 transition-colors duration-180 hover:border-on-surface">
                <div className="flex flex-col gap-4">
                  <div className="bg-surface-container rounded-sm p-6 flex items-center justify-center overflow-hidden">
                    <ProjectGraphic type={project.graphicType} title={project.title} />
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <span className="font-display text-display-lg text-primary leading-none tabular-nums">
                      {project.number}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-headline text-headline-lg text-on-surface">
                    {project.title}
                  </h3>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {project.description}
                  </p>

                  <ul className="flex flex-col gap-1.5 text-body-sm text-on-surface">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-primary mt-2 shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2 font-label text-label-sm text-on-surface-variant">
                    {project.technologies.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span
                          className={
                            project.id === 'subscribely' && idx === 0
                              ? 'text-primary'
                              : 'text-on-surface'
                          }
                        >
                          {tech}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 font-label text-label-lg uppercase text-primary hover:text-on-surface transition-colors duration-180 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <ProjectRepoControl project={project} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
