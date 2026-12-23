import { useEffect, useState } from 'react'
import { Lab } from './Lab'
import { About, Chrome, Contact, CvButton, Footer, Marquee, Skills, StatIcon, TerminalWindow } from './Extras'
import { about, nav, profile, projects } from './data'

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('work')
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const ids = nav.map((item) => item.id)
    const observers = ids.map((id) => {
      const el = document.getElementById(id)
      if (!el) return null
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { rootMargin: '-40% 0px -50% 0px' },
      )
      observer.observe(el)
      return observer
    })
    return () => observers.forEach((observer) => observer?.disconnect())
  }, [])

  function copyEmail() {
    void navigator.clipboard.writeText(profile.email).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    })
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const message = String(data.get('message') ?? '')
    const subject = encodeURIComponent(`Portfolio note from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <>
      <Chrome />
      <header className="site-nav">
        <a className="mark" href="#top">
          <span>B</span>
          {profile.name}
        </a>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">
          Let’s talk
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <p className="eyebrow">
              <span className="dot" aria-hidden="true" />
              {profile.availability}
            </p>
            <h1>Work that holds up in the real world.</h1>
            <p className="lede">
              I am {profile.name}, a {profile.role} in{' '}
              {profile.location}. I build interfaces, tools, and systems with
              care — then keep sanding until they feel obvious.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#work">
                See selected work
              </a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <CvButton />
            </div>
          </div>
          <aside className="hero-aside" aria-label="Quick facts">
            <img
              src="/profile.jpg"
              alt={profile.name}
              style={{
                width: '110px',
                height: '110px',
                objectFit: 'cover',
                borderRadius: '50%',
                display: 'block',
                margin: '0 auto 25px'
              }}
            />

            <dl>
              <div className="stat">
                <StatIcon k="pin" />
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div className="stat">
                <StatIcon k="cap" />
                <dt>Studies</dt>
                <dd>{profile.school}</dd>
              </div>
              <div className="stat">
                <StatIcon k="laptop" />
                <dt>Focus</dt>
                <dd>Full-stack &amp; networks</dd>
              </div>
              <div className="stat">
                <StatIcon k="bolt" />
                <dt>Status</dt>
                <dd>{profile.availability}</dd>
              </div>
              <a className="stat" href={profile.tryhackme} target="_blank" rel="noreferrer">
                <StatIcon k="shield" />
                <dt>TryHackMe</dt>
                <dd>w1ggleong</dd>
              </a>
            </dl>
          </aside>
        </section>

        <Marquee />
        <TerminalWindow />

        <section className="section" id="work">
          <div className="section-head">
            <p className="kicker">01 — Selected work</p>
            <h2>Projects I am proud to show.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <a className="project" href={project.href} key={project.title}>
                <span className="year">{project.year}</span>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.blurb}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        <About text={about} />

        <Skills />

        <Lab />

        <Contact copied={copied} sent={sent} copyEmail={copyEmail} onSubmit={onSubmit} />
      </main>

      <Footer />
    </>
  )
}

// CI/CD pipeline test
