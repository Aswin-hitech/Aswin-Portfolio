import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { EXPERIENCE } from "../../data/content";

function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="03"
            title="Experience"
            kicker="Internship, speaking & research"
          />
        </Reveal>

        <div className="experience__layout">
          <Reveal className="experience__intro">
            <p className="lead">
              Industry work, international talks and research — the practice
              that keeps the engineering honest.
            </p>
            <p>
              Each engagement forced a clearer explanation of what I build and
              why it matters, and sharpened how I turn raw material — data,
              models, ideas — into something people can use.
            </p>
            <div className="experience__note mono">Selected engagements</div>
          </Reveal>

          <ol className="exp-timeline">
            {EXPERIENCE.map((item, i) => (
              <Reveal
                as="li"
                className={`exp-item ${
                  item.type === "Internship" ? "exp-item--role" : ""
                }`}
                key={item.role}
                delay={i * 90}
              >
                <span className="exp-item__dot" aria-hidden="true" />
                <div className="exp-item__head">
                  <span className="badge">{item.type}</span>
                  {item.period && (
                    <span className="exp-item__period mono">{item.period}</span>
                  )}
                  <h3>{item.role}</h3>
                  <p className="exp-item__org">{item.org}</p>
                </div>

                <p className="exp-item__summary">{item.summary}</p>

                {item.bullets && (
                  <ul className="exp-item__bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                <ul className="tag-row">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                {item.links && (
                  <div className="exp-item__links">
                    {item.links.map((link) => (
                      <a
                        key={link.label}
                        className="text-link"
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {link.label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}

                {item.certificate && (
                  <figure className="exp-cert">
                    <img
                      src={item.certificate}
                      alt="Data Analytics Internship certificate — Aswin N, Ociuz Infotech Pvt. Ltd."
                      data-zoom
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption className="mono">
                      Internship certificate · click to enlarge
                    </figcaption>
                  </figure>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Experience;
