import { SHOP } from '../data.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <span className="logo is-static">
        <span className="logo-name">{SHOP.name}</span>
        <span className="logo-sub">{SHOP.sub}</span>
      </span>
      <span>
        <span className="footer-label">Address</span> {SHOP.address}
      </span>
      <span>
        <span className="footer-label">Hotline · Zalo</span> {SHOP.phone}
      </span>
      <span className="footer-copy">© {new Date().getFullYear()} Hoa Flower</span>
    </footer>
  )
}
