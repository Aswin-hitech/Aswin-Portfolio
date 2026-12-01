import { useState } from "react";
import Reveal from "../ui/Reveal";
import { PROFILE, SOCIALS } from "../../data/content";

function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name || "someone"}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${
        form.email ? ` (${form.email})` : ""
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section contact">
      <div className="container contact__inner">
        <Reveal className="contact__copy">
          <span className="contact__kicker mono">10 — Contact</span>
          <h2 className="contact__headline">
            Let&apos;s build something <em>intelligent</em>.
          </h2>
          <p className="contact__lead">
            Open to internships, full-time roles and collaborations on AI,
            agentic systems and product engineering. If you&apos;re building
            something ambitious, I&apos;d like to hear about it.
          </p>

          <div className="contact__email-row">
            <a className="contact__email" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
            <button type="button" className="copy-btn" onClick={handleCopy}>
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>

          <div className="contact__links">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
              >
                {social.logo && (
                  <img
                    className="contact__link-logo"
                    src={social.logo}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                {social.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
            <a href={PROFILE.resume} target="_blank" rel="noreferrer">
              Résumé
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <p className="contact__status">
            <span className="status-dot" aria-hidden="true" />
            {PROFILE.status}
          </p>
        </Reveal>

        <Reveal className="contact__form-wrap" delay={120}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                value={form.message}
                onChange={handleChange}
                placeholder="What are you working on?"
                required
              />
            </div>

            <button className="btn btn--primary btn--block" type="submit">
              Send message
              <span aria-hidden="true">↗</span>
            </button>

            <p className="contact-form__note mono">
              Opens your email client. Nothing is stored.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
