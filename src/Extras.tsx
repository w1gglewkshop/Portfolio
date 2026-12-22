import { useEffect, useRef, useState } from 'react'
import { profile, skills } from './data'
import { ICONS } from './icons'

type Key = keyof typeof ICONS
const Icon = ({ k }: { k: Key }) => (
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
    const id = window.setInterval(() => {
      x.fillStyle = 'rgba(3,26,44,.14)'
      x.fillRect(0, 0, w, h)
      x.fillStyle = '#19e3c1'
      x.font = '14px monospace'
      drops.forEach((y, i) => {
        x.fillText(String.fromCharCode(0x30a0 + Math.random() * 60), i * 16, y * 16)
        drops[i] = y * 16 > h && Math.random() > 0.97 ? 0 : y + 1
      })
    }, 70)
    return () => clearInterval(id)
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
          download={l.dl ? 'Bishwash-CV.pdf' : undefined}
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
  const [y, setY] = useState(0)
  useEffect(() => {
    const f = () => {
      const h = document.documentElement
      setY(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight))
    }
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${y})` }} />
      <a className={`totop ${y > 0.08 ? 'show' : ''}`} href="#top" aria-label="Back to top">
        ↑
      </a>
    </>
  )
}

export const CvButton = () => (
  <a className="btn btn-ghost cvbtn" href={profile.cv} download="Bishwash-CV.pdf">
    <Icon k="cv" /> Download CV
  </a>
)
