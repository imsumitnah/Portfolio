import { useEffect, useState } from 'react'
import './App.css'

const projects = [
  {
    number: '01',
    title: 'Northstar',
    category: 'Product design',
    description: 'A focused planning platform that turns ambitious ideas into clear weekly action.',
    accent: 'coral',
  },
  {
    number: '02',
    title: 'Forma',
    category: 'Digital experience',
    description: 'An expressive storefront for independent objects, art, and considered living.',
    accent: 'blue',
  },
  {
    number: '03',
    title: 'Sonder',
    category: 'Brand identity',
    description: 'A warm, flexible identity and journal for a people-first creative studio.',
    accent: 'lime',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('work')

  useEffect(() => {
    const sections = [...document.querySelectorAll('main section[id]')]
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-35% 0px -55%', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="nav">
        <a className="brand" href="#top" aria-label="Sumit Nah — home">
          <span>SN</span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
          {['work', 'about', 'contact'].map((section) => (
            <a
              key={section}
              className={activeSection === section ? 'active' : ''}
              href={`#${section}`}
              onClick={closeMenu}
            >
              {section}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-kicker">
            <span className="status-dot" />
            Available for select projects
          </div>
          <h1 id="hero-title">
            I shape digital
            <span>ideas into <em>impact.</em></span>
          </h1>
          <div className="hero-footer">
            <p>
              Independent designer &amp; developer building thoughtful products,
              brands, and experiences.
            </p>
            <a className="circle-link" href="#work" aria-label="Explore selected work">
              <span>Explore</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <p>Selected work</p>
            <h2 id="work-title">Recent projects</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <a href="#contact" aria-label={`View ${project.title} project`}>
                  <div className={`project-art ${project.accent}`}>
                    <div className="art-grid" />
                    <div className="art-orb" />
                    <span className="project-number">{project.number}</span>
                    <span className="view-mark" aria-hidden="true">↗</span>
                  </div>
                  <div className="project-meta">
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                    </div>
                    <span>{project.category}</span>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-heading">
            <p>About</p>
            <h2 id="about-title">Design with purpose.<br />Build with care.</h2>
          </div>
          <div className="about-copy">
            <p className="lead">
              I’m Sumit, a multidisciplinary creative focused on making complex
              things feel simple, human, and memorable.
            </p>
            <p>
              Over the past several years, I’ve partnered with founders and teams
              to turn early ideas into products people genuinely enjoy using.
              My approach combines clear strategy, expressive visual language,
              and robust engineering.
            </p>
            <a className="text-link" href="#contact">More about me <span>↗</span></a>
          </div>
          <dl className="stats">
            <div><dt>8+</dt><dd>Years of experience</dd></div>
            <div><dt>42</dt><dd>Projects shipped</dd></div>
            <div><dt>11</dt><dd>Design awards</dd></div>
          </dl>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <p>Have a project in mind?</p>
          <h2 id="contact-title">Let’s make it happen.</h2>
          <a className="contact-link" href="mailto:hello@sumitnah.com">
            hello@sumitnah.com <span>↗</span>
          </a>
        </section>
      </main>

      <footer>
        <p>© 2026 Sumit Nah</p>
        <div>
          <a href="https://github.com/imsumitnah" target="_blank" rel="noreferrer">GitHub</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
