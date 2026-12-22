import { useEffect, useState } from 'react'
import { Chrome, Connect, CvButton, Marquee, TerminalWindow } from './Extras'
import { about, nav, profile, projects, skills } from './data'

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
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div className="stat">
                <dt>Studies</dt>
                <dd>{profile.school}</dd>
              </div>
              <div className="stat">
                <dt>Focus</dt>
                <dd>Full-stack &amp; networks</dd>
              </div>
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

        <section className="section" id="about">
          <div className="section-head">
            <p className="kicker">02 — About</p>
            <h2>Curious, practical, a little obsessive.</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <aside className="panel">
              <h3>How I like to work</h3>
              <ul className="list">
                <li>Start with the user path, not the stack.</li>
                <li>Ship a thin slice, then tighten the details.</li>
                <li>Write notes so future-me is not lost.</li>
                <li>Prefer clarity over cleverness.</li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-head">
            <p className="kicker">03 — Skills</p>
            <h2>Tools I reach for daily.</h2>
          </div>
          <div className="skills-grid">
            {Object.entries(skills).map(([group, items]) => (
              <div className="skill-col" key={group}>
                <h3>{group}</h3>
                <ul className="list">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <div className="section-head">
            <p className="kicker">04 — Contact</p>
            <h2>Tell me what you are building.</h2>
          </div>
          <Connect />
          <div className="contact-grid">
            <div>
              <p className="lede" style={{ marginTop: 0 }}>
                Internships, class collaborations, or a product that needs a
                thoughtful builder — I read every note.
              </p>
              <p>
                <button className="btn btn-ghost" type="button" onClick={copyEmail}>
                  {copied ? 'Copied' : profile.email}
                </button>
              </p>
            </div>
            <form onSubmit={onSubmit}>
              <label>
                Name
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Message
                <textarea name="message" required />
              </label>
              <button className="btn btn-primary" type="submit">
                Send a note
              </button>
              {sent ? (
                <p className="form-note">Opening your mail app…</p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </footer>
    </>
  )
}

// CI/CD pipeline test
