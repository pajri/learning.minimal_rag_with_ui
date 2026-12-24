import { navigation, profileCopy, projects } from "../data/portfolio.mjs";

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header" id="top">
        <a className="wordmark" href="#top" aria-label="Portfolio home">
          <span className="wordmark-mark">P.</span>
          <span>Portfolio / 2026</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <a className="header-link" href="#contact">Let&apos;s connect <span aria-hidden="true">↗</span></a>
      </header>

      <div id="main-content">
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />{profileCopy.eyebrow}</p>
            <h1 id="hero-title">{profileCopy.title}</h1>
            <p className="hero-intro">{profileCopy.intro}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore selected work <span aria-hidden="true">↘</span></a>
              <a className="text-link" href="#about">A little about me <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit-core"><span>R</span></div>
            <span className="orbit-label orbit-label-top">RETRIEVE</span>
            <span className="orbit-label orbit-label-bottom">REFINE · RESPOND</span>
            <span className="orbit-index">01 — 03</span>
          </div>
          <div className="hero-footnote">
            <span>Currently shaping the portfolio</span>
            <a href="#work">See the project <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="intro-section section-wrap" id="about" aria-labelledby="about-title">
          <p className="section-kicker"><span>01</span> / A short introduction</p>
          <div className="intro-grid">
            <h2 id="about-title">Good work starts with <em>good questions.</em></h2>
            <div className="intro-body">
              <p>{profileCopy.about}</p>
              <p className="muted-note">Personalize this section with a short summary from your CV.</p>
            </div>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="section-kicker"><span>02</span> / Selected work</p>
                <h2 id="work-title">Projects with a point of view.</h2>
              </div>
              <p className="heading-note">A small selection. More detail can be added as the portfolio takes shape.</p>
            </div>

            <div className="project-list">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-topline">
                    <span className="project-number">{project.number}</span>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <div className="project-content">
                    <div>
                      <p className="project-status"><span />{project.status}</p>
                      <h3>{project.title}</h3>
                      <p className="project-description">{project.description}</p>
                    </div>
                    <div className="project-side">
                      <div className="project-graphic" aria-hidden="true">
                        <span className="graphic-ring ring-a" />
                        <span className="graphic-ring ring-b" />
                        <span className="graphic-node node-a" />
                        <span className="graphic-node node-b" />
                        <span className="graphic-node node-c" />
                        <span className="graphic-center">RAG</span>
                      </div>
                      <div className="tag-list" aria-label="Technologies">
                        {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                      </div>
                    </div>
                  </div>
                  <div className="project-bottomline">
                    <span>Case study details can be added here</span>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="cv-section section-wrap" id="cv" aria-labelledby="cv-title">
          <p className="section-kicker"><span>03</span> / Experience</p>
          <div className="cv-grid">
            <div>
              <h2 id="cv-title">The path so far.</h2>
              <p className="cv-note">Add roles, education, and milestones from your CV here.</p>
            </div>
            <div className="cv-placeholder">
              <span className="placeholder-mark" aria-hidden="true">+</span>
              <p>Your experience timeline</p>
              <span>Role · Organization · Dates</span>
            </div>
          </div>
        </section>

        <footer className="site-footer section-wrap" id="contact">
          <div>
            <p className="section-kicker"><span>04</span> / Next conversation</p>
            <h2>Have a question about the work?</h2>
            <p className="footer-copy">The portfolio assistant is the next step. Contact details can be added here.</p>
          </div>
          <a className="footer-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
          <div className="footer-bottom">
            <span>Portfolio / 2026</span>
            <span>Built with care, one section at a time.</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
