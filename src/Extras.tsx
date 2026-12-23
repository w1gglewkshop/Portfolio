import { useEffect, useRef, useState } from 'react'
import { nav, profile, skills } from './data'
import { ICONS } from './icons'

type Key = keyof typeof ICONS
export const Icon = ({ k }: { k: Key }) => (
  <svg viewBox={ICONS[k].vb} aria-hidden="true">
    <path d={ICONS[k].d} />
  </svg>
)

const T: Record<string, [Key, string]> = {
  TypeScript: ['typescript', '#3b8eea'], JavaScript: ['javascript', '#f7df1e'], Python: ['python', '#ffd43b'],
  C: ['c', '#5c8dbc'], SQL: ['sql', '#19e3c1'], React: ['react', '#61dafb'], Vite: ['vite', '#a78bfa'],
  HTML: ['html', '#ff6a3d'], CSS: ['css', '#33a9dc'], Linux: ['linux', '#fcc624'], Docker: ['docker', '#2496ed'],
  Git: ['git', '#f05032'], Networking: ['network', '#3aa0ff'], Cryptography: ['crypto', '#8b6bff'],
  'Network security': ['shield', '#19e3c1'], 'TryHackMe labs': ['tryhackme', '#ff4d4d'],
}
const pad = (n: number) => String(n).padStart(2, '0')

