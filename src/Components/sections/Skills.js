import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import TechLogo from "../ui/TechLogo";
import { SKILL_GROUPS } from "../../data/content";

function Skills() {
  return (
    <section id="arsenal" className="section arsenal">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="04"
            title="Technical Skills"
            kicker="Tools of the trade"
          />
        </Reveal>

        <Reveal as="p" className="arsenal__lead" delay={60}>
          A working stack shaped by shipped projects — models, retrieval,
          backends and the interfaces that tie them together.
        </Reveal>

        <div className="arsenal__grid">
          {SKILL_GROUPS.map((group, i) => (
            <Reveal className="skill-card" key={group.id} delay={(i % 3) * 80}>
              <div className="skill-card__top">
                <span className="skill-card__num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{group.title}</h3>
              </div>
              <p className="skill-card__blurb">{group.blurb}</p>
              <ul className="chip-row">
                {group.items.map((item) => (
                  <li key={item} className="chip chip--logo">
                    <TechLogo name={item} />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
