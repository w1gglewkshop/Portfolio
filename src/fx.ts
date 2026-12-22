const SEL = '.hero-aside,.project,.panel,.skill-col,.stat'
export function initFx() {
  document.addEventListener('pointermove', (e) => {
    const el = (e.target as Element | null)?.closest<HTMLElement>(SEL)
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
          io.unobserve(i.target)
        }
      }),
    { threshold: 0.12 },
  )
  window.setTimeout(() => {
    document
      .querySelectorAll('.section-head,.project,.panel,.skill-col,.about-copy,.contact-grid')
      .forEach((el) => {
        el.classList.add('reveal')
        io.observe(el)
      })
  }, 200)
}
