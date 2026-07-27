import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GalleryFrame } from '../three/BlueprintScene'

gsap.registerPlugin(ScrollTrigger)

const FRAMES = [
  ['front', 'Approach / Frontal'],
  ['top', 'Recon / Orbital'],
  ['side', 'Supercruise / Lateral'],
  ['hangar', 'Ground Ops / Hangar'],
]

export default function GallerySection() {
  const root = useRef()
  const track = useRef()

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 961px)', () => {
        const getDistance = () =>
          track.current.scrollWidth - window.innerWidth

        // galeria horizontal pinada, dirigida pelo scroll vertical
        const tween = gsap.to(track.current, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set('.gallery-progress i', { scaleX: self.progress })
            },
          },
        })

        return () => tween.scrollTrigger?.kill()
      })

      gsap.from('.gallery-head > *', {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="gallery section" id="gallery" ref={root}>
      <div className="gallery-head container">
        <div className="sec-index">04</div>
        <h2 className="sec-title">Gallery</h2>
      </div>

      <div className="gallery-progress">
        <i />
      </div>

      <div className="gallery-track-wrap">
        <div className="gallery-track" ref={track} style={{ paddingTop: 40 }}>
          {FRAMES.map(([variant, name], i) => (
            <div className="gallery-card" key={variant}>
              <div className="g-canvas">
                <GalleryFrame variant={variant} />
              </div>
              <div className="g-shade" />
              <div className="g-meta">
                <span className="g-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="g-name">{name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
