const SEL = '.hero-aside,.project,.panel,.skill-col,.stat,.sgroup,.focus-card,.acard,.cinfo,.cform'
const CH = '!<>-_/[]{}=+*^?#01'
function scramble(el: HTMLElement) {
  if (el.dataset.run || matchMedia('(prefers-reduced-motion:reduce)').matches) return
  const to = (el.dataset.t ??= el.textContent ?? '')
  el.dataset.run = '1'
  let n = 0
  const id = window.setInterval(() => {
    el.textContent = [...to].map((c, i) => (c === ' ' || i < n / 2 ? c : CH[Math.floor(Math.random() * CH.length)])).join('')
    if (++n > to.length * 2) {
      clearInterval(id)
      el.textContent = to
      delete el.dataset.run
    }
  }, 28)
}

function governor() {
  const root = document.documentElement
  let pref: string | null = null
  try {
    pref = localStorage.getItem('fx')
  } catch {
    /* storage blocked */
  }
  if (pref === 'lite') root.classList.add('lite')
  if (pref) return
  let last = 0, t0 = 0, slow = 0, win = 0
  let frames: number[] = []
  const tick = (t: number) => {
    if (root.classList.contains('lite')) return
    if (last && !document.hidden) frames.push(t - last)
    last = t
    if (!t0) t0 = t
    if (t - t0 > 2500) {
      const s = [...frames].sort((a, b) => a - b)
      if (s.length > 20 && s[s.length >> 1] > 24) slow++
      if (slow >= 2) return void root.classList.add('lite')
      frames = []
      t0 = t
      if (++win >= 5) return
    }
    requestAnimationFrame(tick)
  }
  window.setTimeout(() => requestAnimationFrame(tick), 2500)
}

export function initFx() {
  governor()
  document.addEventListener('pointerover', (e) => {
    const h = (e.target as Element | null)?.closest<HTMLElement>('.section-head h2')
    if (h) scramble(h)
  })
  let ring: HTMLElement | null = null
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0, rraf = 0
  let ev: PointerEvent | null = null
  const loop = () => {
    x += (tx - x) * 0.18
    y += (ty - y) * 0.18
    if (ring) ring.style.transform = `translate(${x}px,${y}px)`
    rraf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0
  }
  const apply = () => {
    raf = 0
    if (!ev) return
    const t0 = ev.target as Element | null
    const el = t0?.closest<HTMLElement>(SEL)
    const t = t0?.closest<HTMLElement>('.tilt')
    const rt = t?.getBoundingClientRect()
    const re = el === t ? rt : el?.getBoundingClientRect()
    if (t && rt) {
      t.style.setProperty('--rx', `${((ev.clientX - rt.left) / rt.width - 0.5) * 10}deg`)
      t.style.setProperty('--ry', `${-((ev.clientY - rt.top) / rt.height - 0.5) * 10}deg`)
    }
    if (el && re) {
      el.style.setProperty('--mx', `${ev.clientX - re.left}px`)
      el.style.setProperty('--my', `${ev.clientY - re.top}px`)
    }
    ring?.classList.toggle('big', !!t0?.closest('a,button,.tilt'))
  }
  document.addEventListener(
    'pointermove',
    (e) => {
      ev = e
      tx = e.clientX
      ty = e.clientY
      if (ring && !rraf) rraf = requestAnimationFrame(loop)
      if (!raf) raf = requestAnimationFrame(apply)
    },
    { passive: true },
  )
  if (matchMedia('(pointer:fine)').matches) {
    ring = document.body.appendChild(document.createElement('div'))
    ring.className = 'ring'
  }
  const io = new IntersectionObserver(
    (items) =>
      items.forEach((i) => {
        if (i.isIntersecting) {
          i.target.classList.add('in')
          const h = i.target.matches('.section-head') ? i.target.querySelector<HTMLElement>('h2') : null
          if (h) scramble(h)
          io.unobserve(i.target)
        }
      }),
    { threshold: 0.12 },
  )
  window.setTimeout(() => {
    document
      .querySelectorAll('.section-head,.project,.panel,.focus-card,.sgroup,.acard,.timeline,.cinfo,.cform,.foot-grid,.ft,.shell,.wgt')
      .forEach((el) => {
        el.classList.add('reveal')
        io.observe(el)
      })
  }, 200)
  document.addEventListener('pointerout', (e) => {
    const t = (e.target as Element | null)?.closest<HTMLElement>('.tilt')
    if (t && !t.contains(e.relatedTarget as Node)) {
      t.style.setProperty('--rx', '0deg')
      t.style.setProperty('--ry', '0deg')
    }
  })
}
