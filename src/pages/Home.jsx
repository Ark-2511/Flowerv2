import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Bouquet from '../components/Bouquet.jsx'
import { useOrder } from '../orderContext.js'
import { HOME_RAIL, bySlug, money } from '../data.js'

gsap.registerPlugin(useGSAP, SplitText)

const RAIL = HOME_RAIL.map(bySlug)
const N = RAIL.length

// Kích thước giá treo cong (máy tính / điện thoại)
const geo = (vw) => {
  const m = vw < 960
  const clamp = (a, v, b) => Math.max(a, Math.min(v, b))
  return {
    top: m ? 104 : 124, // điểm cao nhất của thanh treo (giữa màn hình)
    curve: m ? 34 : 70, // thanh cong xuống bao nhiêu ở hai mép
    X: m ? [0, 0.4, 0.68, 0.95] : [0, 0.215, 0.36, 0.47], // vị trí ngang (tỉ lệ bề rộng màn hình)
    W: m ? [220, 120, 100, 90] : [clamp(300, vw * 0.25, 390), clamp(150, vw * 0.125, 195), clamp(130, vw * 0.105, 168), clamp(110, vw * 0.09, 142)],
    S: m ? [40, 64, 48, 40] : [66, 118, 80, 62], // độ dài dây
    O: [1, 0.9, 0.78, 0.42], // độ rõ
    B: [0, 0, 0.6, 2.2], // độ mờ (px)
  }
}

// Vị trí của bó hoa cách bó giữa d bước
function place(d, vw) {
  const g = geo(vw)
  const ad = Math.min(Math.abs(d), 3)
  const hidden = Math.abs(d) > 3
  const cx = vw / 2 + Math.sign(d) * (hidden ? 0.62 : g.X[ad]) * vw
  const u = Math.min((cx - vw / 2) / (vw / 2), 1.25)
  const railY = g.top + g.curve * u * u
  const w = g.W[ad]
  return {
    x: cx - w / 2,
    y: railY,
    width: w,
    string: g.S[ad],
    opacity: hidden ? 0 : g.O[ad],
    filter: `blur(${g.B[ad]}px)`,
    zIndex: 10 - ad,
  }
}

// Khoảng cách vòng tròn: bó i so với bó đang chọn
const offset = (i, sel) => {
  let d = (i - sel) % N
  if (d > N / 2) d -= N
  if (d < -N / 2) d += N
  return d
}

