import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TopViewScene } from '../three/BlueprintScene'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  ['Stealth', 'Multi-axis. Assinatura reduzida em todas as bandas.'],
  ['Sensor Fusion', '360° awareness. Consciência total do campo de batalha.'],
  ['Networked', 'Allied integration. Combate colaborativo em rede.'],
]

export default function DesignSection() {
  const root = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.design .sec-index, .design .sec-title, .design .sec-lede', {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 65%',
        },
      })

      gsap.from('.design-canvas', {
        opacity: 0,
        scale: 0.92,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 60%',
        },
      })

      gsap.from('.design-feature', {
        y: 44,
        opacity: 0,
        stagger: 0.14,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.design-features',
          start: 'top 82%',
        },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="design section" id="overview" ref={root}>
      <div className="container">
        <div className="design-grid">
          <div>
            <div className="sec-index">01</div>
            <h2 className="sec-title">
              Design beyond
              <br />
              <span className="dim">limits</span>
            </h2>
            <p className="sec-lede">
              Cada linha, cada ângulo e cada superfície foram projetados para
              um único propósito: domínio total em qualquer ambiente.
            </p>
          </div>

          <div className="design-canvas">
            <TopViewScene />
            <span className="frame-tag label">Planform / Top view</span>
          </div>
        </div>

        <div className="design-features">
          {FEATURES.map(([name, desc]) => (
            <div className="design-feature" key={name}>
              <div className="tick" />
              <div className="name">{name.toUpperCase()}</div>
              <div className="desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
