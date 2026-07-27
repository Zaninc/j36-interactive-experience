import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EMAIL = 'zanincdev@gmail.com'
const GITHUB_URL = 'https://github.com/Zaninc'

function copyFallback(text) {
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  try {
    document.execCommand('copy')
  } catch {
    /* sem clipboard disponível — silencioso */
  }
  document.body.removeChild(ta)
}

export default function ContactSection() {
  const root = useRef()
  const timer = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-title', {
        y: 110,
        opacity: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 68%' },
      })

      gsap.from('.contact-sub, .contact-actions', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 55%' },
      })
    }, root)

    return () => {
      clearTimeout(timer.current)
      ctx.revert()
    }
  }, [])

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL)
      } else {
        copyFallback(EMAIL)
      }
    } catch {
      copyFallback(EMAIL)
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="contact section" id="contact" ref={root}>
      <div className="container contact-inner">
        <h2 className="contact-title">
          Let&rsquo;s build
          <br />
          <span className="outline">the future</span>
        </h2>

        <p className="contact-sub">
          Interested in the project or in working together?
        </p>

        <div className="contact-actions">
          <button
            className={`btn btn-primary ${copied ? 'copied' : ''}`}
            onClick={copyEmail}
            aria-live="polite"
          >
            {copied ? (
              <>
                Email copied
                <svg width="14" height="11" viewBox="0 0 14 11" fill="none" aria-hidden>
                  <path d="M1 5.5 5 9.5 13 1.5" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </>
            ) : (
              <>
                Copy email
                <svg width="13" height="14" viewBox="0 0 13 14" fill="none" aria-hidden>
                  <rect x="4.5" y="0.7" width="8" height="9" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M8.5 13.3h-8v-9" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </>
            )}
          </button>

          <a
            className="btn btn-ghost"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden>
              <path d="M1.5 9.5 9.5 1.5M3.5 1.5h6v6" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </a>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="brand">
            <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 2 L26 20 L27.5 24 L18 21.5 L20 26 L16 24.5 L12 26 L14 21.5 L4.5 24 L6 20 Z"
                fill="#F8FAFC"
              />
            </svg>
            J-36
          </div>
          <div className="fine">Next Generation Air Dominance — Concept Experience</div>
          <div className="fine">© 2026 — All Systems Nominal</div>
        </div>
        <div className="container">
          <p className="footer-disclaimer">
            Independent, non-commercial concept project for educational and
            portfolio purposes. Not affiliated with any aircraft manufacturer,
            government or military institution. Specifications may be
            speculative.
          </p>
        </div>
      </footer>
    </section>
  )
}
