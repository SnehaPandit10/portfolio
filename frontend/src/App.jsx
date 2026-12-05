import { useState, useEffect } from "react";
import "./App.css";

// const API_URL = "http://localhost:5001/api/profile";
const API_URL = "https://portfolio-md2a.onrender.com/api/profile";

function getLinks(hobby) {
  const value = hobby?.links ?? hobby?.link ?? [];
  if (Array.isArray(value)) {
    return value.map((item) => (typeof item === "string" ? { url: item } : item));
  }
  if (typeof value === "string") return [{ url: value }];
  return value?.url ? [value] : [];
}

function App() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((r) => {
        if (!r.ok) throw new Error("Unable to load profile");
        return r.json();
      })
      .then(setProfile)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader" />
        <p>Loading portfolio...</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="loading-screen">
        <p>{error || "Something went wrong while loading the portfolio."}</p>
      </div>
    );
  }

  const {
    name = "Sneha Pandit",
    profession = "Software Developer | Dancer",
    intro = "",
    currently = "",
    skills = [],
    projects = [],
    hobbies = [],
    linkedin,
    instagram,
    github,
  } = profile;

  const first = name.split(" ")[0];
  const rest = name.split(" ").slice(1).join(" ");

  return (
    <main>
      <div className="ambient ambient-green" />
      <div className="ambient ambient-blue" />
      <div className="ambient ambient-mint" />

      <div className="layout">
        {/* Sidebar profile */}
        <aside className="sidebar">
          <div className="profile-card glass">
            <div className="profile-photo">
              <img src="/photo.jpg" alt={name} />
            </div>
            <div className="availability-pill">
              <span className="status-dot" />
              Open to opportunities
            </div>
            <h1>{first} <span className="gradient-text">{rest}</span></h1>
            <p className="profile-role">{profession}</p>

            <nav className="side-nav">
              <a href="#home">About</a>
              <a href="#work">Work</a>
              <a href="#hobbies">Hobbies</a>
              <a href="#contact">Contact</a>
            </nav>

            <div className="social-links">
              {github && <a href={github} target="_blank" rel="noreferrer">GitHub</a>}
              {linkedin && <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
              {instagram && <a href={instagram} target="_blank" rel="noreferrer">Instagram</a>}
            </div>
          </div>
        </aside>

        {/* Content */}
        <div className="content">
          {/* Bento intro */}
          <section id="home" className="bento">
            <div className="bento-intro glass">
              <h2>Hi, I'm {first}. I build things for the web and move to music.</h2>
              <p>{intro}</p>
              <div className="hero-actions">
                <a href="#work" className="primary-button">See my work</a>
                <a href="#contact" className="secondary-button">Get in touch</a>
              </div>
            </div>

            {currently && (
              <div className="bento-currently glass">
                <span className="small-label">Currently</span>
                <p>{currently}</p>
              </div>
            )}

            <div className="bento-stat glass">
              <strong>{projects.length}</strong>
              <span>Projects</span>
            </div>
            <div className="bento-stat glass">
              <strong>{skills.length}</strong>
              <span>Skills</span>
            </div>
          </section>

          {/* Skills */}
          {skills.length > 0 && (
            <section className="block">
              <div className="section-heading">
                <h2>My <span className="gradient-text">toolkit</span></h2>
              </div>
              <div className="skills-grid">
                {skills.map((skill, i) => (
                  <div className="skill-card glass" key={i}>
                    {typeof skill === "string" ? skill : skill.name}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          <section id="work" className="block">
            <div className="section-heading">
              <h2>Selected <span className="gradient-text">work</span></h2>
              <p>Ideas turned into projects, experiments and experiences.</p>
            </div>

            <div className="projects-list">
              {projects.map((project, i) => (
                <article className="project-row glass" key={i}>
                  <div className="project-main">
                    <span className="project-status">
                      <span className="status-dot" />
                      {project.status || "Completed"}
                    </span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <div className="project-side">
                    <div className="tech-list">
                      {(project.tech || []).map((t, k) => (
                        <span className="tech-tag" key={k}>{t}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Hobbies */}
          <section id="hobbies" className="block">
            <div className="section-heading">
              <h2>Things I <span className="gradient-text">love</span></h2>
              <p>A little glimpse into what keeps me inspired.</p>
            </div>
            <div className="hobbies-grid">
              {hobbies.map((hobby, i) => {
                const title = typeof hobby === "string" ? hobby : hobby.name;
                const links = typeof hobby === "string" ? [] : getLinks(hobby);
                return (
                  <article className="hobby-card glass" key={i}>
                    <h3>{title}</h3>
                    {links.length > 0 && (
                      <a href={links[0].url} target="_blank" rel="noreferrer" aria-label={`Explore ${title}`}>↗</a>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="block">
            <div className="contact-card glass">
              <h2>Let's create something <span className="gradient-text">great.</span></h2>
              <p>Whether it's an opportunity, an idea or just a conversation, I'd love to hear from you.</p>
              <div className="contact-actions">
                {linkedin && <a href={linkedin} target="_blank" rel="noreferrer" className="primary-button">Connect on LinkedIn</a>}
                {instagram && <a href={instagram} target="_blank" rel="noreferrer" className="secondary-button">Instagram</a>}
              </div>
            </div>
          </section>

          <footer className="footer">
            <p>Designed & built with curiosity.</p>
            <a href="#home">Back to top ↑</a>
          </footer>
        </div>
      </div>
    </main>
  );
}

export default App;