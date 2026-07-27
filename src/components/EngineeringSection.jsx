import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BlueprintScene } from '../three/BlueprintScene'

gsap.registerPlugin(ScrollTrigger)

const CALLOUTS = [
  [
    'Adaptive Air Intakes',
    'Fluxo otimizado para máxima eficiência em qualquer regime de voo.',
  ],
  [
    'Internal Weapons Bay',
    'Capacidade letal com baixa observabilidade preservada.',
  ],
  [
    'Stealth Coating',
    'Materiais avançados para redução extrema de assinatura.',
  ],
  [
    'Tri-Engine System',
    'Potência, redundância e desempenho em outro nível.',
  ],
]

export default function EngineeringSection() {
  const root = useRef()
  const scrollArea = useRef()
  const active = useRef(-1)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.eng-copy > *', {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 55%',
        },
      })

      const mm = gsap.matchMedia()
      mm.add('(max-width: 960px)', () => {
        gsap.from('.callout', {
          opacity: 0,
          y: 36,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.eng-callouts',
            start: 'top 80%',
          },
        })
      })
    }, root)

    // ---- barra lateral: scroll nativo, exploração opcional (desktop) ----
    const area = scrollArea.current
    const mq = window.matchMedia('(min-width: 961px)')
    let removeListener = null

    const setup = () => {
      if (!mq.matches || !area || !root.current) return

      const cards = gsap.utils.toArray('.callout', area)
      const steps = gsap.utils.toArray('.eng-step', root.current)

      const activate = (i) => {
        if (i === active.current) return
        const prev = active.current
        active.current = i

        cards.forEach((c, k) => c.classList.toggle('active', k === i))
        steps.forEach((el, k) => el.classList.toggle('on', k <= i))

        if (prev >= 0 && cards[prev]) {
          const pc = cards[prev]
          gsap.killTweensOf([pc.querySelector('.wire'), pc.querySelector('.dot')])
          gsap.to(pc.querySelector('.wire'), { scaleX: 0, duration: 0.3, ease: 'power2.in' })
          gsap.to(pc.querySelector('.dot'), { scale: 0, duration: 0.3, ease: 'power2.in' })
        }

        const c = cards[i]
        const name = c.querySelector('.name')
        const desc = c.querySelector('.desc')
        gsap.killTweensOf([c.querySelector('.wire'), c.querySelector('.dot'), name, desc])
        gsap.fromTo(
          c.querySelector('.dot'),
          { scale: 0 },
          { scale: 1, duration: 0.35, ease: 'back.out(2.2)', delay: 0.05 }
        )
        gsap.fromTo(
          c.querySelector('.wire'),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, ease: 'power2.out', delay: 0.1 }
        )
        gsap.fromTo(
          [name, desc],
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.45, ease: 'power3.out', delay: 0.12 }
        )
      }

      const slotHeight = () =>
        area.querySelector('.callout-slot')?.offsetHeight || 264

      const onScroll = () => {
        const i = Math.max(
          0,
          Math.min(cards.length - 1, Math.round(area.scrollTop / slotHeight()))
        )
        activate(i)
      }

      area.addEventListener('scroll', onScroll, { passive: true })
      removeListener = () => area.removeEventListener('scroll', onScroll)
      activate(0)
    }

    const teardown = () => {
      removeListener?.()
      removeListener = null
      active.current = -1
    }

    setup()
    const onMqChange = () => {
      teardown()
      setup()
    }
    mq.addEventListener('change', onMqChange)

    return () => {
      mq.removeEventListener('change', onMqChange)
      teardown()
      ctx.revert()
    }
  }, [])

  return (
    <section className="engineering section" id="engineering" ref={root}>
      <div className="eng-stage">
        <div className="eng-canvas">
          <BlueprintScene />
        </div>

        <div className="container" style={{ width: '100%' }}>
          <div className="eng-copy">
            <div className="sec-index">02</div>
            <h2 className="sec-title">
              Advanced
              <br />
              engineering
            </h2>
            <p className="sec-lede">
              Tecnologia de ponta integrada em uma plataforma preparada para
              missões de próxima geração.
            </p>
          </div>
        </div>

        <div className="eng-side">
          <div className="eng-steps" aria-hidden>
            {CALLOUTS.map((_, i) => (
              <span className="eng-step" key={i} />
            ))}
          </div>

          {/* data-lenis-prevent: o wheel aqui é scroll nativo do container,
              nunca capturado pelo smooth scroll da página */}
          <div className="eng-callouts" ref={scrollArea} data-lenis-prevent>
            {CALLOUTS.map(([name, desc], i) => (
              <div className="callout-slot" key={name}>
                <div className={`callout callout-${i}`}>
                  <span className="dot" />
                  <span className="wire" />
                  <div className="name">{name}</div>
                  <div className="desc">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
