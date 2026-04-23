import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Navbar.css'

const navLinks = [
  {
    label: 'Home', href: '/',
    dropdown: [
      { label: 'Home 01', href: '/' },
      { label: 'Shop', href: '/shop' },
    ],
  },
  {
    label: 'Elements', href: '#',
    dropdown: [
      { label: 'Product Carousel', href: '/shop' },
      { label: 'Testimonials', href: '/' },
      { label: 'Banners', href: '/' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    label: 'Shop', href: '/shop',
    dropdown: [
      { label: 'Shop Catalog', href: '/shop' },
      { label: 'Cart', href: '/cart' },
      { label: 'Checkout', href: '/cart' },
      { label: 'My Account', href: '/' },
    ],
  },
  {
    label: 'Blog', href: '/blog',
    dropdown: [
      { label: 'Blog Grid', href: '/blog' },
      { label: 'Blog Standard', href: '/blog' },
    ],
  },
  {
    label: 'Pages', href: '#',
    dropdown: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
]

function NavItem({ item }) {
  const location = useLocation()
  const isActive = location.pathname === item.href
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  return (
    <li
      ref={ref}
      className="nav-item"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        to={item.href}
        className={`nav-item-link ${isActive ? 'active' : ''}`}
        onClick={() => setOpen(false)}
      >
        {item.label}
        {item.dropdown && <span className="nav-arrow">▾</span>}
      </Link>
      {item.dropdown && (
        <div className="nav-dropdown">
          {item.dropdown.map(d => (
            <Link key={d.label} to={d.href} onClick={() => setOpen(false)}>{d.label}</Link>
          ))}
        </div>
      )}
    </li>
  )
}

function MobileNavItem({ item, onSelect }) {
  const [expanded, setExpanded] = useState(false)
  const hasDropdown = item.dropdown && item.dropdown.length > 0

  return (
    <div className="mobile-nav-item">
      <div className="mobile-nav-link" onClick={() => hasDropdown ? setExpanded(!expanded) : onSelect()}>
        {hasDropdown ? (
          <span>{item.label}</span>
        ) : (
          <Link to={item.href} onClick={onSelect}>{item.label}</Link>
        )}
        {hasDropdown && (
          <span style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }}>▾</span>
        )}
      </div>
      {hasDropdown && (
        <div className={`mobile-nav-dropdown ${expanded ? 'mobile-nav-dropdown--open' : ''}`}>
          {item.dropdown.map(d => (
            <Link key={d.label} to={d.href} onClick={onSelect}>
              {d.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

function MiniCart({ onClose }) {
  const { items, cartTotal, removeFromCart } = useCart()
  const navigate = useNavigate()
  const ref = useRef(null)
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose() }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [onClose])
  return (
    <div className="mini-cart" ref={ref}>
      {items.length === 0 ? (
        <div className="mini-cart-empty">
          <p>Your cart is empty.</p>
          <Link to="/shop" className="btn btn-outline" style={{ padding: '8px 20px', fontSize: 12, marginTop: 12 }} onClick={onClose}>Shop Now</Link>
        </div>
      ) : (
        <>
          {items.map(({ product, quantity }) => (
            <div key={product.slug} className="mini-cart-item">
              <img src={product.images[0]} alt={product.name} className="mini-cart-img" />
              <div className="mini-cart-info">
                <p className="mini-cart-name">{product.name}</p>
                <p className="mini-cart-qty">{quantity} × ${product.price.toFixed(2)}</p>
              </div>
              <button className="mini-cart-remove" onClick={() => removeFromCart(product.slug)} aria-label="Remove">×</button>
            </div>
          ))}
          <div className="mini-cart-footer">
            <div className="mini-cart-total">
              <span>Total:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="mini-cart-actions">
              <button className="mini-cart-btn" onClick={() => { navigate('/cart'); onClose() }}>View Cart</button>
              <button className="mini-cart-btn" onClick={onClose}>Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { cartCount } = useCart()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { setMobileOpen(false); setSearchOpen(false); setCartOpen(false) }, [location])

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="top">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            Gl<span>o</span>wing
          </Link>

          {/* Nav links */}
          <ul className="navbar-nav navbar-nav-main">
            {navLinks.map(item => <NavItem key={item.label} item={item} />)}
          </ul>

          {/* Icons */}
          <div className="navbar-icons">
            {/* Search */}
            <button className="nav-icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 25 25" fill="none">
                <path fill="currentColor" d="M16.963,15.664c1.21-1.302,1.957-3.041,1.957-4.955c0-4.021-3.271-7.293-7.293-7.293c-4.021,0-7.292,3.271-7.292,7.293c0,4.021,3.271,7.292,7.292,7.292c1.747,0,3.352-0.619,4.609-1.647l4.871,4.59l0.686-0.729L16.963,15.664z M5.334,10.709c0-3.47,2.823-6.293,6.292-6.293s6.293,2.823,6.293,6.293c0,3.469-2.823,6.292-6.293,6.292S5.334,14.179,5.334,10.709z"/>
              </svg>
            </button>

            {/* Cart */}
            <button className="nav-icon-btn" onClick={() => setCartOpen(o => !o)} aria-label="Cart" id="cart-btn">
              <svg width="16" height="20" viewBox="2 1.844 16 21.561" fill="none">
                <path fill="currentColor" d="M14.295,7.404v-1.51c0-0.041-0.05-4.05-4.342-4.05c-3.092,0-4.139,2.505-4.263,3.875v1.685H2v16h16v-16H14.295z M6.688,5.765c0.011-0.119,0.303-2.921,3.265-2.921c3.227,0,3.34,2.739,3.342,3.05v1.51H6.688V5.765z M17,22.404H3v-14h2.69v4c-0.133,0.13-0.216,0.311-0.216,0.512c0,0.396,0.321,0.717,0.716,0.717c0.396,0,0.717-0.32,0.717-0.717c0-0.201-0.083-0.382-0.217-0.512l-0.001-4h6.606v4c-0.133,0.13-0.217,0.311-0.217,0.512c0,0.396,0.32,0.717,0.717,0.717c0.395,0,0.717-0.32,0.717-0.717c0-0.201-0.084-0.381-0.217-0.512v-4H17V22.404z"/>
              </svg>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            {cartOpen && <MiniCart onClose={() => setCartOpen(false)} />}

            {/* Hamburger */}
            <button className="nav-icon-btn navbar-hamburger" onClick={() => setMobileOpen(true)} aria-label="Menu">
              <div className="hamburger-line" />
              <div className="hamburger-line" />
              <div className="hamburger-line" />
            </button>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="search-overlay">
          <div className="search-overlay-inner">
            <button className="search-close-btn" onClick={() => setSearchOpen(false)} aria-label="Close">✕</button>
            <input autoFocus type="text" placeholder="Search products..." />
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}>
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-logo">Glowing</span>
          <button className="mobile-close" onClick={() => setMobileOpen(false)}>✕</button>
        </div>
        <nav className="mobile-nav">
          {navLinks.map(item => (
            <MobileNavItem key={item.label} item={item} onSelect={() => setMobileOpen(false)} />
          ))}
        </nav>
      </div>
      {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />}
    </>
  )
}
