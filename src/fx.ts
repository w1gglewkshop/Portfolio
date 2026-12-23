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

export function initFx() {
  document.addEventListener('pointerover', (e) => {
    const h = (e.target as Element | null)?.closest<HTMLElement>('.section-head h2')
    if (h) scramble(h)
  })
  document.addEventListener('pointermove', (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>(SEL)
    const t = (e.target as Element | null)?.closest<HTMLElement>('.tilt')
    if (t) {
      const b = t.getBoundingClientRect()
      t.style.setProperty('--rx', `${((e.clientX - b.left) / b.width - 0.5) * 10}deg`)
      t.style.setProperty('--ry', `${-((e.clientY - b.top) / b.height - 0.5) * 10}deg`)
    }
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  })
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
    if (t && !t.contains(e.relatedTarget as Node)) t.style.cssText += '--rx:0deg;--ry:0deg'
  })
  if (matchMedia('(pointer:fine)').matches) {
    const ring = document.body.appendChild(document.createElement('div'))
    ring.className = 'ring'
    let x = 0, y = 0, tx = 0, ty = 0
    document.addEventListener('pointermove', (e) => {
      tx = e.clientX
      ty = e.clientY
      ring.classList.toggle('big', !!(e.target as Element).closest('a,button,.tilt'))
    })
    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      ring.style.transform = `translate(${x}px,${y}px)`
      requestAnimationFrame(loop)
    }
    loop()
  }
}
