import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  const studioAddress = 'Kulasekaram Thuckalay RD, Kanyakumari, Tamil Nadu 629166, India'
  const directionsUrl =
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(studioAddress)}`

  return (
    <footer className="footer wrap">
      <hr className="rule" />
      <div className="footer-grid">
        <div data-reveal>
          <div className="footer-mark">AURA</div>
          <p className="footer-tag">Architecture · Interior · Landscape</p>
        </div>

        <div className="footer-col" data-reveal style={{ '--reveal-delay': '100ms' }}>
          <span className="eyebrow">Studio</span>
          <Link to="/projects">Projects</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-directions"
          >
            Get directions
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="footer-col" data-reveal style={{ '--reveal-delay': '200ms' }}>
          <span className="eyebrow">Connect</span>
          <a href="https://www.instagram.com/aura.architecture.studio/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:hello@aurastudio.in">hello@aurastudio.in</a>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} AURA Architecture Studio</p>
    </footer>
  )
}
