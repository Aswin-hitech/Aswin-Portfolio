import { useEffect, useRef, useState } from "react";
import Navbar from "./Components/layout/Navbar";
import Footer from "./Components/layout/Footer";
import Hero from "./Components/sections/Hero";
import About from "./Components/sections/About";
import Experience from "./Components/sections/Experience";
import Skills from "./Components/sections/Skills";
import Projects from "./Components/sections/Projects";
import Publications from "./Components/sections/Publications";
import Achievements from "./Components/sections/Achievements";
import Volunteering from "./Components/sections/Volunteering";
import ProblemSolving from "./Components/sections/ProblemSolving";
import Contact from "./Components/sections/Contact";
import LightboxProvider from "./Components/ui/Lightbox";
import "./styles/portfolio.css";

const THEME_KEY = "portfolio-theme";

const LEGACY_SECTIONS = {
  "/home": "home",
  "/about": "about",
  "/projects": "projects",
  "/skills": "arsenal",
  "/achievements": "achievements",
  "/leadership": "leadership",
  "/platforms": "problem-solving",
  "/contact": "contact",
};

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (ref.current) {
        ref.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div className="scroll-progress" ref={ref} aria-hidden="true" />;
}

function Portfolio({ theme }) {
  useEffect(() => {
    const legacy = LEGACY_SECTIONS[window.location.pathname];
    const fromHash = window.location.hash.replace("#", "");
    const target = legacy || fromHash;

    if (!target) return;

    const el = document.getElementById(target);
    if (el) el.scrollIntoView({ behavior: "auto", block: "start" });
    if (legacy) window.history.replaceState(null, "", `/#${target}`);
  }, []);

  return (
    <main id="main">
      <Hero theme={theme} />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Publications />
      <Achievements />
      <Volunteering />
      <ProblemSolving />
      <Contact />
    </main>
  );
}

function App() {
  const [theme, setTheme] = useState(readStoredTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage unavailable — theme still applies for this session */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#04060B" : "#FFFFFF");
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <LightboxProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Portfolio theme={theme} />
      <Footer />
    </LightboxProvider>
  );
}

export default App;
