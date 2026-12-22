import { useMemo, useState } from 'react';
import Reveal from '../components/Reveal';
import ProjectModal from '../components/ProjectModal';
import { IconArrowRight, IconExternal, IconGitHub } from '../components/Icons';

export default function ProjectsSection({ projects }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filterOptions = useMemo(() => {
    const types = Array.from(new Set(projects.map((p) => p.project_type).filter(Boolean)));
    return ['All', ...types];
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.project_type === activeFilter);
  }, [projects, activeFilter]);

  return (
    <section id="projects" className="portfolio-section" tabIndex={-1}>
      <div className="container">
        <Reveal>
          <header className="section-header">
            <div className="section-eyebrow">Projects</div>
            <h2 className="section-title">Selected Work &amp; Builds</h2>
            <p className="section-subtitle">
              A selection of web and full-stack applications I have built. Click any card for details.
            </p>
          </header>
        </Reveal>

        {filterOptions.length > 2 && (
          <Reveal delay={60}>
            <div className="project-filters" role="tablist" aria-label="Filter projects by category">
              {filterOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === opt}
                  className={`filter-pill ${activeFilter === opt ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </Reveal>
        )}

        <div className="projects-grid">
          {filtered.map((project, idx) => {
            const variant = idx % 3;
            return (
              <Reveal key={project.id} delay={(idx % 3) * 80}>
                <article
                  className="project-card"
                  onClick={() => setSelected({ project, idx })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelected({ project, idx });
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`View details for ${project.title}`}
                >
                  <div className="project-media">
                    {project.image_path ? (
                      <img src={project.image_path} alt={`${project.title} preview`} loading="lazy" />
                    ) : (
                      <div className={`project-cover-art variant-${variant}`}>
                        <span className="cover-art-index">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="cover-art-title">{project.title}</span>
                        <span className="cover-art-note">{project.subtitle || project.project_type}</span>
                      </div>
                    )}
                    <span className="project-type-badge">{project.project_type}</span>
                  </div>

                  <div className="project-body">
                    <div>
                      <h3 className="project-title">{project.title}</h3>
                      {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
                    </div>

                    <p className="project-desc">{project.short_description}</p>

                    {project.technologies?.length > 0 && (
                      <div className="project-tech">
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="project-footer">
                      <span className="project-detail-trigger">
                        View Details
                        <IconArrowRight width="15" height="15" />
                      </span>
                      <div
                        className="project-ext-links"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.github_url && (
                          <a
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-link-btn"
                            aria-label={`${project.title} GitHub repository`}
                            title="GitHub Repository"
                          >
                            <IconGitHub />
                          </a>
                        )}
                        {project.live_url && (
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="icon-link-btn"
                            aria-label={`${project.title} live demo`}
                            title="Live Demo"
                          >
                            <IconExternal />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <ProjectModal
          project={selected?.project || null}
          index={selected?.idx ?? 0}
          onClose={() => setSelected(null)}
        />
      </div>
    </section>
  );
}
