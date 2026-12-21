import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "./components/theme-toggle";

const projects: Array<{ title: string; description: string; language: string }> = [];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="#projects">Projects</Link>
          <Link href="#about">About</Link>
        </nav>
        <Link className="wordmark" href="#home" aria-label="DevParade, home">
          <Image className="wordmark-logo" src="/logo.ico" alt="" aria-hidden="true" width={30} height={30} />
          <span>DevParade<span className="wordmark-dot">.</span></span>
        </Link>
        <div className="header-actions">
          <ThemeToggle />
          <Link className="nav-contact" href="#contact">Let’s talk <span aria-hidden="true">↗</span></Link>
        </div>
      </header>

      <section className="hero page-shell" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Developer portfolio</p>
          <h1>Ideas take shape <span>one line at a time.</span></h1>
          <p className="hero-summary">
            I build thoughtful digital experiences with strong foundations, care for the details, and a drive to solve real problems.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#projects">Explore projects <span aria-hidden="true">↓</span></Link>
            <Link className="text-link" href="#about">A little about me <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="hero-note">Frontend · Backend · Always learning</p>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="code-card">
            <div className="code-card-top"><span /><span /><span /><small>devparade.ts</small></div>
            <div className="code-lines">
              <span><i>01</i><b>const</b> idea = <em>&quot;something useful&quot;</em>;</span>
              <span><i>02</i></span>
              <span><i>03</i><b>function</b> build() {'{'}</span>
              <span><i>04</i>  learn();</span>
              <span><i>05</i>  iterate();</span>
              <span><i>06</i>  <b>return</b> <strong>goodWork</strong>;</span>
              <span><i>07</i>{'}'}</span>
              <span className="code-cursor"><i>08</i><span /></span>
            </div>
          </div>
          <div className="art-caption"><span>01 /</span> A place to build</div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="page-shell">
          <div className="section-heading">
            <div><p className="eyebrow">SELECTED WORK</p><h2>Projects<span className="wordmark-dot">.</span></h2></div>
            <p>A growing collection of ideas, experiments, and solutions taking shape here.</p>
          </div>
          {projects.length > 0 ? (
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-card-art"><span>{project.language}</span><b aria-hidden="true">↗</b></div>
                  <div className="project-card-copy"><p className="eyebrow">PROJECT</p><h3>{project.title}</h3><p>{project.description}</p></div>
                </article>
              ))}
            </div>
          ) : (
            <div className="projects-empty">
              <div className="empty-icon" aria-hidden="true">&lt;/&gt;</div>
              <div><p className="empty-kicker">IN PROGRESS</p><h3>Projects will come from GitHub.</h3><p>Once the API is connected, your selected repositories will appear here.</p></div>
              <span className="empty-index">00 — 00</span>
            </div>
          )}
        </div>
      </section>

      <section className="profile-section page-shell" id="about">
        <div className="profile-label"><span>02</span><span>A LITTLE ABOUT ME</span></div>
        <div className="profile-copy"><h2>Hello, I’m <span>Esteban Jr. Valenzuela.</span></h2><p>This portfolio brings together my work, the way I think, and the people I can build something meaningful with.</p><p className="profile-placeholder">My story and specialties will be added as the portfolio grows.</p></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="page-shell">
          <div className="contact-heading"><p className="eyebrow">HAVE AN IDEA?</p><h2>Let’s make <span>something good.</span></h2></div>
          <div className="contact-layout">
            <div className="contact-details">
              <p className="contact-intro">I’m open to professional opportunities, freelance projects, and collaborations.</p>
              <a className="email-link" href="mailto:estebanjunior1401@gmail.com">estebanjunior1401@gmail.com <span aria-hidden="true">↗</span></a>
              <div className="contact-links">
                <a href="https://wa.me/18293041401" target="_blank" rel="noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
                <a href="https://github.com/EstebanValenzuela?tab=repositories" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                <a href="https://www.linkedin.com/in/esteban-jr-valenzuela-84564b23a/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              </div>
              <div className="availability-card">
                <span className="availability-dot" />
                <div><strong>Available for opportunities</strong><p>Santo Domingo, Distrito Nacional, Dominican Republic</p><p>Contact hours: 8:00 AM–10:00 PM (GMT−4)</p></div>
              </div>
            </div>

            <form className="contact-form" aria-label="Contact form">
              <p className="form-title">Send a message</p>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Name" />
              <label htmlFor="contact-email">Your email</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={4} placeholder="Tell me what you have in mind" />
              <button type="button" className="button button-primary form-submit" disabled>Contact form coming soon</button>
              <p className="form-note">Message delivery will be enabled after the email service is connected.</p>
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer page-shell"><Link className="wordmark footer-wordmark" href="#home"><Image className="wordmark-logo" src="/logo.ico" alt="" aria-hidden="true" width={30} height={30} /><span>DevParade<span className="wordmark-dot">.</span></span></Link><p>Made with intention and plenty of iteration.</p><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}

