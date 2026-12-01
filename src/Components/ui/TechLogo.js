import { TECH_LOGOS } from "../../data/content";

function TechLogo({ name, className = "" }) {
  const src = TECH_LOGOS[name];
  if (!src) return null;

  return (
    <img
      className={`tech-logo ${className}`.trim()}
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
    />
  );
}

export default TechLogo;
