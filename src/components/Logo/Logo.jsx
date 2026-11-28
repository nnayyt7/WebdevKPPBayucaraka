import { useEffect, useRef } from 'react'
import './Logo.css'

/*
  Logo "Fadlan Hiking"
  - Huruf muncul satu per satu, sesekali disapu kilau emas.
  - Saat kursor / jari mendekat, huruf terangkat mengikuti posisi kursor dengan
    fisika pegas (spring), lalu kembali pelan seperti rumput tertiup angin.
*/

export default function Logo({ text = 'Fadlan Hiking', className = '' }) {
  const rootRef = useRef(null)
  const letters = [...text]

  useEffect(() => {
    const root = rootRef.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const els = [...root.querySelectorAll('.logo__mask')]
    // state pegas per huruf
    const s = els.map(() => ({ y: 0, x: 0, r: 0, vy: 0, vx: 0, vr: 0, ty: 0, tx: 0, tr: 0 }))
    let pointer = null
    let frame = 0
    let running = false

    const STIFF = 0.1 // kekuatan pegas
    const DAMP = 0.74 // redaman (semakin besar semakin memantul)

    const step = () => {
      let moving = false
      // posisi tengah tiap huruf (tanpa geseran pegas)
      const centers = els.map((el, i) => {
        const b = el.getBoundingClientRect()
        return b.left + b.width / 2 - s[i].x
      })

      els.forEach((el, i) => {
        const st = s[i]
        if (pointer) {
          const dx = pointer.x - centers[i]
          const pull = Math.exp(-(dx * dx) / (2 * 34 * 34)) // makin dekat kursor makin kuat
          st.ty = -7 * pull
          st.tx = dx * 0.06 * pull
          st.tr = Math.max(-6, Math.min(6, dx * 0.12)) * pull
        } else {
          st.ty = st.tx = st.tr = 0
        }
        st.vy = (st.vy + (st.ty - st.y) * STIFF) * DAMP
        st.vx = (st.vx + (st.tx - st.x) * STIFF) * DAMP
        st.vr = (st.vr + (st.tr - st.r) * STIFF) * DAMP
        st.y += st.vy
        st.x += st.vx
        st.r += st.vr
        el.style.transform = `translate3d(${st.x.toFixed(2)}px, ${st.y.toFixed(2)}px, 0) rotate(${st.r.toFixed(2)}deg)`
        if (Math.abs(st.vy) + Math.abs(st.vx) + Math.abs(st.vr) + Math.abs(st.ty - st.y) > 0.02) moving = true
      })

      if (moving || pointer) {
        frame = requestAnimationFrame(step)
      } else {
        running = false
      }
    }

    const start = () => {
      if (!running) {
        running = true
        frame = requestAnimationFrame(step)
      }
    }

    const onMove = (e) => {
      pointer = { x: e.clientX }
      start()
    }
    const onLeave = () => {
      pointer = null
      start()
    }

    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerdown', onMove)
    root.addEventListener('pointerleave', onLeave)
    const onUp = (e) => e.pointerType === 'touch' && onLeave()
    root.addEventListener('pointerup', onUp)
    root.addEventListener('pointercancel', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerdown', onMove)
      root.removeEventListener('pointerleave', onLeave)
      root.removeEventListener('pointerup', onUp)
      root.removeEventListener('pointercancel', onLeave)
    }
  }, [])

  return (
    <a href="#" ref={rootRef} className={`logo ${className}`} aria-label={text}>
      <span className="logo__word">
        <span className="logo__letters" aria-hidden="true">
          {letters.map((ch, i) => (
            <span className="logo__mask" key={i}>
              <span className="logo__char" style={{ '--i': i }}>
                {ch === ' ' ? ' ' : ch}
              </span>
            </span>
          ))}
        </span>
        {/* lapisan kilau emas, posisinya menimpa huruf persis */}
        <span className="logo__sheen" aria-hidden="true">
          {text}
        </span>
      </span>
    </a>
  )
}
