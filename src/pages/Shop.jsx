import { useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Bouquet from '../components/Bouquet.jsx'
import { BOUQUETS, OCCASIONS, money, occName } from '../data.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const PRICE = [
  { name: 'All', min: 0, max: 9999 },
  { name: 'Under 450k', min: 0, max: 449 },
  { name: '450k – 550k', min: 450, max: 550 },
  { name: 'Over 550k', min: 551, max: 9999 },
]

export default function Shop() {
  const root = useRef(null)
  const [occ, setOcc] = useState(null)
  const [pr, setPr] = useState(0)
  const [asc, setAsc] = useState(true)

  const list = useMemo(() => {
    const p = PRICE[pr]
    return BOUQUETS.filter((b) => !occ || b.occ.includes(occ))
      .filter((b) => b.price >= p.min && b.price <= p.max)
      .sort((a, b) => (asc ? a.price - b.price : b.price - a.price))
  }, [occ, pr, asc])

  const prices = BOUQUETS.map((b) => b.price)
  const minP = Math.min(...prices)
  const maxP = Math.max(...prices)

  useGSAP(
    () => {
      gsap.from('.shop-head > *', { y: 24, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' })
    },
    { scope: root },
  )

  // Thẻ hoa hiện dần khi cuộn tới, và hiện lại mỗi lần đổi bộ lọc
  useGSAP(
    () => {
      const cards = gsap.utils.toArray('.card')
      if (!cards.length) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.set(cards, { opacity: 0, y: 40 })
      ScrollTrigger.batch(cards, {
        start: 'top 92%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out', overwrite: true }),
      })
      ScrollTrigger.refresh()
    },
    { scope: root, dependencies: [occ, pr, asc], revertOnUpdate: true },
  )

  return (
    <section className="shop" ref={root}>
      <div className="shop-spot" aria-hidden="true" />
      <div className="wrap">
        <div className="shop-head">
          <div>
            <p className="eyebrow">Browse all</p>
            <h1 className="page-title">All bouquets</h1>
          </div>
          <p className="muted">
            {list.length} bouquets · From {money(minP)} to {money(maxP)}
          </p>
        </div>

        <div className="filters">
          <div role="group" aria-label="Filter by occasion" className="filter-group">
            <span className="eyebrow plain">Occasion</span>
            <button className={`chip-dark ${!occ ? 'on' : ''}`} aria-pressed={!occ} onClick={() => setOcc(null)}>All</button>
            {OCCASIONS.map((o) => (
              <button key={o.id} className={`chip-dark ${occ === o.id ? 'on' : ''}`} aria-pressed={occ === o.id} onClick={() => setOcc(o.id)}>
                {o.name}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Filter by price" className="filter-group">
            <span className="eyebrow plain">Price</span>
            {PRICE.map((p, i) => (
              <button key={p.name} className={`chip-dark ${pr === i ? 'on' : ''}`} aria-pressed={pr === i} onClick={() => setPr(i)}>
                {p.name}
              </button>
            ))}
          </div>
          <button className="sort-btn" onClick={() => setAsc((v) => !v)}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M4 2v10M1.5 9.5L4 12l2.5-2.5M10 12V2M7.5 4.5L10 2l2.5 2.5" stroke="#c9a66b" fill="none" strokeWidth="1.2" />
            </svg>
            {asc ? 'Price: low to high' : 'Price: high to low'}
          </button>
        </div>

        {list.length === 0 ? (
          <p className="empty">No bouquets match. Try removing a filter.</p>
        ) : (
          <div className="grid-cards">
            {list.map((b) => (
              <a key={b.slug} className="card" href={`#/mau/${b.slug}`}>
                <div className="card-tile">
                  <span className="card-rail" aria-hidden="true" />
                  <span className="card-hang">
                    <span className="hang-string" style={{ height: 22 }} />
                    <Bouquet bouquet={b} alt="" />
                  </span>
                  <span className="card-tag">{b.occ.map(occName).join(' · ')}</span>
                </div>
                <div className="card-row">
                  <span className="serif card-name">{b.name}</span>
                  <span className="card-price">{money(b.price)}</span>
                </div>
                <span className="muted small">{b.sub}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
