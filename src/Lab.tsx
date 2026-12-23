import { useEffect, useRef, useState } from 'react'
import { Icon } from './Extras'
import { about, profile, projects, skills } from './data'

type Line = { t: string; k?: 'cmd' | 'err' }
const HELP = ['help       list commands', 'about      who I am', 'skills     my stack', 'projects   things I built', 'contact    ways to reach me', 'github | linkedin | tryhackme | cv   open a link', 'ls, cat <file>, date, whoami, echo, clear']

function run(raw: string): Line[] | 'clear' {
  const [c, ...a] = raw.trim().split(/\s+/)
  const open = (u: string, n: string) => (window.open(u, '_blank', 'noopener'), [{ t: `opening ${n}…` }])
  switch (c.toLowerCase()) {
    case '': return []
    case 'help': return HELP.map((t) => ({ t }))
    case 'about': return about.map((t) => ({ t }))
    case 'whoami': return [{ t: `${profile.name} — ${profile.role}, ${profile.location}` }]
    case 'skills': return Object.entries(skills).map(([g, i]) => ({ t: `${g.padEnd(10)} ${i.join(', ')}` }))
    case 'projects': return projects.map((p, i) => ({ t: `[${i + 1}] ${p.title} — ${p.blurb}` }))
    case 'contact': return [profile.email, profile.linkedin, profile.github, profile.tryhackme].map((t) => ({ t }))
    case 'ls': return [{ t: 'about.txt  skills.txt  projects/  contact.txt  Bishwash_Khadka_CV.docx' }]
    case 'cat': return a[0] ? run(a[0].replace(/\.txt$/, '').replace('/', '')) : [{ t: 'cat: missing file', k: 'err' }]
    case 'date': return [{ t: new Date().toString() }]
    case 'echo': return [{ t: a.join(' ') }]
    case 'github': return open(profile.github, 'GitHub')
    case 'linkedin': return open(profile.linkedin, 'LinkedIn')
    case 'tryhackme': return open(profile.tryhackme, 'TryHackMe')
    case 'cv': return open(profile.cv, 'CV')
    case 'sudo': return [{ t: 'nice try. this incident will be reported. (not really)', k: 'err' }]
    case 'clear': return 'clear'
    default: return [{ t: `command not found: ${c} — type help`, k: 'err' }]
  }
}

function Shell() {
  const [lines, setLines] = useState<Line[]>([{ t: "Welcome. Type 'help' to see what this terminal can do." }])
  const [v, setV] = useState('')
  const hist = useRef<string[]>([])
  const idx = useRef(0)
  const box = useRef<HTMLDivElement>(null)
  const exec = (cmd: string) => {
    const out = run(cmd)
    hist.current.push(cmd)
    idx.current = hist.current.length
    setLines((l) => (out === 'clear' ? [] : [...l, { t: cmd, k: 'cmd' }, ...out]))
    setV('')
  }
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight
  }, [lines])
  return (
    <div className="shell">
      <div className="ft-bar"><i /><i /><i /><span>interactive terminal — try it</span></div>
      <div className="sh-body" ref={box} onClick={(e) => e.currentTarget.querySelector('input')?.focus()}>
        {lines.map((l, i) => (
          <div key={i} className={`sl ${l.k ?? ''}`}>{l.k === 'cmd' ? <><b>visitor@portfolio</b>:~$ {l.t}</> : l.t}</div>
        ))}
        <label className="sl"><b>visitor@portfolio</b>:~$&nbsp;
          <input
            value={v}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command"
            onChange={(e) => setV(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') exec(v)
              if (e.key === 'ArrowUp' && idx.current > 0) setV(hist.current[--idx.current])
              if (e.key === 'ArrowDown') setV(hist.current[++idx.current] ?? '')
            }}
          />
        </label>
      </div>
      <div className="sh-chips">
        {['help', 'about', 'skills', 'projects', 'contact', 'tryhackme'].map((c) => (
          <button key={c} type="button" onClick={() => exec(c)}>{c}</button>
        ))}
      </div>
    </div>
  )
}

