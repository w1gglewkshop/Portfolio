import { useEffect, useState } from 'react'
import { profile, skills } from './data'
import { ICONS } from './icons'

type Key = keyof typeof ICONS
const Icon = ({ k }: { k: Key }) => (
  <svg viewBox={ICONS[k].vb} aria-hidden="true">
    <path d={ICONS[k].d} />
  </svg>
)

const SCRIPT = [
  '$ whoami',
  `${profile.name.toLowerCase()} :: ${profile.role} @ ${profile.school}`,
  '$ cat focus.txt',
  'cybersecurity | networks | full-stack',
  '$ ls ~/tools',
  Object.values(skills).flat().slice(0, 8).join('  '),
  '$ ./connect --all',
  'linkedin  github  tryhackme  mail  cv  [ok]',
].join('\n')

export function TerminalWindow() {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t = window.setTimeout(
      () => setN((v) => (v >= SCRIPT.length ? 0 : v + 1)),
      n >= SCRIPT.length ? 4200 : SCRIPT[n] === '\n' ? 320 : 38,
    )
    return () => window.clearTimeout(t)
  }, [n])
  const lines = SCRIPT.slice(0, n).split('\n')
  return (
    <section className="section term-wrap" aria-label="Terminal">
      <div className="term">
        <div className="term-bar">
          <i /> <i /> <i />
          <span>{profile.name.toLowerCase()}@kathmandu: ~</span>
        </div>
        <pre className="term-body">
          {lines.map((l, i) => (
            <div key={i} className={l.startsWith('$') ? 'cmd' : 'out'}>
              {l}
              {i === lines.length - 1 && <b className="caret" />}
            </div>
          ))}
        </pre>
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
