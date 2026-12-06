import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Bouquet from '../components/Bouquet.jsx'
import { useOrder } from '../orderContext.js'
import { BOUQUETS, OCCASIONS, SHOP, SIZES, bySlug, money } from '../data.js'

gsap.registerPlugin(useGSAP)

export default function Detail({ slug }) {
  const root = useRef(null)
  const b = bySlug(slug)
  const [size, setSize] = useState(0)
  const { openOrder } = useOrder()

  useGSAP(
    () => {
      if (!b) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.detail-hang', { y: -220, opacity: 0, duration: 1.2, ease: 'back.out(1.1)' })
        gsap.from('.detail-info > *', { y: 24, opacity: 0, stagger: 0.07, duration: 0.7, ease: 'power3.out', delay: 0.2 })
        gsap.fromTo('.detail-hang-inner', { rotation: -1.4 }, { rotation: 1.4, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 0' })
      })
    },
    { scope: root },
  )

  if (!b) {
    return (
      <section className="shop">
        <div className="wrap center">
          <h1 className="page-title">Bouquet not found</h1>
          <a className="btn-gold" href="#/tat-ca-mau">View all bouquets</a>
        </div>
      </section>
    )
  }

  const occ = OCCASIONS.find((o) => o.id === b.occ[0])
  const related = [
    ...BOUQUETS.filter((x) => x.slug !== b.slug && x.occ.some((o) => b.occ.includes(o))),
    ...BOUQUETS.filter((x) => x.slug !== b.slug && !x.occ.some((o) => b.occ.includes(o))),
  ].slice(0, 4)

  return (
    <div ref={root}>
      <section className="detail">
        <div className="detail-stage" aria-hidden="true">
          <span className="rail" />
          <div className="detail-hang">
            <div className="detail-hang-inner">
              <span className="hang-string" style={{ height: 44 }} />
              <span className="hang-ring" />
              <Bouquet bouquet={b} alt="" />
            </div>
          </div>
        </div>

        <div className="detail-info">
          <nav aria-label="Breadcrumb" className="crumbs">
            <a href="#/tat-ca-mau">All bouquets</a>
            <span aria-hidden="true">/</span>
            <a href="#/bo-suu-tap">{occ?.name}</a>
            <span aria-hidden="true">/</span>
            <span className="gold">{b.name}</span>
          </nav>
          <div>
            <h1 className="page-title big">{b.name}</h1>
            <p className="muted">{b.sub}</p>
          </div>
          <p className="price lg">{money(b.price + SIZES[size].add)}</p>
          <p className="desc">{b.desc}</p>
          <fieldset>
            <legend className="eyebrow">Size</legend>
            <div className="grid-3 narrow">
              {SIZES.map((s, i) => (
                <button key={s.id} className={`chip-dark tall ${i === size ? 'on' : ''}`} aria-pressed={i === size} onClick={() => setSize(i)}>
                  <span className="serif">{s.name}</span>
                  <small>{s.note}</small>
                </button>
              ))}
            </div>
          </fieldset>
          <div className="row-btns">
            <button className="btn-gold" onClick={() => openOrder(b.slug, size)}>Order this bouquet</button>
            <a className="btn-outline" href={`https://zalo.me/${SHOP.zalo}`} target="_blank" rel="noopener">Ask on Zalo</a>
          </div>
          <dl className="facts">
            <dt>Includes</dt>
            <dd>{b.flowers}</dd>
            <dt>Contact</dt>
            <dd>Hotline · Zalo: {SHOP.phone}</dd>
          </dl>
        </div>
      </section>

      <section className="related wrap">
        <div className="related-head">
          <h2 className="serif">You may also like</h2>
          <a className="link-under" href="#/tat-ca-mau">View all</a>
        </div>
        <div className="grid-cards small">
          {related.map((x) => (
            <a key={x.slug} className="card" href={`#/mau/${x.slug}`}>
              <div className="card-tile short">
                <Bouquet bouquet={x} alt="" />
              </div>
              <div className="card-row">
                <span className="serif card-name">{x.name}</span>
                <span className="card-price small">{money(x.price)}</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
