import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import './ProductPage.css'
import { useState, useEffect } from 'react'

export default function ProductPage() {
  const { slug } = useParams()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  
  const product = products.find(p => p.slug === slug)
  
  // Related products (same category, excluding current)
  const related = products
    .filter(p => p.category === product?.category && p.slug !== slug)
    .slice(0, 4)

  useEffect(() => {
    window.scrollTo(0, 0)
    setQuantity(1)
  }, [slug])

  if (!product) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/shop" className="btn btn-dark" style={{ marginTop: 20 }}>Back to Shop</Link>
      </div>
    )
  }

  return (
    <div className="product-page">
      <div className="container">
        <nav className="breadcrumb" style={{ marginBottom: 40 }}>
          <Link to="/">Home</Link> <span>/</span> <Link to="/shop">Shop</Link> <span>/</span> <span>{product.name}</span>
        </nav>

        <div className="product-details-grid">
          {/* Images */}
          <div className="product-images">
            {product.images.map((img, i) => (
              <div key={i} className="product-image-wrap">
                <img src={img} alt={`${product.name} ${i + 1}`} />
              </div>
            ))}
          </div>

          {/* Info */}
          <div className="product-info-sticky">
            <div className="product-header">
              <span className="product-cat">{product.category}</span>
              <h1 className="product-title">{product.name}</h1>
              <div className="product-meta">
                <div className="stars">
                  {'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}
                </div>
                <span className="review-count">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <div className="product-price-large">
              {product.originalPrice && (
                <span className="price-old">${product.originalPrice.toFixed(2)}</span>
              )}
              <span className="price-current">${product.price.toFixed(2)}</span>
            </div>

            <p className="product-description">
              {product.description}
            </p>

            <div className="product-actions-large">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
              <button 
                className="btn btn-dark btn-add-to-cart"
                onClick={() => addToCart(product, quantity)}
              >
                Add to Cart
              </button>
            </div>

            <div className="product-extra-info">
              <div className="info-item">
                <strong>SKU:</strong> <span>G-{product.id}00{product.id}</span>
              </div>
              <div className="info-item">
                <strong>Tags:</strong> <span>{product.tags.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="related-products section">
            <div className="section-heading">
              <h2>You May Also Like</h2>
            </div>
            <div className="product-grid">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