export default function Home() {
  const root = useRef(null)
  const lastD = useRef({})
  const [sel, setSel] = useState(0)
  const [vw, setVw] = useState(() => window.innerWidth)
  const { openOrder } = useOrder()
  const f = RAIL[sel]
  const g = geo(vw)

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Đặt / trượt các bó hoa vào vị trí mỗi khi chọn bó khác hoặc đổi cỡ màn hình
  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    root.current.querySelectorAll('.hang').forEach((el) => {
      const i = Number(el.dataset.i)
      const d = offset(i, sel)
      const p = place(d, vw)
      const prev = lastD.current[i]
      const jump = prev === undefined || Math.abs(prev - d) > 3 || reduce
      const str = el.querySelector('.hang-string')
      el.style.zIndex = p.zIndex
      if (jump) {
        gsap.set(el, { x: p.x, y: p.y, width: p.width, filter: p.filter, opacity: prev === undefined ? p.opacity : 0 })
        gsap.set(str, { height: p.string })
        if (prev !== undefined) gsap.to(el, { opacity: p.opacity, duration: 0.6, delay: 0.3 })
      } else {
        gsap.to(el, { x: p.x, y: p.y, width: p.width, opacity: p.opacity, filter: p.filter, duration: 0.9, ease: 'power3.inOut' })
        gsap.to(str, { height: p.string, duration: 0.9, ease: 'power3.inOut' })
      }
      lastD.current[i] = d
    })
    if (!reduce) {
      gsap.fromTo('.hero-card .swap', { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.5, ease: 'power2.out', delay: 0.15 })
    }
  }, [sel, vw])

  // Lúc vào trang: thanh treo hiện dần, hoa thả xuống, chữ bay lên; hoa đung đưa nhẹ
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = new SplitText('.hero-title', { type: 'words,chars', charsClass: 'ch' })
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.from('.spot', { opacity: 0, duration: 1.4, stagger: 0.15 })
          .from('.rail-arc', { opacity: 0, scaleX: 0.2, transformOrigin: '50% 0', duration: 1.1 }, 0.1)
          .from('.hang-inner', { y: -320, opacity: 0, stagger: { each: 0.07, from: 'center' }, duration: 1.2, ease: 'back.out(1.1)' }, 0.5)
          .from(split.chars, { yPercent: 110, opacity: 0, stagger: 0.022, duration: 0.8 }, 0.7)
          .from('.hero-eyebrow, .hero-hint, .hero-card, .hero-dots', { y: 20, opacity: 0, stagger: 0.08, duration: 0.7 }, 1)

        gsap.utils.toArray('.hang-inner').forEach((el, i) => {
          gsap.fromTo(el, { rotation: -1.4 }, { rotation: 1.4, duration: 2.8 + (i % 4) * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 0' })
        })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  const go = (i) => setSel(((i % N) + N) % N)

  // Vuốt trái/phải trên điện thoại
  const startX = useRef(null)
  const swiped = useRef(false)
  const onDown = (e) => { startX.current = e.clientX }
  const onUp = (e) => {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 50) {
      swiped.current = true
      go(sel + (dx < 0 ? 1 : -1))
    }
  }

  const railPath = `M0 ${g.top + g.curve} Q ${vw / 2} ${g.top - g.curve} ${vw} ${g.top + g.curve}`

  return (
    <section className="hero" ref={root}>
      <div className="hero-stage" onPointerDown={onDown} onPointerUp={onUp}>
        <div className="spots" aria-hidden="true">
          <span className="spot s1" />
          <span className="spot s2" />
          <span className="spot s3" />
          <span className="spot s4" />
        </div>
        <svg className="rail-arc" width={vw} height={g.top + g.curve + 20} aria-hidden="true">
          <defs>
            <linearGradient id="railGold" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#8f6a3c" stopOpacity="0.5" />
              <stop offset="0.5" stopColor="#f3dcaa" />
              <stop offset="1" stopColor="#8f6a3c" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <path d={railPath} fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth="6" transform="translate(0 6)" />
          <path d={railPath} fill="none" stroke="url(#railGold)" strokeWidth="4" />
          <path d={railPath} fill="none" stroke="rgba(255,240,210,0.55)" strokeWidth="1" transform="translate(0 -1)" />
        </svg>
        <div className="hero-glow" aria-hidden="true" />

        {RAIL.map((b, i) => (
          <button
            key={b.slug}
            data-i={i}
            className={`hang ${i === sel ? 'is-main' : ''}`}
            onClick={() => {
              if (swiped.current) return (swiped.current = false)
              go(i)
            }}
            aria-label={`View ${b.name}`}
            aria-pressed={i === sel}
            tabIndex={Math.abs(offset(i, sel)) > 3 ? -1 : 0}
          >
            <span className="hang-inner">
              <span className="hang-string" />
              <span className="hang-ring" />
              <Bouquet bouquet={b} alt="" />
            </span>
          </button>
        ))}
      </div>

      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">Collection · Hanging rail</p>
        <h1 className="hero-title">
          Choose a bouquet,
          <br />
          <em>let flowers speak.</em>
        </h1>
        <p className="hero-hint">— Tap a bouquet on the rail to see it up close</p>
      </div>

      <article className="hero-card" aria-live="polite">
        <h2 className="serif swap">{f.name}</h2>
        <p className="muted swap">{f.sub}</p>
        <p className="price sm swap">
          <span className="eyebrow plain">From </span>
          {money(f.price)}
        </p>
        <div className="row-btns swap">
          <button className="btn-gold" onClick={() => openOrder(f.slug)}>Order now</button>
          <a className="link-under" href={`#/mau/${f.slug}`}>View details</a>
        </div>
      </article>

      <div className="hero-dots">
        <button className="round-btn" aria-label="Previous bouquet" onClick={() => go(sel - 1)}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M9 2L4 7l5 5" stroke="currentColor" fill="none" strokeWidth="1.4" /></svg>
        </button>
        {RAIL.map((b, i) => (
          <button key={b.slug} className={`dot ${i === sel ? 'on' : ''}`} aria-label={`View ${b.name}`} onClick={() => go(i)}>
            <span />
          </button>
        ))}
        <button className="round-btn" aria-label="Next bouquet" onClick={() => go(sel + 1)}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M5 2l5 5-5 5" stroke="currentColor" fill="none" strokeWidth="1.4" /></svg>
        </button>
      </div>
    </section>
  )
}
