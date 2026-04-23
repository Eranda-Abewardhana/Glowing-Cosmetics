import { useState, useMemo } from 'react'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import './ShopPage.css'

const PER_PAGE = 9

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [sort, setSort] = useState('default')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let list = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory)
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [activeCategory, sort])

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const catCounts = categories.reduce((acc, cat) => {
    acc[cat] = cat === 'All' ? products.length : products.filter(p => p.category === cat).length
    return acc
  }, {})

  return (
    <>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Shop</h1>
          <nav className="breadcrumb">
            <a href="/">Home</a> <span>/</span> <span>Shop</span>
          </nav>
        </div>
      </div>

      <section className="shop-page">
        <div className="container">
          <div className="shop-layout">
            {/* Sidebar */}
            <aside className="shop-sidebar">
              <div className="sidebar-widget">
                <h3 className="sidebar-title">Categories</h3>
                <ul className="sidebar-cats">
                  {categories.map(cat => (
                    <li key={cat}>
                      <button
                        className={activeCategory === cat ? 'active' : ''}
                        onClick={() => { setActiveCategory(cat); setPage(1) }}
                      >
                        {cat} <span className="count">({catCounts[cat]})</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Main */}
            <main className="shop-main" id="shop-results">
              <div className="shop-toolbar">
                <p className="shop-count">Showing {filtered.length} result{filtered.length !== 1 ? 's' : ''}</p>
                <select
                  className="shop-sort"
                  value={sort}
                  onChange={e => { setSort(e.target.value); setPage(1) }}
                  aria-label="Sort products"
                >
                  <option value="default">Default Sorting</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Sort by Name</option>
                </select>
              </div>

              <div className="product-grid">
                {paginated.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="pagination" role="navigation" aria-label="Pagination">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      className={`page-btn ${page === i + 1 ? 'active' : ''}`}
                      onClick={() => { setPage(i + 1); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                      aria-label={`Page ${i + 1}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>
      </section>
    </>
  )
}
