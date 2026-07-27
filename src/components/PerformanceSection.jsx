import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ROWS = [
  { name: 'Mach', value: '2+', fill: 0.82, counter: { to: 2, suffix: '+', decimals: 0 } },
  { name: 'Combat Radius', value: '> 2000 km', fill: 0.9, counter: { to: 2000, prefix: '> ', suffix: ' km' } },
  { name: 'Payload', value: '> 10 tons', fill: 0.68, counter: { to: 10, prefix: '> ', suffix: ' tons' } },
  { name: 'Generation', value: '6th', fill: 1, counter: { to: 6, suffix: 'th' } },
]

export default function PerformanceSection() {
  const root = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.performance .sec-index, .performance .sec-title, .performance .sec-lede', {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 62%' },
      })

      gsap.to('.perf-ghost', {
        x: -120,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      document.querySelectorAll('.perf-row').forEach((row, i) => {
        const fill = row.querySelector('.perf-fill')
        const valueEl = row.querySelector('.perf-value')
        const spec = ROWS[i]

        gsap.from(row, {
          opacity: 0,
          y: 34,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 88%' },
        })

        gsap.to(fill, {
          scaleX: spec.fill,
          duration: 1.6,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: row, start: 'top 80%' },
        })

        // contador numérico sincronizado com a barra
        const obj = { n: 0 }
        gsap.to(obj, {
          n: spec.counter.to,
          duration: 1.6,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: row, start: 'top 80%' },
          onUpdate: () => {
            const v = Math.round(obj.n)
            valueEl.textContent = `${spec.counter.prefix ?? ''}${v.toLocaleString('pt-BR')}${spec.counter.suffix ?? ''}`
          },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="performance section" id="performance" ref={root}>
      <div className="perf-ghost" aria-hidden>
        MACH 2+
      </div>

      <div className="container">
        <div className="sec-index">03</div>
        <h2 className="sec-title">
          Performance
          <br />
          <span className="dim">without compromise</span>
        </h2>

        <div className="perf-rows">
          {ROWS.map((row) => (
            <div className="perf-row" key={row.name}>
              <div className="perf-name">{row.name}</div>
              <div className="perf-track">
                <div className="perf-fill" />
              </div>
              <div className="perf-value">{row.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
