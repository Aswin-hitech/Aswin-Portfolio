import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { HACKATHONS } from "../../data/content";

function Achievements() {
  return (
    <section id="achievements" className="section achievements">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="07"
            title="Achievements & hackathons"
            kicker="Built under pressure"
          />
        </Reveal>

        <Reveal as="p" className="achievements__lead" delay={60}>
          Awards and finals across national and campus hackathons — the fastest
          way I know to turn an idea into a working demo and defend it.
        </Reveal>

        <div className="hack-timeline">
          {HACKATHONS.map((item, i) => (
            <Reveal as="article" className="hack" key={item.event} delay={i * 70}>
              <span className="hack__index mono" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="hack__media">
                <img
                  src={item.image}
                  alt={`${item.event} — ${item.title}`}
                  data-zoom
                  loading="lazy"
                  decoding="async"
                />
                <span className="badge hack__tag">{item.tag}</span>
              </div>

              <div className="hack__body">
                <span className="hack__event mono">{item.event}</span>
                <h3>{item.title}</h3>
                <p className="hack__org">{item.org}</p>
                <p className="hack__desc">{item.description}</p>
                {item.post && (
                  <a
                    className="text-link"
                    href={item.post}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View post <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="hack-more">
          <span className="hack-more__value">12+</span>
          <div>
            <h3>Hackathons and counting</h3>
            <p>
              From 24-hour sprints to national AI finals — each one built
              something real, with a team, against a clock.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Achievements;
