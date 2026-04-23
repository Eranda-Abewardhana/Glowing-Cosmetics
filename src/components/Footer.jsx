import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand-name">Gl<span>o</span>wing</div>
            <p className="footer-desc">
              We believe beauty begins with healthy skin. Our clean, non-toxic formulas are crafted to bring out your natural glow — for everyone.
            </p>
            <div className="footer-socials">
              {['f', 'ig', 'tw', 'pt'].map((s, i) => (
                <a key={i} href="#" className="footer-social" aria-label={s}>{s.charAt(0).toUpperCase()}</a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Shop', href: '/shop' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact', href: '/contact' },
                { label: 'FAQ', href: '/faq' },
              ].map(l => <li key={l.label}><Link to={l.href}>{l.label}</Link></li>)}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="footer-col-title">Help</h4>
            <ul className="footer-links">
              {[
                'Track Your Order',
                'Returns & Exchanges',
                'Shipping Info',
                'Payment Methods',
                'Privacy Policy',
                'Terms of Service',
              ].map(l => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="footer-col-title">Newsletter</h4>
            <p style={{ fontSize: 14, marginBottom: 18, lineHeight: 1.7 }}>
              Subscribe to get exclusive offers, beauty tips, and early access to new products.
            </p>
            <form className="footer-subscribe-form" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                className="footer-subscribe-input"
                placeholder="Your email address"
                aria-label="Email for newsletter"
              />
              <button type="submit" className="footer-subscribe-btn">→</button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Glowing. All rights reserved.</span>
          <div className="footer-payments">
            {['Visa', 'MC', 'Amex', 'PayPal'].map(p => (
              <span key={p} className="footer-payment-icon">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
