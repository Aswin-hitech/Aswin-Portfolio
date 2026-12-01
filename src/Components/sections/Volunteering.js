import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { VOLUNTEERING, GALLERY } from "../../data/content";

function Volunteering() {
  return (
    <section id="leadership" className="section leadership">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="08"
            title="Volunteering & leadership"
            kicker="Giving the knowledge back"
          />
        </Reveal>

        <Reveal as="p" className="leadership__lead" delay={60}>
          Teaching, mentoring and building tools the community can use — the
          work that makes the rest of it worth doing.
        </Reveal>

        <div className="volunteer__grid">
          {VOLUNTEERING.map((item, i) => (
            <Reveal as="article" className="volunteer" key={item.role} delay={i * 90}>
              <div className="volunteer__media">
                <img
                  src={item.image}
                  alt={`${item.role} — ${item.org}`}
                  data-zoom
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="volunteer__body">
                <span className="badge">{item.org}</span>
                <h3>{item.role}</h3>
                <p>{item.description}</p>
                <ul className="tag-row">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {item.link && (
                  <a
                    className="text-link"
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.linkLabel || "Visit"}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="gallery">
          {GALLERY.map((src, i) => (
            <Reveal className="gallery__item" key={src} delay={i * 60}>
              <img
                src={src}
                alt="Aswin presenting and mentoring at tech events"
                data-zoom
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Volunteering;
