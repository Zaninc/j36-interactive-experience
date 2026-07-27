import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HangarScene } from '../three/BlueprintScene'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  ['2024', 'Primeiros rumores', 'Relatos iniciais sobre uma nova raça de sexta geração começam a surgir.'],
  ['2025', 'Primeiras imagens', 'Imagens vazadas despertam o interesse do mundo.'],
  ['2026', 'Análises e especulações', 'Especialistas analisam cada detalhe em busca de respostas.'],
  ['Future', 'Operacional', 'Preparado para definir o futuro da superioridade aérea.'],
]

export default function TimelineSection() {
  const root = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.journey .sec-index, .journey .sec-title', {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 62%' },
      })

      // linha do tempo desenha conforme o scroll
      gsap.to('.journey-spine i', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journey-items',
          start: 'top 70%',
          end: 'bottom 55%',
          scrub: true,
        },
      })

      document.querySelectorAll('.journey-item').forEach((item) => {
        gsap.from(item.children, {
          y: 34,
          opacity: 0,
          stagger: 0.08,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 78%' },
        })

        ScrollTrigger.create({
          trigger: item,
          start: 'top 62%',
          onEnter: () => item.classList.add('lit'),
          onLeaveBack: () => item.classList.remove('lit'),
        })
      })

      gsap.from('.journey-visual', {
        opacity: 0,
        y: 60,
        duration: 1.3,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.journey-visual', start: 'top 75%' },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="journey section" id="timeline" ref={root}>
      <div className="container">
        <div className="sec-index">05</div>
        <h2 className="sec-title">The Journey</h2>

        <div className="journey-grid">
          <div className="journey-items">
            <div className="journey-spine">
              <i />
            </div>

            {STEPS.map(([year, title, desc]) => (
              <div className="journey-item" key={year}>
                <span className="node" />
                <div className="journey-year">{year}</div>
                <div className="journey-title">{title}</div>
                <div className="journey-desc">{desc}</div>
              </div>
            ))}
          </div>

          <div className="journey-visual">
            <div className="jv-canvas">
              <HangarScene />
            </div>
            <div className="jv-floor" />
            <span className="jv-tag label">Hangar 07 / Night Ops</span>
          </div>
        </div>
      </div>
    </section>
  )
}
