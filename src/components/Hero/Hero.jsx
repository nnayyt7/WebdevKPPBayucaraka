import { useEffect, useRef, useState } from 'react'
import sky from '../../assets/images/hero/sky.png'
import mountains from '../../assets/images/hero/mountains.png'
import foreground from '../../assets/images/hero/foreground.png'
import shade from '../../assets/images/hero/shade-overlay.png'
import fade from '../../assets/images/hero/bottom-fade.png'
import './Hero.css'

const slides = ['Start', '01', '02', '03']
const headline = ['Every Summit Starts', 'With a Single Step.']

// Partikel cahaya (debu di sinar matahari), posisinya tetap supaya tidak berubah tiap render
const motes = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 70,
  size: 2 + ((i * 7) % 4),
  delay: (i * 0.7) % 9,
  duration: 9 + ((i * 3) % 8),
}))

export default function Hero() {
  const heroRef = useRef(null)
  const [slide, setSlide] = useState(0)

  // Parallax mengikuti mouse (desktop) / kemiringan HP (gyro) / sentuhan.
  useEffect(() => {
    const hero = heroRef.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame = 0

    let last = performance.now()
    const tick = (now) => {
      // lerp berbasis waktu: halus & sama cepatnya di layar 60Hz maupun 120Hz
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const k = 1 - Math.exp(-dt * 4.2)
      current.x += (target.x - current.x) * k
      current.y += (target.y - current.y) * k
      hero.style.setProperty('--mx', current.x.toFixed(4))
      hero.style.setProperty('--my', current.y.toFixed(4))
      frame = requestAnimationFrame(tick)
    }

    const setFromPoint = (clientX, clientY) => {
      target.x = (clientX / window.innerWidth) * 2 - 1
      target.y = (clientY / window.innerHeight) * 2 - 1
    }
    const onMouse = (e) => setFromPoint(e.clientX, e.clientY)
    const onTouch = (e) => e.touches[0] && setFromPoint(e.touches[0].clientX, e.touches[0].clientY)
    const onLeave = () => {
      target.x = 0
      target.y = 0
    }
    const onTilt = (e) => {
      if (e.gamma == null || e.beta == null) return
      target.x = Math.max(-1, Math.min(1, e.gamma / 25))
      target.y = Math.max(-1, Math.min(1, (e.beta - 45) / 25))
    }

    frame = requestAnimationFrame(tick)
    window.addEventListener('mousemove', onMouse, { passive: true })
    window.addEventListener('touchmove', onTouch, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('deviceorientation', onTilt, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('touchmove', onTouch)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('deviceorientation', onTilt)
    }
  }, [])

  let wordIndex = 0

  return (
    <section className="hero" ref={heroRef}>
      {/* Layer gambar, disusun seperti di Figma (frame 1559 x 1003) */}
      <div className="hero__stage" aria-hidden="true">
        <div className="hero__layer hero__sky" style={{ '--depth': 0.4 }}>
          <img src={sky} alt="" />
        </div>
        <div className="hero__layer hero__shade-wrap" style={{ '--depth': 0.4 }}>
          <img src={shade} alt="" className="hero__shade" />
        </div>
        <div className="hero__layer hero__mountains" style={{ '--depth': 1 }}>
          <img src={mountains} alt="" />
        </div>

        <div className="hero__layer hero__foreground" style={{ '--depth': 2.2 }}>
          <img src={foreground} alt="" />
        </div>
        <div className="hero__layer hero__fade">
          <img src={fade} alt="" />
        </div>
      </div>

      {/* Cahaya hangat dari kanan atas + partikel */}
      <div className="hero__glow" aria-hidden="true">
        <div className="hero__glow-core" />
        <div className="hero__rays" />
        {motes.map((m, i) => (
          <span
            key={i}
            className="hero__mote"
            style={{
              left: `${m.left}%`,
              top: `${m.top}%`,
              width: m.size,
              height: m.size,
              animationDelay: `${m.delay}s`,
              animationDuration: `${m.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="hero__content">
        <p className="eyebrow">A Hiking Guide</p>
        <h1 className="hero__title">
          {headline.map((line) => (
            <span className="hero__line" key={line}>
              {line.split(' ').map((word) => {
                const i = wordIndex++
                return (
                  <span
                    className="hero__word"
                    key={word + i}
                    style={{ '--w': i }}
                  >
                    {word}&nbsp;
                  </span>
                )
              })}
            </span>
          ))}
        </h1>
        <a href="#" className="hero__scroll" onClick={(e) => e.preventDefault()}>
          scroll down
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8 1v21M1 15l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      <aside className="hero__social">
        <span className="hero__social-label">Follow us</span>
        <a href="#" aria-label="Instagram">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <a href="#" aria-label="Twitter">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23 4.6a9 9 0 0 1-2.6.7 4.5 4.5 0 0 0 2-2.5 9 9 0 0 1-2.9 1.1 4.5 4.5 0 0 0-7.7 4.1A12.8 12.8 0 0 1 2.5 3.3a4.5 4.5 0 0 0 1.4 6 4.5 4.5 0 0 1-2-.6v.1a4.5 4.5 0 0 0 3.6 4.4 4.5 4.5 0 0 1-2 .1 4.5 4.5 0 0 0 4.2 3.1A9 9 0 0 1 1 18.3a12.8 12.8 0 0 0 6.9 2c8.3 0 12.8-6.9 12.8-12.8v-.6A9 9 0 0 0 23 4.6z" />
          </svg>
        </a>
      </aside>

      <nav className="hero__slides" aria-label="Slides" style={{ '--slide': slide }}>
        {slides.map((s, i) => (
          <button
            key={s}
            className={i === slide ? 'is-active' : ''}
            onClick={() => setSlide(i)}
          >
            {s}
          </button>
        ))}
      </nav>
    </section>
  )
}
