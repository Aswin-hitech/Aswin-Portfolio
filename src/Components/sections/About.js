import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { ABOUT_FACTS, EDUCATION } from "../../data/content";

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="02"
            title="About"
            kicker="The story so far"
          />
        </Reveal>

        <Reveal as="p" className="about__statement">
          I turn ideas into <em>intelligent systems</em> — combining machine
          learning, retrieval and clean backend engineering to solve problems
          that matter.
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__body" delay={80}>
            <p>
              I&apos;m <strong>Aswin</strong>, a final-stage B.E student
              specialising in Artificial Intelligence and Machine Learning at
              Kalaignar Karunanidhi Institute of Technology, Coimbatore. I build
              intelligent, real-world applications that bring AI, LLMs and
              full-stack development together.
            </p>
            <p>
              Over the past few years I&apos;ve shipped RAG-based systems,
              medical claim automation, railway complaint analysis,
              competitive-programming analytics and productivity platforms. My
              interests run through generative AI, computer vision, NLP,
              agentic AI and scalable backend development.
            </p>
            <p>
              I learn best by building. Hackathons, internships, technical
              sessions and self-driven projects are how I sharpen problem
              solving and software craft — with the long-term goal of engineering
              production-ready AI that holds up outside a notebook.
            </p>
          </Reveal>

          <Reveal className="about__facts" delay={160}>
            <div className="facts-card">
              <span className="mono">Quick facts</span>
              <dl>
                {ABOUT_FACTS.map((fact) => (
                  <div className="facts-card__row" key={fact.k}>
                    <dt>{fact.k}</dt>
                    <dd>{fact.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="about__edu">
          <Reveal as="h3" className="subhead">
            Education
          </Reveal>
          <ol className="timeline">
            {EDUCATION.map((item, i) => (
              <Reveal as="li" className="timeline__item" key={item.title} delay={i * 70}>
                <span className="timeline__dot" aria-hidden="true" />
                <div className="timeline__content">
                  <div className="timeline__top">
                    <h4>{item.title}</h4>
                    {item.current && (
                      <span className="badge badge--live">Current</span>
                    )}
                  </div>
                  <p className="timeline__meta">{item.meta}</p>
                  <p className="timeline__place">{item.place}</p>
                  <p className="timeline__detail">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default About;
