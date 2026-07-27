import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import Preloader from './components/Preloader'
import Grain from './components/Grain'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DesignSection from './components/DesignSection'
import EngineeringSection from './components/EngineeringSection'
import PerformanceSection from './components/PerformanceSection'
import GallerySection from './components/GallerySection'
import TimelineSection from './components/TimelineSection'
import ContactSection from './components/ContactSection'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1700)

    // usuários com prefers-reduced-motion navegam com scroll nativo
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      return () => clearTimeout(timer)
    }

    // Lenis + GSAP ScrollTrigger dirigidos pelo mesmo ticker
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      clearTimeout(timer)
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const offset = id === 'hero' ? 0 : -74 // compensa o header fixo

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset, duration: 1.6, immediate: reduceMotion })
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY + offset
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' })
    }
  }

  return (
    <>
      <Preloader done={loaded} />
      <Grain />
      <Navbar onNavigate={scrollTo} />

      <main>
        <Hero onExplore={() => scrollTo('overview')} />
        <DesignSection />
        <EngineeringSection />
        <PerformanceSection />
        <GallerySection />
        <TimelineSection />
        <ContactSection />
      </main>
    </>
  )
}
