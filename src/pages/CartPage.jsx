import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './CartPage.css'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart()

  if (items.length === 0) {
    return (
      <div className="cart-empty-page container">
        <div className="cart-empty-content">
          <div className="cart-empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/shop" className="btn btn-dark">Start Shopping</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="page-header">
        <div className="container">
          <h1>Shopping Cart</h1>
          <nav className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Cart</span>
          </nav>
        </div>
      </div>

      <div className="container section">
        <div className="cart-layout">
          {/* Table */}
          <div className="cart-main">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map(({ product, quantity }) => (
                  <tr key={product.slug}>
                    <td className="cart-product-td">
                      <Link to={`/product/${product.slug}`} className="cart-item-link">
                        <img src={product.images[0]} alt={product.name} />
                        <span className="cart-item-name">{product.name}</span>
                      </Link>
                    </td>
                    <td className="cart-price-td">${product.price.toFixed(2)}</td>
                    <td className="cart-qty-td">
                      <div className="quantity-selector sm">
                        <button onClick={() => updateQuantity(product.slug, quantity - 1)}>-</button>
                        <span>{quantity}</span>
                        <button onClick={() => updateQuantity(product.slug, quantity + 1)}>+</button>
                      </div>
                    </td>
                    <td className="cart-subtotal-td">${(product.price * quantity).toFixed(2)}</td>
                    <td className="cart-remove-td">
                      <button className="cart-remove-btn" onClick={() => removeFromCart(product.slug)}>✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <div className="cart-actions">
              <Link to="/shop" className="btn btn-outline">Continue Shopping</Link>
              <button className="btn btn-outline" onClick={() => window.location.reload()}>Update Cart</button>
            </div>
          </div>

          {/* Summary */}
          <aside className="cart-sidebar">
            <div className="cart-summary">
              <h3>Cart Totals</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Free Shipping</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <button className="btn btn-dark btn-block" style={{ width: '100%', marginTop: 20 }}>
                Proceed to Checkout
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
