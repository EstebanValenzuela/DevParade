import Link from "next/link";

const projects: Array<{ title: string; description: string; language: string }> = [];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="wordmark" href="#inicio" aria-label="DevParade, inicio">
          <span className="wordmark-mark" aria-hidden="true">D</span>
          <span>DevParade<span className="wordmark-dot">.</span></span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <Link href="#proyectos">Proyectos</Link>
          <Link href="#perfil">Perfil</Link>
          <Link className="nav-contact" href="#contacto">Hablemos <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>

      <section className="hero page-shell" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Portafolio de desarrollador</p>
          <h1>Ideas que toman forma <span>línea a línea.</span></h1>
          <p className="hero-summary">
            Creo experiencias digitales con atención al detalle, buenas bases técnicas y ganas de resolver problemas reales.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#proyectos">Explorar proyectos <span aria-hidden="true">↓</span></Link>
            <Link className="text-link" href="#perfil">Conóceme <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="hero-note">Frontend · Backend · Curiosidad constante</p>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="code-card">
            <div className="code-card-top"><span /><span /><span /><small>devparade.ts</small></div>
            <div className="code-lines" aria-hidden="true">
              <span><i>01</i><b>const</b> idea = <em>&quot;algo útil&quot;</em>;</span>
              <span><i>02</i></span>
              <span><i>03</i><b>function</b> construir() {'{'}</span>
              <span><i>04</i>  aprender();</span>
              <span><i>05</i>  iterar();</span>
              <span><i>06</i>  <b>return</b> <strong>resultado</strong>;</span>
              <span><i>07</i>{'}'}</span>
              <span className="code-cursor"><i>08</i><span /></span>
            </div>
          </div>
          <div className="art-caption"><span>01 /</span> Un espacio para construir</div>
        </div>
      </section>

      <section className="projects-section" id="proyectos">
        <div className="page-shell">
          <div className="section-heading">
            <div><p className="eyebrow">TRABAJO SELECCIONADO</p><h2>Proyectos<span className="wordmark-dot">.</span></h2></div>
            <p>Una colección de ideas, experimentos y soluciones que irán tomando forma aquí.</p>
          </div>
          {projects.length > 0 ? (
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-card-art"><span>{project.language}</span><b aria-hidden="true">↗</b></div>
                  <div className="project-card-copy"><p className="eyebrow">PROYECTO</p><h3>{project.title}</h3><p>{project.description}</p></div>
                </article>
              ))}
            </div>
          ) : (
            <div className="projects-empty">
              <div className="empty-icon" aria-hidden="true">&lt;/&gt;</div>
              <div><p className="empty-kicker">EN CONSTRUCCIÓN</p><h3>Los proyectos vienen desde GitHub.</h3><p>Cuando conectemos la API, aquí aparecerán tus repositorios seleccionados.</p></div>
              <span className="empty-index">00 — 00</span>
            </div>
          )}
        </div>
      </section>

      <section className="profile-section page-shell" id="perfil">
        <div className="profile-label"><span>02</span><span>UN POCO SOBRE MÍ</span></div>
        <div className="profile-copy"><h2>Hola, soy <span>tu próximo colaborador.</span></h2><p>Este portafolio será el punto de encuentro entre mi trabajo, mi forma de pensar y las personas con quienes puedo crear algo valioso.</p><p className="profile-placeholder">Tu nombre, historia y especialidades se agregan en la siguiente etapa.</p></div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="page-shell contact-inner">
          <div><p className="eyebrow">¿TIENES UNA IDEA?</p><h2>Hagamos que<br /><span>pase algo bueno.</span></h2></div>
          <div className="contact-side"><p>Aquí añadiremos tu correo y tus perfiles profesionales para que puedan contactarte.</p><span className="contact-placeholder">Enlaces de contacto · Próximamente</span></div>
        </div>
      </section>

      <footer className="site-footer page-shell"><Link className="wordmark footer-wordmark" href="#inicio"><span className="wordmark-mark" aria-hidden="true">D</span><span>DevParade<span className="wordmark-dot">.</span></span></Link><p>Hecho con intención y muchas iteraciones.</p><a href="#inicio">Volver arriba ↑</a></footer>
    </main>
  );
}


