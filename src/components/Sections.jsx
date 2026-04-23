import { Link } from 'react-router-dom'
import './Sections.css'

export function BannerRow() {
  const banners = [
    {
      bg: 'https://glowing.g5plus.net/main/wp-content/uploads/2021/10/banner-01.jpg',
      subtitle: 'New Collection',
      title: 'Intensive Glow C+ Serum',
      desc: 'Makeup with extended range in colors for every human.',
      btn: 'Explore More',
      href: '/shop',
    },
    {
      bg: 'https://glowing.g5plus.net/main/wp-content/uploads/2021/10/banner-02.jpg',
      subtitle: '25% Off Everything',
      title: 'Makeup for Every Human',
      desc: 'Nourish your skin with natural botanicals',
      btn: 'Shop Sale',
      href: '/shop',
    },
  ]

  return (
    <div className="banner-row">
      {banners.map((b, i) => (
        <div key={i} className="banner">
          <div className="banner-bg" style={{ backgroundImage: `url(${b.bg})` }} />
          <div className="banner-overlay" />
          <div className="banner-content">
            <span className="banner-subtitle">{b.subtitle}</span>
            <h3 className="banner-title">{b.title}</h3>
            <p className="banner-desc">{b.desc}</p>
            <Link to={b.href} className="btn btn-light" style={{ padding: '10px 24px', fontSize: 12 }}>{b.btn}</Link>
          </div>
        </div>
      ))}
    </div>
  )
}

export function IconBoxes() {
  const items = [
    { icon: '🚚', title: 'Free Shipping', desc: 'On all orders over $50' },
    { icon: '♻️', title: 'Clean Formula', desc: 'Non-toxic, eco-friendly ingredients' },
    { icon: '💳', title: 'Easy Payment', desc: 'Secure checkout, all cards accepted' },
    { icon: '↩️', title: 'Free Returns', desc: '30-day hassle-free returns' },
  ]
  return (
    <section className="icon-boxes">
      <div className="icon-boxes-grid">
        {items.map((item, i) => (
          <div key={i} className="icon-box-item">
            <span className="icon-box-icon">{item.icon}</span>
            <h4 className="icon-box-title">{item.title}</h4>
            <p className="icon-box-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Testimonials() {
  const items = [
    {
      quote: '"',
      text: 'This is hands down the best skincare line I\'ve ever used. My skin has never looked better and I get compliments daily!',
      name: 'Sarah M.',
      stars: '★★★★★',
    },
    {
      quote: '"',
      text: 'I love how the products are made with clean ingredients. The shield shampoo transformed my hair in just two weeks.',
      name: 'Emma K.',
      stars: '★★★★★',
    },
    {
      quote: '"',
      text: 'Amazing results! I was skeptical at first but after trying the facial oil, I\'m a convert. Highly recommend to everyone.',
      name: 'Lily T.',
      stars: '★★★★★',
    },
  ]
  return (
    <section className="section brand-logos-section" id="testimonials">
      <div className="container">
        <div className="section-heading">
          <h2>What Our Customers Say</h2>
          <p>Real reviews from real customers</p>
        </div>
        <div className="brand-logos-grid">
          {items.map((item, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-quote">{item.quote}</div>
              <p className="testimonial-text">{item.text}</p>
              <div style={{ color: '#f5c518', marginBottom: 12, fontSize: 14 }}>{item.stars}</div>
              <strong style={{ fontSize: 14, color: 'var(--accent)' }}>{item.name}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CustomerFavorites({ products }) {
  return (
    <section className="customer-fav">
      <div className="container">
        <div className="customer-fav-grid">
          {/* Big banner */}
          <div className="customer-fav-banner">
            <div
              className="customer-fav-banner-bg"
              style={{ backgroundImage: 'url(https://glowing.g5plus.net/main/wp-content/uploads/2021/10/banner-21.jpg)' }}
            />
            <div className="customer-fav-banner-content">
              <h4>Empower Yourself</h4>
              <p>Get the skin you want to feel</p>
              <Link to="/shop" className="btn btn-light" style={{ padding: '10px 24px', fontSize: 12 }}>Explore More</Link>
            </div>
          </div>
          {/* Products */}
          <div>
            <div className="section-heading" style={{ textAlign: 'left', marginBottom: 30 }}>
              <h2 style={{ textAlign: 'left' }}>Our Best Sellers</h2>
              <p>Products our customers love the most</p>
            </div>
            <div className="customer-fav-products">
              {products.slice(0, 6).map(product => (
                <div key={product.id}>
                  {/* Inline mini product */}
                  <Link to={`/shop/${product.slug}`} style={{ display: 'block' }}>
                    <div style={{ background: '#f9f9f9', marginBottom: 10, overflow: 'hidden', borderRadius: 4 }}>
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', transition: 'transform 0.4s ease', display: 'block' }}
                        onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                        onMouseLeave={e => e.target.style.transform = ''}
                      />
                    </div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent)', marginBottom: 4 }}>{product.name}</p>
                    <p style={{ fontSize: 14, color: 'var(--primary)' }}>${product.price.toFixed(2)}</p>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