function useKt() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setT(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const [h, m, s] = t.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kathmandu', hour12: false }).split(':').map(Number)
  return { h, m, s }
}

function Clock() {
  const { h, m, s } = useKt()
  const hand = (a: number, len: number, w: number, c: string) => (
    <line x1="50" y1="50" x2="50" y2={50 - len} stroke={c} strokeWidth={w} strokeLinecap="round" style={{ transform: `rotate(${a}deg)`, transformOrigin: '50px 50px', transition: 'transform .4s cubic-bezier(.4,2,.5,1)' }} />
  )
  return (
    <div className="wgt">
      <h3><Icon k="clock" /> Kathmandu time</h3>
      <svg viewBox="0 0 100 100" className="aclock" aria-label="Analog clock">
        <circle cx="50" cy="50" r="47" className="face" />
        {Array.from({ length: 60 }, (_, i) => (
          <line key={i} x1="50" y1="5" x2="50" y2={i % 5 ? 7.5 : 11} transform={`rotate(${i * 6} 50 50)`} stroke={i % 5 ? '#4b5399' : '#19e3c1'} strokeWidth={i % 5 ? 0.6 : 1.2} />
        ))}
        {hand((h % 12) * 30 + m * 0.5, 24, 3, '#eef0ff')}
        {hand(m * 6 + s * 0.1, 34, 2, '#8b6bff')}
        {hand(s * 6, 38, 1, '#19e3c1')}
        <circle cx="50" cy="50" r="2.6" fill="#19e3c1" />
      </svg>
      <p className="wnote">UTC+5:45 · {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}</p>
    </div>
  )
}

function Hasher() {
  const [v, setV] = useState('hello')
  const [h, setH] = useState('')
  useEffect(() => {
    let ok = true
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)).then((b) => {
      if (ok) setH([...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''))
    })
    return () => { ok = false }
  }, [v])
  return (
    <div className="wgt">
      <h3><Icon k="shield" /> SHA-256 hasher</h3>
      <input className="winput" value={v} onChange={(e) => setV(e.target.value)} placeholder="type anything" aria-label="Text to hash" />
      <div className="hash" key={h}>
        {(h.match(/.{8}/g) ?? []).map((c, i) => (
          <span key={i} style={{ color: `hsl(${i * 45 + 150} 90% 70%)`, animationDelay: `${i * 60}ms` }}>{c}</span>
        ))}
      </div>
      <p className="wnote">Change one letter and the whole hash changes. Computed in your browser.</p>
    </div>
  )
}

const rot = (s: string, n: number) => s.replace(/[a-z]/gi, (c) => { const b = c < 'a' ? 65 : 97; return String.fromCharCode(((c.charCodeAt(0) - b + n) % 26) + b) })

function Caesar() {
  const [v, setV] = useState('Attack at dawn')
  const [n, setN] = useState(3)
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  return (
    <div className="wgt">
      <h3><Icon k="crypto" /> Caesar cipher</h3>
      <input className="winput" value={v} onChange={(e) => setV(e.target.value)} aria-label="Text to encrypt" />
      <div className="alpha">{[...A].map((c) => <span key={c}>{c}</span>)}</div>
      <div className="alpha b">{[...A].map((c) => <span key={c}>{rot(c, n)}</span>)}</div>
      <label className="rng">Shift {n}
        <input type="range" min={0} max={25} value={n} onChange={(e) => setN(+e.target.value)} />
        <button type="button" onClick={() => setN(13)}>ROT13</button>
      </label>
      <p className="cipher">{rot(v, n)}</p>
    </div>
  )
}

