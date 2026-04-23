import { useState, useRef } from 'react'
import { featuredProducts } from '../data/products'
import ProductCard from './ProductCard'
import './FeaturedProducts.css'

const VISIBLE = 4

export default function FeaturedProducts() {
  const [index, setIndex] = useState(0)
  const total = featuredProducts.length
  const maxIndex = Math.max(0, total - VISIBLE)

  const prev = () => setIndex(i => Math.max(0, i - 1))
  const next = () => setIndex(i => Math.min(maxIndex, i + 1))

  const translateX = -(index * (100 / VISIBLE))

  return (
    <section className="featured-products section" id="featured">
      <div className="container">
        <div className="section-heading">
          <h2 className="featured-heading-title">Our Featured Products</h2>
          <p className="featured-heading-desc">Get the skin you want to feel</p>
        </div>

        <div className="product-carousel-inner">
          <div className="product-carousel-track">
            <div
              className="product-carousel-slides"
              style={{ transform: `translateX(${translateX}%)` }}
            >
              {featuredProducts.map(product => (
                <div key={product.id} className="product-carousel-slide">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          {index > 0 && (
            <button className="carousel-btn carousel-btn--prev" onClick={prev} aria-label="Previous">
              <svg width="8" height="14" viewBox="0 0 8 14"><path stroke="currentColor" strokeWidth="1.5" fill="none" d="M7,1L1,7l6,6"/></svg>
            </button>
          )}
          {index < maxIndex && (
            <button className="carousel-btn carousel-btn--next" onClick={next} aria-label="Next">
              <svg width="8" height="14" viewBox="0 0 8 14"><path stroke="currentColor" strokeWidth="1.5" fill="none" d="M1,1l6,6L1,13"/></svg>
            </button>
          )}
        </div>

        <div className="carousel-dots">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              className={`carousel-dot ${i === index ? 'carousel-dot--active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Page ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
