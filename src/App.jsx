import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import Name from "./Name.jsx";
import {
  certifications,
  experience,
  featured,
  profile,
  projects,
  skills,
} from "./data.js";

const THEME_COLORS = { light: "#2141dd", dark: "#11163c" };

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLORS[theme]);
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }
  };

  return [theme, toggle];
}

function External({ href, children, className }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function List({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const isNight = theme === "dark";

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="hero" id="top">
        <nav className="nav band" aria-label="Main">
          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
          <button
            type="button"
            className="theme-switch"
            aria-pressed={isNight}
            onClick={toggleTheme}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
            </svg>
            <span>Night</span>
          </button>
        </nav>

        <div className="hero-text band">
          <Name>{profile.name}</Name>
          <div className="intro">
            <p>
              SAP ABAP consultant at PwC South East Asia Consulting. I also
              build web and mobile apps with React, React Native and Node.js.
            </p>
            <div className="actions">
              <a className="button" href="#projects">
                See projects
              </a>
              <a className="button quiet" href={`mailto:${profile.email}`}>
                Email me
              </a>
            </div>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="band about" id="about">
          <div>
            <h2>What I do now</h2>
            <p className="lead">
              I develop custom ABAP on SAP S/4HANA implementation and support
              projects, working closely with functional consultants from the
              first requirement to the final transport.
            </p>
          </div>
          <div>
            <h3>SAP certifications</h3>
            <ul className="certs">
              {certifications.map((cert) => (
                <li key={cert.name}>
                  <strong>{cert.name}</strong>
                  <span>{cert.date}</span>
                </li>
              ))}
            </ul>
            <External className="text-link" href={profile.linkedin}>
              All certifications on LinkedIn
            </External>
          </div>
        </section>

        <section className="band ruled" id="experience">
          <h2>Experience and education</h2>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.role} className={job.current ? "current" : undefined}>
                <p className="dates">{job.dates}</p>
                <div>
                  <h3>{job.role}</h3>
                  <p className="place">
                    {job.place}, {job.type}
                  </p>
                </div>
                {job.points.length > 0 && <List items={job.points} />}
              </li>
            ))}
          </ol>
        </section>

        <section className="band feature" id="projects">
          <div className="feature-text">
            <p className="kind">Featured project</p>
            <h2>{featured.title}</h2>
            <p className="lead">{featured.summary}</p>
            <ul className="facts">
              {featured.facts.map((fact) => (
                <li key={fact.label}>
                  <strong>{fact.value}</strong> {fact.label}
                </li>
              ))}
            </ul>
            <div className="actions">
              <External className="button" href={featured.live}>
                Open the live app
              </External>
            </div>
            <p className="stack">
              {featured.year}. {featured.stack}
            </p>
          </div>
          <External className="shot" href={featured.live}>
            <img
              src={featured.image}
              alt={featured.imageAlt}
              width="1600"
              height="1000"
              loading="lazy"
            />
          </External>
        </section>

        <section className="band">
          <h2>More projects</h2>
          <ul className="projects">
            {projects.map((project) => (
              <li key={project.title}>
                <div className="project-line">
                  <h3>{project.title}</h3>
                  <span className="year">{project.year}</span>
                </div>
                <p>{project.text}</p>
                <p className="stack">{project.stack}</p>
                <p className="links">
                  {!project.code && !project.live && (
                    <span className="private">Private repository</span>
                  )}
                  {project.live && (
                    <External className="text-link" href={project.live}>
                      Live demo
                      <span className="sr"> of {project.title}</span>
                    </External>
                  )}
                  {project.code && (
                    <External className="text-link" href={project.code}>
                      Code
                      <span className="sr"> for {project.title}</span>
                    </External>
                  )}
                </p>
              </li>
            ))}
          </ul>
          <External
            className="text-link all-repos"
            href={`${profile.github}?tab=repositories`}
          >
            All public repositories on GitHub
          </External>
        </section>

        <section className="band ruled" id="skills">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map((skill) => (
              <div key={skill.group}>
                <dt>{skill.group}</dt>
                <dd>{skill.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="contact" id="contact">
        <div className="band">
          <h2>Let’s talk</h2>
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="actions">
            <a className="button quiet" href={`tel:${profile.phone}`}>
              Call {profile.phoneLabel}
            </a>
            <External className="button quiet" href={profile.linkedin}>
              LinkedIn
            </External>
            <External className="button quiet" href={profile.github}>
              GitHub
            </External>
          </div>
          <p className="fine">
            {profile.name}, Yogyakarta, Indonesia. <a href="#top">Back to top</a>
          </p>
        </div>
      </footer>
      <Analytics />
    </>
  );
}
