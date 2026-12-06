import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Bouquet from './Bouquet.jsx'
import { BOUQUETS, DAYS, GIFTS, SHOP, SIZES, SLOTS, bySlug, money } from '../data.js'
import { Logo } from './Header.jsx'

gsap.registerPlugin(useGSAP)

export default function OrderDrawer({ order, onClose }) {
  const root = useRef(null)
  const slug = order.slug
  const [size, setSize] = useState(order.size ?? 0)
  const [gifts, setGifts] = useState({ thiep: true })
  const [day, setDay] = useState(0)
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState(2)
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [msg, setMsg] = useState('Wishing you a gentle, lovely day.')
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const b = bySlug(slug) ?? BOUQUETS[0]
  const total = b.price + SIZES[size].add + GIFTS.reduce((t, g) => t + (gifts[g.id] ? g.price : 0), 0)

  const { contextSafe } = useGSAP(
    () => {
      gsap.from('.od-backdrop', { opacity: 0, duration: 0.4 })
      gsap.from('.od-panel', { xPercent: 100, duration: 0.6, ease: 'power3.out' })
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.od-rail', { scaleX: 0, transformOrigin: '0 50%', duration: 0.9, ease: 'power3.out', delay: 0.1 })
        gsap.from('.od-hang', { y: -260, opacity: 0, duration: 1.1, delay: 0.25, ease: 'back.out(1.1)' })
        gsap.from('.od-card', { y: 80, rotation: 6, opacity: 0, duration: 0.9, delay: 0.55, ease: 'power3.out' })
        gsap.fromTo('.od-hang-inner', { rotation: -1.2 }, { rotation: 1.2, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 0' })
      })
    },
    { scope: root },
  )

  const close = contextSafe(() => {
    gsap.to('.od-panel', { xPercent: 100, duration: 0.4, ease: 'power2.in' })
    gsap.to('.od-preview', { opacity: 0, duration: 0.3 })
    gsap.to('.od-backdrop', { opacity: 0, duration: 0.4, onComplete: onClose })
  })

  const closeRef = useRef(close)
  closeRef.current = close

  // Phím Esc để đóng; đưa con trỏ bàn phím vào khung khi vừa mở
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeRef.current()
    window.addEventListener('keydown', onKey)
    root.current?.querySelector('.od-close')?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const send = async () => {
    const err = {}
    if (!form.name.trim()) err.name = "Enter the recipient's name"
    if (!/^[0-9+ .]{8,}$/.test(form.phone.trim())) err.phone = 'Please check the phone number'
    if (!form.address.trim()) err.address = 'Enter the delivery address'
    if (day === 2 && !date) err.date = 'Pick a delivery date'
    setErrors(err)
    if (Object.keys(err).length) return

    const giftList = GIFTS.filter((g) => gifts[g.id]).map((g) => g.name).join(', ') || 'None'
    const when = day === 2 ? date.split('-').reverse().join('/') : DAYS[day]
    const text = [
      'FLOWER ORDER – HOA FLOWER',
      `Bouquet: ${b.name} – size ${SIZES[size].name}`,
      `Add-ons: ${giftList}`,
      `Delivery: ${when}, ${SLOTS[slot]}`,
      `Recipient: ${form.name} – ${form.phone}`,
      `Address: ${form.address}`,
      `Card message: ${msg || '(none)'}`,
      `Subtotal: ${money(total)}`,
    ]
      .filter(Boolean)
      .join('\n')

    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* browser blocked copying — still open Zalo */
    }
    setSent(true)
    window.open(`https://zalo.me/${SHOP.zalo}`, '_blank', 'noopener')
  }

  return (
    <div className="od" ref={root} role="dialog" aria-modal="true" aria-label="Order flowers">
      <div className="od-backdrop" onClick={close} />

      <div className="od-preview" aria-hidden="true">
        <div className="od-spot" />
        <div className="od-logo"><Logo /></div>
        <span className="od-rail" />
        <div className="od-hang">
          <div className="od-hang-inner">
            <span className="hang-string" />
            <span className="hang-ring" />
            <Bouquet bouquet={b} alt="" />
          </div>
        </div>
        <div className="od-card">
          <span className="od-card-mark">H · F</span>
          <p className="od-card-msg">{msg.trim() || '…'}</p>
          <span className="od-card-sign">— Hoa Flower</span>
        </div>
        <p className="od-hint">The card updates as you type your message on the right</p>
      </div>

      <aside className="od-panel" data-lenis-prevent>
        <div className="od-head">
          <p className="eyebrow ink">Order · Hoa Flower</p>
          <button className="od-close" aria-label="Close" onClick={close}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" fill="none" strokeWidth="1.4" />
            </svg>
          </button>
        </div>

        <div className="od-product">
          <div className="od-thumb">
            <Bouquet bouquet={b} alt="" />
          </div>
          <div>
            <p className="od-name">{b.name}</p>
            <p className="od-sub">{b.sub}</p>
          </div>
        </div>

        <fieldset>
          <legend className="eyebrow ink">Size</legend>
          <div className="grid-3">
            {SIZES.map((s, i) => (
              <button key={s.id} className={`opt opt-size ${i === size ? 'on' : ''}`} aria-pressed={i === size} onClick={() => setSize(i)}>
                <span className="serif">{s.name}</span>
                <small>{s.note}</small>
                <small>{money(b.price + s.add)}</small>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="eyebrow ink">Add-ons</legend>
          <div className="chips">
            {GIFTS.map((g) => (
              <button
                key={g.id}
                className={`opt chip ${gifts[g.id] ? 'on' : ''}`}
                aria-pressed={!!gifts[g.id]}
                onClick={() => setGifts((v) => ({ ...v, [g.id]: !v[g.id] }))}
              >
                {g.name} <span className="dim">+{money(g.price)}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="eyebrow ink">Delivery date &amp; time</legend>
          <div className="grid-3">
            {DAYS.map((d, i) => (
              <button key={d} className={`opt ${i === day ? 'on' : ''}`} aria-pressed={i === day} onClick={() => setDay(i)}>
                {d}
              </button>
            ))}
          </div>
          {day === 2 && (
            <label className="field">
              Delivery date
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              {errors.date && <span className="err">{errors.date}</span>}
            </label>
          )}
          <div className="grid-4">
            {SLOTS.map((t, i) => (
              <button key={t} className={`opt chip ${i === slot ? 'on' : ''}`} aria-pressed={i === slot} onClick={() => setSlot(i)}>
                {t}
              </button>
            ))}
          </div>
          <p className="od-note">Order before {SHOP.cutoff} for same-day delivery · Delivering to {SHOP.area}</p>
        </fieldset>

        <fieldset>
          <legend className="eyebrow ink">Recipient</legend>
          <label className="field">
            Recipient name
            <input value={form.name} onChange={setField('name')} placeholder="e.g. Anna" autoComplete="off" />
            {errors.name && <span className="err">{errors.name}</span>}
          </label>
          <div className="grid-2">
            <label className="field">
              Phone number
              <input type="tel" value={form.phone} onChange={setField('phone')} placeholder="09xx xxx xxx" />
              {errors.phone && <span className="err">{errors.phone}</span>}
            </label>
            <label className="field">
              Delivery address
              <input value={form.address} onChange={setField('address')} placeholder="Street, district" />
              {errors.address && <span className="err">{errors.address}</span>}
            </label>
          </div>
        </fieldset>

        <label className="field">
          <span className="eyebrow ink">Card message</span>
          <textarea rows="3" maxLength="120" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Write a few words to the recipient…" />
        </label>

        <div className="od-foot">
          <div className="od-total">
            <span className="eyebrow ink">Subtotal</span>
            <span className="serif">{money(total)}</span>
          </div>
          <button className="btn-dark" onClick={send}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 3.5h12v8H7l-3 2.5v-2.5H2z" stroke="#e2c48f" fill="none" strokeWidth="1.3" strokeLinejoin="round" />
            </svg>
            Send order via Zalo
          </button>
          <p className="od-note" role="status">
            {sent
              ? 'Order copied. Paste it into the Zalo chat that just opened to send it.'
              : 'Tapping send copies your order and opens our Zalo. We will confirm and send the final price on Zalo.'}
          </p>
        </div>
      </aside>
    </div>
  )
}
