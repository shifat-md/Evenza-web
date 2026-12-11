import { useEffect } from 'react'

// Adds a subtle fade-up entrance to marked elements as they scroll into view.
// Uses data attributes only, so React-managed classNames are never touched.
const SELECTORS = [
  '#root > div > .container > *',
  '#root > div > div > .container > *',
  'img[src*="speaker"]',
  '[class*="hover:bg-primary"]',
  '[class*="hover:scale-110"]',
  '[class*="rounded-[20px]"][class*="bg-[#F6F6F7]"]',
].join(',')

export default function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-reveal', 'in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    const els = document.querySelectorAll(SELECTORS)
    els.forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return // above fold: no hiding
      el.style.setProperty('--reveal-delay', `${(i % 4) * 70}ms`)
      el.setAttribute('data-reveal', 'out')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
}
