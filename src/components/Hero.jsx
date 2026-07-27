import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroScene from '../three/HeroScene'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  ['6th', 'Generation'],
  ['2+', 'Mach'],
  ['>2000km', 'Combat Radius'],
  ['Stealth', 'Multi-Domain'],
]

const ease = [0.22, 1, 0.36, 1]

export default function Hero({ onExplore }) {
  const root = useRef()
  const scrollProgress = useRef(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // conduz o mergulho do jato 3D + fade do conteúdo conforme o scroll
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgress.current = self.progress
        },
      })

      gsap.to('.hero-content', {
        opacity: 0,
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '75% top',
          scrub: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero section" id="hero" ref={root}>
      <div className="hero-canvas">
        <HeroScene scrollRef={scrollProgress} />
      </div>
      <div className="hero-atmo" />

      <div className="hero-content">
        <div className="container">
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 90, filter: 'blur(14px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.4, delay: 2.0, ease }}
          >
            J-36
          </motion.h1>

          <motion.p
            className="hero-kicker"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.45, ease }}
          >
            The Next Generation
            <br />
            Air Dominance
          </motion.p>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.65, ease }}
          >
            Projetado para o futuro.
            <br />
            Construído para superioridade.
          </motion.p>

          <motion.button
            className="hero-cta"
            onClick={onExplore}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.85, ease }}
          >
            <i aria-hidden />
            Explore
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
              <path
                d="M1 5h15m0 0L12 1m4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </motion.button>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 3.05, ease }}
          >
            {STATS.map(([value, label]) => (
              <div key={label}>
                <div className="hero-stat-value">{value}</div>
                <div className="hero-stat-label">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3.4 }}
      >
        <span className="label">Scroll</span>
        <div className="wheel" />
      </motion.div>
    </section>
  )
}
