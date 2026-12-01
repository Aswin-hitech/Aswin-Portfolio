import { useEffect, useRef, useState } from "react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TechLogo from "../ui/TechLogo";
import { PROJECTS, TECH_LOGOS } from "../../data/content";

const statusClass = (status) =>
  `badge--${status.toLowerCase().replace(/\s+/g, "-")}`;

const monogram = (name) => {
  const caps = name.match(/[A-Z]/g);
  return (caps ? caps.join("") : name).slice(0, 2).toUpperCase();
};

function StackList({ stack, limit, className = "" }) {
  return (
    <ul className={`stack-list ${className}`.trim()}>
      {stack.slice(0, limit).map((tech) => (
        <li key={tech}>
          <TechLogo name={tech} />
          {tech}
        </li>
      ))}
    </ul>
  );
}

function ProjectMedia({ project, eager = false }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.name} preview`}
        data-zoom
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    );
  }

  return (
    <div className="project-placeholder" aria-hidden="true">
      <span className="project-placeholder__monogram">
        {monogram(project.name)}
      </span>
      <span className="project-placeholder__note">In development</span>
    </div>
  );
}

function Projects() {
  const [activeId, setActiveId] = useState(null);
  const closeRef = useRef(null);
  const lastFocused = useRef(null);

  const featured = PROJECTS.find((p) => p.featured);
  const spotlight = PROJECTS.find((p) => p.spotlight);
  const others = PROJECTS.filter((p) => !p.featured && !p.spotlight);
  const active = PROJECTS.find((p) => p.id === activeId) || null;

  useEffect(() => {
    if (!active) return;

    lastFocused.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      if (lastFocused.current && lastFocused.current.focus) {
        lastFocused.current.focus();
      }
    };
  }, [active]);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="05"
            title="Featured projects"
            kicker="Selected work"
          />
        </Reveal>

        {featured && (
          <Reveal className="featured">
            <div className="featured__media">
              <ProjectMedia project={featured} eager />
              <span className="featured__flag mono">Featured</span>
            </div>
            <div className="featured__body">
              <div className="projects__head">
                <h3>{featured.name}</h3>
                <span className={`badge ${statusClass(featured.status)}`}>
                  {featured.status}
                </span>
              </div>
              <p className="project__subtitle">{featured.subtitle}</p>
              <p className="project__summary">{featured.summary}</p>
              <StackList stack={featured.stack} limit={6} />
              <div className="project__actions">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => setActiveId(featured.id)}
                >
                  Read case study
                  <span aria-hidden="true">→</span>
                </button>
                {featured.links.github && (
                  <a
                    className="btn btn--ghost"
                    href={featured.links.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        )}

        {spotlight && (
          <Reveal className="spotlight">
            <div className="spotlight__media">
              <ProjectMedia project={spotlight} eager />
              <span className="spotlight__live">
                <span className="status-dot" aria-hidden="true" />
                Live demo
              </span>
              <span className="spotlight__scan" aria-hidden="true" />
            </div>

            <div className="spotlight__body">
              <span className="spotlight__kicker mono">
                Interactive · Browser game
              </span>
              <h3>{spotlight.name}</h3>
              <p className="project__subtitle">{spotlight.subtitle}</p>
              <p className="project__summary">{spotlight.summary}</p>
              <StackList stack={spotlight.stack} limit={6} />

              <div className="project__actions">
                <a
                  className="btn btn--play"
                  href={spotlight.links.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Play game
                  <span aria-hidden="true">↗</span>
                </a>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setActiveId(spotlight.id)}
                >
                  Case study
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </Reveal>
        )}

        <div className="projects__grid">
          {others.map((project, i) => (
            <Reveal
              as="article"
              className="project-card"
              key={project.id}
              delay={(i % 3) * 70}
            >
              <div className="project-card__media">
                <ProjectMedia project={project} />
                <span
                  className={`badge project-card__status ${statusClass(
                    project.status
                  )}`}
                >
                  {project.status}
                </span>
              </div>
              <div className="project-card__body">
                <h3>{project.name}</h3>
                <p className="project-card__subtitle">{project.subtitle}</p>
                <p className="project-card__summary">{project.summary}</p>
                {project.stack.some((tech) => TECH_LOGOS[tech]) && (
                  <ul className="project-card__stack" aria-label="Tech stack">
                    {project.stack
                      .filter((tech) => TECH_LOGOS[tech])
                      .slice(0, 5)
                      .map((tech) => (
                        <li key={tech} title={tech}>
                          <TechLogo name={tech} />
                          <span className="sr-only">{tech}</span>
                        </li>
                      ))}
                  </ul>
                )}
                <div className="project-card__foot">
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setActiveId(project.id)}
                  >
                    Case study <span aria-hidden="true">→</span>
                  </button>
                  {project.links.github && (
                    <a
                      className="text-link"
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.links.live && (
                    <a
                      className="text-link"
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-title"
          onClick={() => setActiveId(null)}
        >
          <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
            <button
              ref={closeRef}
              type="button"
              className="modal__close"
              onClick={() => setActiveId(null)}
              aria-label="Close case study"
            >
              ✕
            </button>

            <div className="modal__media">
              <ProjectMedia project={active} eager />
            </div>

            <div className="modal__content">
              <span className="mono">{active.subtitle}</span>
              <h3 id="case-title">{active.name}</h3>
              <p className="modal__summary">{active.summary}</p>

              <div className="modal__grid">
                <div>
                  <h4>Problem</h4>
                  <p>{active.problem}</p>
                </div>
                <div>
                  <h4>Solution</h4>
                  <p>{active.solution}</p>
                </div>
              </div>

              <div className="modal__block">
                <h4>My contribution</h4>
                <p>{active.contribution}</p>
              </div>

              <div className="modal__block">
                <h4>Architecture</h4>
                <ol className="arch-list">
                  {active.architecture.map((step, idx) => (
                    <li key={step}>
                      <span className="arch-list__num">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="modal__block">
                <h4>Stack</h4>
                <ul className="chip-row">
                  {active.stack.map((tech) => (
                    <li key={tech} className="chip chip--logo">
                      <TechLogo name={tech} />
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal__actions">
                {active.links.live && (
                  <a
                    className="btn btn--play"
                    href={active.links.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {active.id === "handcricket" ? "Play game" : "Open live app"}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {active.links.github && (
                  <a
                    className="btn btn--primary"
                    href={active.links.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on GitHub
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {!active.links.github && !active.links.live && (
                  <p className="modal__note">
                    Source available on request — reach out via the contact
                    section.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
