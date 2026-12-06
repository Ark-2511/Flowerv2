import { useState } from 'react'
import { useOrder } from '../orderContext.js'
import { SHOP } from '../data.js'

const NAV = [
  { page: 'home', href: '#/', label: 'Home' },
  { page: 'bo-suu-tap', href: '#/bo-suu-tap', label: 'Collections' },
  { page: 'tat-ca-mau', href: '#/tat-ca-mau', label: 'All bouquets' },
]

export function Logo() {
  return (
    <a href="#/" className="logo" aria-label="Hoa Flower – Home">
      <span className="logo-name">{SHOP.name}</span>
      <span className="logo-sub">{SHOP.sub}</span>
    </a>
  )
}

export default function Header({ current, overlay }) {
  const { openOrder } = useOrder()
  const [open, setOpen] = useState(false)
  const active = current === 'mau' ? 'tat-ca-mau' : current

  return (
    <header className={`site-header ${overlay ? 'is-overlay' : ''} ${open ? 'menu-open' : ''}`}>
      <Logo />
      <nav aria-label="Main menu" className="main-nav" id="main-nav">
        {NAV.map((n) => (
          <a
            key={n.page}
            href={n.href}
            aria-current={active === n.page ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {n.label}
          </a>
        ))}
        <span className="nav-disabled" aria-disabled="true" title="Coming soon">
          About
        </span>
      </nav>
      <button className="btn-outline header-cta" onClick={() => openOrder()}>
        Order
      </button>
      <button
        className="menu-toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">
          {open ? (
            <path d="M4 1l14 12M18 1L4 13" stroke="currentColor" fill="none" strokeWidth="1.4" />
          ) : (
            <path d="M1 1h20M7 7h14M1 13h20" stroke="currentColor" fill="none" strokeWidth="1.4" />
          )}
        </svg>
      </button>
    </header>
  )
}
