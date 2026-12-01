import { useEffect, useRef } from "react";
import { PROFILE, HERO_STATS } from "../../data/content";

function Hero({ theme }) {
  const heroRef = useRef(null);
  const banner = theme === "light" ? PROFILE.bannerLight : PROFILE.bannerDark;

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;

    let raf = 0;

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--px", x.toFixed(3));
        el.style.setProperty("--py", y.toFixed(3));
      });
    };

    const onLeave = () => {
      if (raf) cancelAnimationFrame(raf);
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="home" className="hero" aria-labelledby="hero-name" ref={heroRef}>
      <img
        className="hero__banner hero__banner--bg"
        src={banner}
        alt="Aswin N — AI Engineer banner portrait"
        data-zoom
        loading="eager"
        fetchPriority="high"
      />
      <div className="hero__scrim" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__sweep" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p
            className="hero__eyebrow hero-enter"
            style={{ animationDelay: "120ms" }}
          >
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            HELLO, I&apos;M ASWIN
          </p>

          <h1 className="hero__name" id="hero-name">
            <span className="word">
              <span className="word__inner" style={{ animationDelay: "240ms" }}>
                ASWIN
              </span>
            </span>{" "}
            <span className="word">
              <span
                className="word__inner word__inner--accent"
                style={{ animationDelay: "360ms" }}
              >
                N
              </span>
            </span>
          </h1>

          <div
            className="hero__identity hero-enter"
            style={{ animationDelay: "560ms" }}
          >
            <span className="hero__role">{PROFILE.role}</span>
            <span className="hero__divider" aria-hidden="true" />
            <span className="hero__tagline">{PROFILE.tagline}</span>
          </div>

          <p
            className="hero__intro hero-enter"
            style={{ animationDelay: "680ms" }}
          >
            {PROFILE.intro}
          </p>

          <div
            className="hero__cta hero-enter"
            style={{ animationDelay: "800ms" }}
          >
            <a className="btn btn--primary" href="#projects">
              Explore projects
              <span aria-hidden="true">↗</span>
            </a>
            <a
              className="btn btn--ghost"
              href={PROFILE.resume}
              target="_blank"
              rel="noreferrer"
            >
              Download résumé
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div
            className="hero__stats hero-enter"
            style={{ animationDelay: "900ms" }}
          >
            {HERO_STATS.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <span className="hero-stat__value">{stat.value}</span>
                <span className="hero-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div
            className="hero__meta hero-enter"
            style={{ animationDelay: "1000ms" }}
          >
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.status}
            </span>
            <span className="hero__meta-sep" aria-hidden="true" />
            <span className="hero__meta-loc">{PROFILE.location}</span>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to about">
        <span className="scroll-cue__label">Scroll</span>
        <span className="scroll-cue__line" aria-hidden="true" />
      </a>
    </section>
  );
}

export default Hero;
