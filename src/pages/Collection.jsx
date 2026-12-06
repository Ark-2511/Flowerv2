import { useRef, useState } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Bouquet from '../components/Bouquet.jsx'
import { useOrder } from '../orderContext.js'
import { OCCASIONS, bySlug, money } from '../data.js'

gsap.registerPlugin(useGSAP, SplitText)

const PETALS = 22
const SPARKLES = [
  { x: '8%', y: '62%', s: 10, d: '0s' },
  { x: '90%', y: '18%', s: 14, d: '1.2s' },
  { x: '96%', y: '70%', s: 9, d: '2.1s' },
  { x: '2%', y: '20%', s: 8, d: '2.8s' },
]

export default function Collection() {
  const root = useRef(null)
  const [oi, setOi] = useState(1)
  const [pi, setPi] = useState(0)
  const { openOrder } = useOrder()
  const o = OCCASIONS[oi]
  const minis = o.picks.map(bySlug)
  const f = minis[pi]

  // Cánh hoa rơi liên tục + bó hoa đung đưa
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const h = () => root.current.offsetHeight
        gsap.utils.toArray('.petal').forEach((p) => {
          gsap.set(p, { x: gsap.utils.random(0, root.current.offsetWidth), y: -40, opacity: 0.85 })
          gsap.to(p, {
            y: () => h() + 40,
            x: '+=' + gsap.utils.random(-60, 160),
            rotation: gsap.utils.random(300, 760),
            duration: gsap.utils.random(8, 15),
            ease: 'none',
            repeat: -1,
            delay: -gsap.utils.random(0, 15),
            repeatRefresh: true,
          })
        })
        gsap.fromTo('.occ-bouquet-inner', { rotation: -1.5 }, { rotation: 1.5, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 0' })
      })
    },
    { scope: root },
  )

  // Mỗi lần đổi dịp: tên dịp chạy chữ, bó hoa và nội dung hiện lại
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = new SplitText('.occ-title', { type: 'chars', charsClass: 'ch' })
        gsap.from(split.chars, { yPercent: 60, opacity: 0, rotateX: -70, stagger: 0.05, duration: 0.9, ease: 'power3.out' })
        gsap.from('.occ-copy > *, .occ-minis .mini', { y: 16, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power2.out', delay: 0.15 })
        return () => split.revert()
      })
    },
    { scope: root, dependencies: [oi], revertOnUpdate: true },
  )

  // Đổi bó trong 4 mẫu
  useGSAP(
    () => {
      gsap.from('.occ-bouquet', { y: -30, opacity: 0, scale: 0.96, duration: 0.8, ease: 'power3.out' })
    },
    { scope: root, dependencies: [oi, pi], revertOnUpdate: true },
  )

  const pickOcc = (i) => {
    setOi(i)
    setPi(0)
  }

  return (
    <section className="occ" ref={root} style={{ '--petal': o.petal }}>
      <div className="occ-spot" aria-hidden="true" />
      <div className="petals" aria-hidden="true">
        {Array.from({ length: PETALS }, (_, i) => (
          <span key={i} className="petal" style={{ width: 10 + (i % 5) * 2, height: 7 + (i % 4) * 2 }} />
        ))}
      </div>

      <h1 className="occ-title" key={o.id}>{o.name}</h1>
      <div className="sparkles" aria-hidden="true">
        {SPARKLES.map((p, i) => (
          <span key={i} className="sparkle" style={{ left: p.x, top: p.y, width: p.s, height: p.s, animationDelay: p.d }}>
            <svg viewBox="0 0 20 20"><path d="M10 0C10.6 6 14 9.4 20 10C14 10.6 10.6 14 10 20C9.4 14 6 10.6 0 10C6 9.4 9.4 6 10 0Z" fill="currentColor" /></svg>
          </span>
        ))}
      </div>

      <div className="occ-bouquet">
        <div className="occ-bouquet-inner">
          <Bouquet bouquet={f} />
        </div>
      </div>

      <nav className="occ-list" aria-label="Choose an occasion">
        {OCCASIONS.map((x, i) => (
          <button key={x.id} className={i === oi ? 'on' : ''} aria-pressed={i === oi} onClick={() => pickOcc(i)}>
            {x.label}
            <span className="line" />
          </button>
        ))}
      </nav>

      <div className="occ-copy">
        <h2 className="occ-line">{o.line}</h2>
        <p className="muted">
          <span className="cream">{f.name}</span> · {f.sub}
        </p>
        <div className="row-btns">
          <span className="price sm">{money(f.price)}</span>
          <button className="btn-gold" onClick={() => openOrder(f.slug)}>Order this one</button>
          <a className="link-under" href={`#/mau/${f.slug}`}>View details</a>
        </div>
      </div>

      <div className="occ-minis">
        <div className="minis">
          {minis.map((b, k) => (
            <button key={b.slug} className={`mini ${k === pi ? 'on' : ''}`} aria-pressed={k === pi} onClick={() => setPi(k)}>
              <span className="mini-tile">
                <Bouquet bouquet={b} alt="" />
              </span>
              <span className="serif">{b.name}</span>
              <small>{money(b.price)}</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
