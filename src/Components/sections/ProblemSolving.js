import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { DSA_STATS, PLATFORMS } from "../../data/content";

function ProblemSolving() {
  return (
    <section id="problem-solving" className="section problem">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="09"
            title="Problem solving"
            kicker="Competitive programming"
          />
        </Reveal>

        <Reveal as="p" className="problem__lead" delay={60}>
          Algorithms are where I test my fundamentals — consistent practice
          across platforms keeps reasoning sharp and code honest.
        </Reveal>

        <div className="stats">
          {DSA_STATS.map((stat, i) => (
            <Reveal className="stat" key={stat.label} delay={i * 70}>
              <span className="stat__value">{stat.value}</span>
              <span className="stat__label">{stat.label}</span>
            </Reveal>
          ))}
        </div>

        <div className="platforms">
          {PLATFORMS.map((platform, i) => (
            <Reveal
              as="article"
              className="platform"
              key={platform.name}
              delay={(i % 2) * 80}
            >
              <div className="platform__head">
                <span
                  className="platform__logo-wrap"
                  style={{ "--platform-accent": platform.accent }}
                >
                  <img
                    className="platform__logo"
                    src={platform.logo}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <div>
                  <h3>{platform.name}</h3>
                  <p className="platform__handle">@{platform.handle}</p>
                </div>
              </div>

              <dl className="platform__metrics">
                {platform.metrics.map((metric) => (
                  <div key={metric.k}>
                    <dt>{metric.k}</dt>
                    <dd>{metric.v}</dd>
                  </div>
                ))}
              </dl>

              <a
                className="text-link"
                href={platform.url}
                target="_blank"
                rel="noreferrer"
              >
                View profile <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          ))}
        </div>

        <p className="problem__note mono">
          Stats as recorded — not live-synced.
        </p>
      </div>
    </section>
  );
}

export default ProblemSolving;
