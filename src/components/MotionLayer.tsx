import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const REVEAL = '.section, .pillars, .project-band, .service-card, .benefit, .method-step, .resource-card, .block, .band'
const TILT = '.service-card, .resource-card, .benefit'

export function MotionLayer() {
  const { pathname } = useLocation()

  useEffect(() => {
    const targets = [...document.querySelectorAll<HTMLElement>(REVEAL)]
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      const element = entry.target as HTMLElement
      observer.unobserve(element)
      element.classList.add('is-visible')
      // Les classes sont retirées après l'apparition, sinon elles bloquent l'inclinaison des cartes au survol.
      window.setTimeout(() => element.classList.remove('reveal-target', 'is-visible'), 1300)
    }), { threshold: 0, rootMargin: '0px 0px -8% 0px' })
    targets.forEach((element, index) => {
      element.classList.add('reveal-target')
      element.style.setProperty('--reveal-delay', `${(index % 6) * 55}ms`)
      observer.observe(element)
    })

    const cards = [...document.querySelectorAll<HTMLElement>(TILT)]
    const move = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement
      const bounds = card.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - 0.5
      const y = (event.clientY - bounds.top) / bounds.height - 0.5
      card.style.setProperty('--tilt-x', `${y * -5}deg`)
      card.style.setProperty('--tilt-y', `${x * 5}deg`)
      card.style.setProperty('--shine-x', `${(x + 0.5) * 100}%`)
      card.style.setProperty('--shine-y', `${(y + 0.5) * 100}%`)
    }
    const reset = (event: PointerEvent) => {
      const card = event.currentTarget as HTMLElement
      card.style.setProperty('--tilt-x', '0deg')
      card.style.setProperty('--tilt-y', '0deg')
    }
    cards.forEach((card) => { card.addEventListener('pointermove', move); card.addEventListener('pointerleave', reset) })
    return () => {
      observer.disconnect()
      targets.forEach((element) => element.classList.remove('reveal-target', 'is-visible'))
      cards.forEach((card) => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', reset) })
    }
  }, [pathname])

  useEffect(() => {
    const root = document.documentElement
    const glow = document.querySelector<HTMLElement>('.cursor-glow')
    const moveGlow = (event: PointerEvent) => {
      glow?.style.setProperty('--pointer-x', `${event.clientX}px`)
      glow?.style.setProperty('--pointer-y', `${event.clientY}px`)
    }
    const progress = () => {
      const max = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll-progress', `${max > 0 ? (window.scrollY / max) * 100 : 0}%`)
    }
    window.addEventListener('pointermove', moveGlow, { passive: true })
    window.addEventListener('scroll', progress, { passive: true })
    progress()
    return () => { window.removeEventListener('pointermove', moveGlow); window.removeEventListener('scroll', progress) }
  }, [])

  return <><div className="motion-progress" aria-hidden="true" /><div className="cursor-glow" aria-hidden="true" /></>
}
