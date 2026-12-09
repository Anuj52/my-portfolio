import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { CATEGORY_TABS, PROJECTS } from '../constants';
import type { Project, ProjectCategory } from '../types';
import { isRealLink, linkProps } from '../utils';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const archiveProjects = PROJECTS.filter((p) => !p.featured);
  const filteredArchive = archiveProjects.filter(
    (p) => activeCategory === 'all' || p.categories.includes(activeCategory),
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-[840px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-2 pb-8 sm:flex-row sm:items-end">
          <h2 id="projects-title" className="font-serif text-2xl font-medium tracking-tight text-fg sm:text-3xl">
            Selected work
          </h2>
          <p className="font-mono text-xs text-subtle">Click any project for technical details</p>
        </div>

        {/* Clean 2x2 Grid of 4 Flagship Projects */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative flex cursor-pointer flex-col justify-between rounded-md border border-line bg-surface/60 p-6 transition-colors hover:border-line-strong hover:bg-surface"
            >
              <div>
                <div className="font-mono text-xs text-subtle">
                  {project.shortCategory} · {project.year}
                </div>
                <h3 className="mt-2 font-serif text-xl font-medium text-fg">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="text-left transition-colors group-hover:text-accent-text focus-visible:outline-none"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>

                {project.technicalNotes.length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t border-line pt-3 text-xs leading-relaxed text-muted">
                    {project.technicalNotes.slice(0, 2).map((note) => (
                      <li key={note} className="flex gap-2">
                        <span aria-hidden="true" className="shrink-0 text-accent-text">
                          —
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-line pt-3 font-mono text-xs">
                {isRealLink(project.liveUrl) ? (
                  <a
                    href={project.liveUrl}
                    {...linkProps(project.liveUrl)}
                    onClick={(e) => e.stopPropagation()}
                    className="editorial-link inline-flex items-center gap-1 font-medium text-accent-text"
                  >
                    <span>{project.highlight}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-medium text-accent-text">{project.highlight}</span>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="inline-flex items-center gap-1 text-subtle transition-colors group-hover:text-fg"
                >
                  <span>Full breakdown</span>
                  <ArrowRight size={12} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Progressive Disclosure Toggle for Remaining 6 Projects */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-fg"
          >
            {showAll ? (
              <>
                <Minus size={13} aria-hidden="true" />
                <span>Hide additional projects</span>
              </>
            ) : (
              <>
                <Plus size={13} aria-hidden="true" />
                <span>
                  Show all {PROJECTS.length} projects ({archiveProjects.length} more)
                </span>
              </>
            )}
          </button>

          {showAll && (
            <div className="mt-6 space-y-4">
              <div
                role="tablist"
                aria-label="Filter additional projects"
                className="flex flex-wrap gap-x-5 gap-y-2 border-b border-line pb-3 text-sm"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isSelected = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`pb-1 transition-colors ${
                        isSelected
                          ? 'border-b border-accent-text font-medium text-fg'
                          : 'text-subtle hover:text-fg'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="divide-y divide-line border-b border-line">
                {filteredArchive.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group grid w-full grid-cols-1 gap-2 py-4 text-left transition-colors hover:bg-surface/50 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:px-2"
                  >
                    <div className="sm:col-span-5">
                      <span className="font-medium text-fg group-hover:text-accent-text">
                        {project.title}
                      </span>
                      <div className="font-mono text-xs text-subtle">
                        {project.shortCategory} · {project.year}
                      </div>
                    </div>
                    <p className="text-sm text-muted sm:col-span-5">{project.tagline}</p>
                    <div className="flex items-center justify-between font-mono text-xs text-subtle sm:col-span-2 sm:justify-end sm:gap-2">
                      <span className="text-accent-text sm:hidden">{project.highlight}</span>
                      <span className="inline-flex items-center gap-1 group-hover:text-fg">
                        <span>Details</span>
                        <ArrowRight size={12} aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