export function TerminalWindow() {
  const [now, setNow] = useState(() => new Date())
  const [t0] = useState(() => Date.now())
  const [cycle, setCycle] = useState(0)
  const cv = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const a = window.setInterval(() => setNow(new Date()), 1000)
    const b = window.setInterval(() => setCycle((c) => c + 1), 16000)
    return () => (clearInterval(a), clearInterval(b))
  }, [])
  useEffect(() => {
    const c = cv.current
    const x = c?.getContext('2d')
    if (!c || !x || matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const w = (c.width = c.offsetWidth), h = (c.height = c.offsetHeight)
    const drops = Array.from({ length: Math.ceil(w / 16) }, () => Math.random() * -40)
    const draw = () => {
      if (document.documentElement.classList.contains('lite')) return
      x.fillStyle = 'rgba(3,26,44,.14)'
      x.fillRect(0, 0, w, h)
      x.fillStyle = '#19e3c1'
      x.font = '14px monospace'
      drops.forEach((y, i) => {
        x.fillText(String.fromCharCode(0x30a0 + Math.random() * 60), i * 16, y * 16)
        drops[i] = y * 16 > h && Math.random() > 0.97 ? 0 : y + 1
      })
    }
    let id = 0, on = false
    const set = () => {
      clearInterval(id)
      id = on && !document.hidden ? window.setInterval(draw, 70) : 0
    }
    const io = new IntersectionObserver(([en]) => {
      on = en.isIntersecting
      set()
    })
    io.observe(c)
    document.addEventListener('visibilitychange', set)
    return () => {
      clearInterval(id)
      io.disconnect()
      document.removeEventListener('visibilitychange', set)
    }
  }, [])
  const up = Math.floor((now.getTime() - t0) / 1000)
  const day = now.toLocaleDateString(undefined, { weekday: 'long' }).toUpperCase()
  const mon = now.toLocaleDateString(undefined, { month: 'short' }).toUpperCase()
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
  const rows: [string, string][] = [
    ['Name', profile.name], ['Role', profile.role], ['School', profile.school], ['Location', profile.location],
    ['Focus', 'Cybersecurity, networks, full-stack'], ['TryHackMe', 'tryhackme.com/p/w1ggleong'],
    ['Status', profile.availability], ['Shell', 'bash'], ['Theme', 'Midnight (Dark)'],
  ]
  return (
    <section className="section ft-wrap" aria-label="Terminal">
      <div className="ft">
        <div className="ft-bar"><i /><i /><i /><span>~</span></div>
        <canvas ref={cv} className="rain" aria-hidden="true" />
        <div className="stars" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 97}%`, top: `${(i * 53) % 45}%`, animationDelay: `${i * 0.37}s` }} />
          ))}
        </div>
        <div className="moon" aria-hidden="true" />
        <svg className="scene" viewBox="0 0 800 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 300V190C140 150 220 170 330 215S560 260 800 170V300Z" fill="#010d1a" />
          <path d="M0 190C140 150 220 170 330 215S560 260 800 170" fill="none" stroke="#e6b84a" strokeWidth="3" />
          <g className="tree" fill="#010d1a" stroke="#e6b84a" strokeWidth="2">
            <path d="M600 262l-30 38h60zM600 222l-24 44h48zM600 182l-19 44h38z" />
            <path d="M700 240l-22 50h44zM700 205l-17 40h34z" />
          </g>
        </svg>
        <div className="ft-grid" key={cycle}>
          <div className="ft-left">
            <p className="ps"><b>bishwash@portfolio</b>:~$ <span className="typed">fastfetch</span></p>
            <div className="banner">{profile.name.toUpperCase()}</div>
            <p className="quote">"Learn how it breaks, then build it to hold."</p>
          </div>
          <div className="ft-info">
            <b className="who">bishwash@portfolio</b>
            {rows.map(([k, v], i) => (
              <p key={k} style={{ '--i': i } as React.CSSProperties}><em>{k}</em>: {v}</p>
            ))}
            <p style={{ '--i': rows.length } as React.CSSProperties}>
              <em>Uptime</em>: {Math.floor(up / 60)} min, {up % 60} s
            </p>
            <p className="ps end" style={{ '--i': rows.length + 1 } as React.CSSProperties}>
              <b>bishwash@portfolio</b>:~$ <b className="caret" />
            </p>
          </div>
          <div className="clock">
            <div className="cday">{day}</div>
            <div className="cdate">{now.getDate()} {mon} {now.getFullYear()}</div>
            <div className="ctime">- {pad(now.getHours())}<span>:</span>{pad(now.getMinutes())}<small>{pad(now.getSeconds())}</small> -</div>
            <div className="ctz">{tz}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

const GROUPS: Record<string, string[]> = { ...skills, Security: ['Cryptography', 'Network security', 'TryHackMe labs'] }
const FOCUS: [Key, string, string][] = [
  ['shield', 'Cybersecurity', 'Hands-on labs on TryHackMe, learning how systems break so I can build them to hold.'],
  ['network', 'Networks', 'Packets, protocols and the plumbing underneath every app.'],
  ['code', 'Full-stack', 'React interfaces with sturdy APIs and data behind them.'],
  ['crypto', 'Cryptography', 'Keys, PKI and the maths that makes trust possible.'],
]

export function Skills() {
  const { Currently, ...groups } = GROUPS
  return (
    <section className="section" id="skills">
      <div className="section-head">
        <p className="kicker">03 — Skills</p>
        <h2>My stack, tools and focus.</h2>
      </div>
      <div className="focus">
        {FOCUS.map(([k, t, d]) => (
          <div className="focus-card tilt" key={t}>
            <Icon k={k} />
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
      <div className="sgrid">
        {Object.entries(groups).map(([g, items]) => (
          <div className="sgroup tilt" key={g}>
            <h3>{g}</h3>
            <div className="chips">
              {items.map((n) => {
                const [k, c] = T[n] ?? ['code', '#8b6bff']
                return (
                  <span className="chip" key={n} style={{ '--c': c } as React.CSSProperties}>
                    <Icon k={k} />
                    {n}
                  </span>
                )
              })}
            </div>
          </div>
        ))}
        <div className="sgroup now tilt">
          <h3>Currently learning</h3>
          {Currently.map((n) => (
            <p key={n}><i />{n}</p>
          ))}
          <div className="scan" />
        </div>
      </div>
    </section>
  )
}

export function Marquee() {
  const items = Object.values(skills).flat()
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {[...items, ...items, ...items, ...items].map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
    </div>
  )
}

const LINKS: { k: Key; title: string; sub: string; href: string; c: string; dl?: boolean }[] = [
  { k: 'linkedin', title: 'LinkedIn', sub: 'Connect with me', href: profile.linkedin, c: '#0a66c2' },
  { k: 'github', title: 'GitHub', sub: 'Read the code', href: profile.github, c: '#a371f7' },
  { k: 'tryhackme', title: 'TryHackMe', sub: 'My hacking labs', href: profile.tryhackme, c: '#ff4d4d' },
  { k: 'mail', title: 'Email', sub: profile.email, href: `mailto:${profile.email}`, c: '#ea4335' },
  { k: 'cv', title: 'Download CV', sub: 'PDF, always current', href: profile.cv, c: '#19e3c1', dl: true },
]

export function Connect() {
  return (
    <div className="connect">
      {LINKS.map((l) => (
        <a
          key={l.title}
          className="conn"
          style={{ '--c': l.c } as React.CSSProperties}
          href={l.href}
          download={l.dl ? '' : undefined}
          target={l.href.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
        >
          <Icon k={l.k} />
          <strong>{l.title}</strong>
          <small>{l.sub}</small>
        </a>
      ))}
    </div>
  )
}

export function Chrome() {
  const bar = useRef<HTMLDivElement>(null)
  const up = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    let raf = 0
    const f = () => {
      raf = 0
      const h = document.documentElement
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
      up.current?.classList.toggle('show', p > 0.08)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(f)
    }
    window.addEventListener('scroll', on, { passive: true })
    f()
    return () => {
      window.removeEventListener('scroll', on)
      cancelAnimationFrame(raf)
    }
  }, [])
  const [lite, setLite] = useState(() => document.documentElement.classList.contains('lite'))
  useEffect(() => {
    const m = new MutationObserver(() => setLite(document.documentElement.classList.contains('lite')))
    m.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => m.disconnect()
  }, [])
  const flip = () => {
    const on = document.documentElement.classList.toggle('lite')
    try {
      localStorage.setItem('fx', on ? 'lite' : 'full')
    } catch {
      /* storage blocked */
    }
  }
  return (
    <>
      <button type="button" className={`fxbtn ${lite ? 'lite' : ''}`} onClick={flip} aria-pressed={lite} title="Turn heavy visual effects on or off">
        <i /> {lite ? 'Smooth mode: on' : 'Smooth mode: off'}
      </button>
      <div className="progress" ref={bar} />
      <a className="totop" ref={up} href="#top" aria-label="Back to top">
        ↑
      </a>
    </>
  )
}

export const CvButton = () => (
  <a className="btn btn-ghost cvbtn" href={profile.cv} download="">
    <Icon k="cv" /> Download CV
  </a>
)

export const StatIcon = ({ k }: { k: Key }) => (
  <span className="sicon">
    <Icon k={k} />
  </span>
)

function useClock(tz?: string) {
  const [t, setT] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setT(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return t.toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

function KtTime() {
  return <>{useClock('Asia/Kathmandu')}</>
}

const STEPS: [Key, string][] = [
  ['route', 'Start with the user path, not the stack.'],
  ['rocket', 'Ship a thin slice, then tighten the details.'],
  ['pen', 'Write notes so future-me is not lost.'],
  ['bulb', 'Prefer clarity over cleverness.'],
]
const ABOUT_ICONS: Key[] = ['laptop', 'network', 'search']

export function About({ text }: { text: string[] }) {
  return (
    <section className="section" id="about">
      <div className="section-head">
        <p className="kicker">02 — About</p>
        <h2>Curious, practical, a little obsessive.</h2>
      </div>
      <div className="about-grid">
        <div className="about-copy">
          {text.map((p, i) => (
            <div className="acard tilt" key={p}>
              <span className="sicon">
                <Icon k={ABOUT_ICONS[i % 3]} />
              </span>
              <p>{p}</p>
            </div>
          ))}
        </div>
        <aside className="panel timeline">
          <h3>How I like to work</h3>
          {STEPS.map(([k, s], i) => (
            <div className="step" key={s}>
              <span className="sicon">
                <Icon k={k} />
                <b>{i + 1}</b>
              </span>
              <p>{s}</p>
            </div>
          ))}
        </aside>
      </div>
    </section>
  )
}

type CProps = {
  copied: boolean
  sent: boolean
  copyEmail: () => void
  onSubmit: React.FormEventHandler<HTMLFormElement>
}

export function Contact({ copied, sent, copyEmail, onSubmit }: CProps) {
  return (
    <section className="section" id="contact">
      <div className="section-head">
        <p className="kicker">05 — Contact</p>
        <h2>Tell me what you are building.</h2>
      </div>
      <Connect />
      <div className="contact-grid">
        <div className="cinfo">
          <span className="badge"><i />{profile.availability}</span>
          <p className="lede" style={{ marginTop: 14 }}>
            Internships, class collaborations, or a product that needs a thoughtful builder — I read every note.
          </p>
          <div className="irow">
            <Icon k="mail" />
            <span>{profile.email}</span>
            <button type="button" className={`copy ${copied ? 'ok' : ''}`} onClick={copyEmail} aria-label="Copy email">
              <Icon k={copied ? 'check' : 'copy'} />
            </button>
          </div>
          <div className="irow"><Icon k="pin" /><span>{profile.location}</span></div>
          <div className="irow"><Icon k="clock" /><span><KtTime /> local time</span></div>
          <div className="irow"><Icon k="cap" /><span>{profile.school}</span></div>
        </div>
        <form className="cform" onSubmit={onSubmit}>
          <label className="field"><Icon k="user" /><input name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label className="field"><Icon k="mail" /><input name="email" type="email" autoComplete="email" placeholder="Your email" required /></label>
          <label className="field area"><Icon k="comment" /><textarea name="message" placeholder="What are you building?" required /></label>
          <button className="btn btn-primary send" type="submit">
            <Icon k="plane" /> Send a note
          </button>
          {sent ? <p className="form-note"><Icon k="check" /> Opening your mail app…</p> : null}
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  const soc: [Key, string, string, string][] = [
    ['linkedin', 'LinkedIn', profile.linkedin, '#0a66c2'],
    ['github', 'GitHub', profile.github, '#a371f7'],
    ['tryhackme', 'TryHackMe', profile.tryhackme, '#ff4d4d'],
    ['mail', 'Email', `mailto:${profile.email}`, '#ea4335'],
    ['cv', 'CV', profile.cv, '#19e3c1'],
  ]
  return (
    <footer className="foot">
      <div className="foot-grid">
        <div>
          <a className="mark" href="#top"><span aria-hidden="true">&gt;<b>_</b></span> {profile.name}</a>
          <p className="fmuted">{profile.role}. Learning how systems break, then building them to hold.</p>
          <span className="badge"><i />{profile.availability}</span>
        </div>
        <div>
          <h4>Explore</h4>
          {nav.map((n) => <a key={n.id} className="flink" href={`#${n.id}`}>{n.label}</a>)}
        </div>
        <div>
          <h4>Find me online</h4>
          <div className="socs">
            {soc.map(([k, t, h, c]) => (
              <a key={t} className="soc" aria-label={t} title={t} href={h} style={{ '--c': c } as React.CSSProperties}
                target={h.startsWith('http') ? '_blank' : undefined} rel="noreferrer" download={t === 'CV' ? '' : undefined}>
                <Icon k={k} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4>Info</h4>
          <p className="irow"><Icon k="mail" /><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p className="irow"><Icon k="pin" />{profile.location}</p>
          <p className="irow"><Icon k="cap" />{profile.school}</p>
          <p className="irow"><Icon k="clock" /><KtTime /> Kathmandu</p>
        </div>
      </div>
      <div className="foot-bar">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <span>Built with React + Vite · Hosted on Cloudflare</span>
        <a href="#top" className="up"><Icon k="arrowup" /> Back to top</a>
      </div>
    </footer>
  )
}
