import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { PUBLICATIONS } from "../../data/content";

function Publications() {
  return (
    <section id="research" className="section research">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="06"
            title="Research & publications"
            kicker="Peer-facing work"
          />
        </Reveal>

        <Reveal as="p" className="research__lead" delay={60}>
          Two IEEE papers so far — one on AI-driven exam preparation, one on
          explainable medical imaging. Both were built with the same question:
          how do you make a model&apos;s output trustworthy to the person using
          it?
        </Reveal>

        <div className="pub-list">
          {PUBLICATIONS.map((pub, i) => (
            <Reveal as="article" className="pub" key={pub.title}>
              <div className="pub__media">
                <div className="pub__paper" aria-hidden="true">
                  <span className="pub__paper-venue">
                    {pub.venue} · {pub.date}
                  </span>
                  <span className="pub__paper-title">{pub.title}</span>
                  <span className="pub__paper-authors">{pub.authors}</span>
                  <span className="pub__paper-rule" />
                  <span className="pub__paper-label">Abstract</span>
                  <span className="pub__paper-abstract">{pub.summary}</span>
                  <span className="pub__paper-lines" />
                  <span className="pub__paper-foot">
                    IEEE · Manuscript {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <span className="pub__num mono">
                  06 / {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="pub__body">
                <span className="badge badge--research">{pub.kind}</span>
                <h3 className="pub__title">{pub.title}</h3>
                <p className="pub__venue">
                  {pub.venue} · {pub.date}
                </p>

                <dl className="pub__meta">
                  <div>
                    <dt>Authors</dt>
                    <dd>{pub.authors}</dd>
                  </div>
                  <div>
                    <dt>Guide</dt>
                    <dd>{pub.guide}</dd>
                  </div>
                </dl>

                <p className="pub__summary">{pub.summary}</p>

                <div className="pub__contrib">
                  <span className="mono">Contribution</span>
                  <p>{pub.contribution}</p>
                </div>

                <div className="pub__actions">
                  <a
                    className="btn btn--primary"
                    href={pub.paper}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read paper
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="text-link"
                    href={pub.post}
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn post <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Publications;
