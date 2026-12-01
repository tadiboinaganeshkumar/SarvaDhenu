import { Sparkles } from 'lucide-react'
import './CategoryNavigation.css'

function CategoryNavigation({ categories, counts, images, activeCategory, onSelect, totalCount }) {
  return (
    <section className="category-nav" aria-labelledby="category-nav-title">
      <div className="category-nav__head">
        <h2 id="category-nav-title">Shop by Category</h2>
        <span className="category-nav__hint">Fresh picks across every collection</span>
      </div>

      <div className="category-nav__track">
        <button
          type="button"
          className={`category-chip${activeCategory === 'all' ? ' is-active' : ''}`}
          onClick={() => onSelect('all')}
          aria-pressed={activeCategory === 'all'}
        >
          <span className="category-chip__media category-chip__media--all" aria-hidden="true">
            <Sparkles size={26} strokeWidth={1.5} />
          </span>
          <span className="category-chip__label">All Products</span>
          <span className="category-chip__count">{totalCount} items</span>
        </button>

        {categories.map((category) => {
          const image = images[category.slug]
          return (
            <button
              key={category.slug}
              type="button"
              className={`category-chip${activeCategory === category.slug ? ' is-active' : ''}`}
              onClick={() => onSelect(category.slug)}
              aria-pressed={activeCategory === category.slug}
            >
              <span className="category-chip__media">
                {image ? (
                  <img src={image} alt="" loading="lazy" decoding="async" />
                ) : (
                  <Sparkles size={24} strokeWidth={1.5} aria-hidden="true" />
                )}
              </span>
              <span className="category-chip__label">{category.navLabel}</span>
              <span className="category-chip__count">
                {counts[category.slug] ?? 0} {counts[category.slug] === 1 ? 'item' : 'items'}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default CategoryNavigation