function Device() {
  type Conn = { effectiveType?: string; downlink?: number; rtt?: number }
  const read = () => ({
    vp: `${window.innerWidth} × ${window.innerHeight}`,
    on: navigator.onLine,
    c: (navigator as Navigator & { connection?: Conn }).connection,
  })
  const [d, setD] = useState(read)
  useEffect(() => {
    const f = () => setD(read())
    for (const e of ['resize', 'online', 'offline']) window.addEventListener(e, f)
    return () => { for (const e of ['resize', 'online', 'offline']) window.removeEventListener(e, f) }
  }, [])
  const rows: [string, string][] = [
    ['Viewport', d.vp], ['Status', d.on ? 'online' : 'offline'], ['Language', navigator.language],
    ['Timezone', Intl.DateTimeFormat().resolvedOptions().timeZone], ['CPU threads', String(navigator.hardwareConcurrency ?? 'n/a')],
    ['Pixel ratio', String(window.devicePixelRatio)], ['Network', d.c?.effectiveType ? `${d.c.effectiveType} · ${d.c.downlink} Mbps · ${d.c.rtt} ms` : 'not exposed'],
  ]
  return (
    <div className="wgt">
      <h3><Icon k="network" /> Your browser says…</h3>
      {rows.map(([k, x]) => <p className="drow" key={k}><em>{k}</em><span>{x}</span></p>)}
      <p className="wnote">Read locally. Nothing here is sent anywhere.</p>
    </div>
  )
}

function useCount(n: number) {
  const [v, setV] = useState(0)
  useEffect(() => {
    let r = 0
    const t0 = performance.now()
    const f = (t: number) => {
      const p = Math.min(1, (t - t0) / 900)
      setV(Math.round(n * (1 - (1 - p) ** 3)))
      if (p < 1) r = requestAnimationFrame(f)
    }
    r = requestAnimationFrame(f)
    return () => cancelAnimationFrame(r)
  }, [n])
  return v
}

type U = { public_repos: number; followers: number; following: number }
type Repo = { name: string; html_url: string; stargazers_count: number; language: string | null }

function Gh() {
  const user = profile.github.split('/').pop() ?? ''
  const [u, setU] = useState<U | null>(null)
  const [r, setR] = useState<Repo[]>([])
  const [err, setErr] = useState(false)
  const [seen, setSeen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([en]) => en.isIntersecting && (setSeen(true), io.disconnect()), { rootMargin: '300px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!seen) return
    let ok = true
    Promise.all([
      fetch(`https://api.github.com/users/${user}`).then((x) => x.json()),
      fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=4`).then((x) => x.json()),
    ])
      .then(([a, b]) => {
        if (!ok) return
        if (a.message || !Array.isArray(b)) throw new Error('api')
        setU(a)
        setR(b)
      })
      .catch(() => ok && setErr(true))
    return () => { ok = false }
  }, [user, seen])
  const repos = useCount(u?.public_repos ?? 0)
  const fol = useCount(u?.followers ?? 0)
  const fing = useCount(u?.following ?? 0)
  return (
    <div className="wgt wide" ref={box}>
      <h3><Icon k="github" /> Live from GitHub</h3>
      {err ? <p className="wnote">GitHub is rate-limiting right now. <a href={profile.github} target="_blank" rel="noreferrer">Open my profile</a>.</p> : !u ? <div className="skel" /> : (
        <>
          <div className="gstats">
            <div><b>{repos}</b><small>repos</small></div>
            <div><b>{fol}</b><small>followers</small></div>
            <div><b>{fing}</b><small>following</small></div>
          </div>
          {r.map((x) => (
            <a className="repo" key={x.name} href={x.html_url} target="_blank" rel="noreferrer">
              <span>{x.name}</span><small>{x.language ?? 'repo'} · ★ {x.stargazers_count}</small>
            </a>
          ))}
        </>
      )}
    </div>
  )
}

export function Lab() {
  return (
    <section className="section" id="lab">
      <div className="section-head">
        <p className="kicker">04 — Lab</p>
        <h2>Tools and live widgets.</h2>
      </div>
      <Shell />
      <div className="widgets">
        <Clock />
        <Hasher />
        <Caesar />
        <Device />
        <Gh />
      </div>
    </section>
  )
}
