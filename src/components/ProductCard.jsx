import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './ProductCard.css'

function Stars({ rating }) {
  return (
    <div className="product-card-stars" aria-label={`Rated ${rating} out of 5`}>
      {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
    </div>
  )
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <article className="product-card">
      <Link to={`/shop/${product.slug}`}>
        <div className="product-card-img-wrap">
          <img src={product.images[0]} alt={product.name} loading="lazy" />
          {product.images[1] && (
            <img src={product.images[1]} alt={product.name} className="product-card-img-secondary" loading="lazy" />
          )}
          {product.badge && (
            <div className="product-card-badge">
              <span className={`badge ${product.badge === 'SALE' ? 'badge-sale' : ''}`}>{product.badge}</span>
            </div>
          )}
          <div className="product-card-actions" onClick={e => e.preventDefault()}>
            <button
              className="product-card-btn"
              onClick={() => addToCart(product)}
              id={`add-to-cart-${product.id}`}
            >
              Add to Cart
            </button>
            <button className="product-card-wishlist" aria-label="Add to wishlist">♡</button>
          </div>
        </div>
      </Link>
      <div className="product-card-info">
        <div className="product-card-price">
          {product.originalPrice && (
            <span className="product-card-price-old">${product.originalPrice.toFixed(2)}</span>
          )}
          <span className={product.originalPrice ? 'product-card-price-sale' : ''}>
            ${product.price.toFixed(2)}
          </span>
        </div>
        <h2 className="product-card-name">
          <Link to={`/shop/${product.slug}`}>{product.name}</Link>
        </h2>
        <Stars rating={product.rating} />
      </div>
    </article>
  )
}
