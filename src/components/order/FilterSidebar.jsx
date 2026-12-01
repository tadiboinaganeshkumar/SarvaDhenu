import { useEffect, useState } from 'react'
import { Check, ChevronDown, SlidersHorizontal, Star, X } from 'lucide-react'
import './FilterSidebar.css'

const formatPrice = (value) => `₹${value.toLocaleString('en-IN')}`

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(max-width: 1024px)').matches
  })

  useEffect(() => {
    const query = window.matchMedia('(max-width: 1024px)')
    const handleChange = (event) => setIsMobile(event.matches)
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  return isMobile
}

function FilterSection({ title, badge, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <section className={`filter-section${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="filter-section__toggle"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="filter-section__toggle-meta">
          {badge != null && <span className="filter-section__badge">{badge}</span>}
          <ChevronDown size={16} aria-hidden="true" />
        </span>
      </button>
      {open && <div className="filter-section__body">{children}</div>}
    </section>
  )
}

function FilterSidebar({
  categories,
  categoryCounts,
  totalCount,
  brands,
  brandCounts,
  activeCategory,
  onSelectCategory,
  selectedBrands,
  onToggleBrand,
  priceRange,
  priceBounds,
  onPriceChange,
  minRating,
  onRatingChange,
  sizes,
  selectedSize,
  onSizeChange,
  inStockOnly,
  onToggleInStock,
  onClearAll,
  activeFilterCount,
  resultCount,
  isOpen,
  onClose,
}) {
  const isMobile = useIsMobile()
  const hiddenOnMobile = isMobile && !isOpen

  return (
    <>
      <div
        className={`order-filter-backdrop${isOpen ? ' is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`filter-sidebar${isOpen ? ' is-open' : ''}`}
        aria-label="Filter products"
        aria-hidden={hiddenOnMobile || undefined}
        inert={hiddenOnMobile ? '' : undefined}
      >
        <div className="filter-sidebar__head">
          <h2>
            <SlidersHorizontal size={18} aria-hidden="true" />
            Filters
            {activeFilterCount > 0 && <span className="filter-sidebar__count">{activeFilterCount}</span>}
          </h2>
          <button
            type="button"
            className="filter-sidebar__close"
            onClick={onClose}
            aria-label="Close filters"
          >
            <X size={20} />
          </button>
        </div>

        <p className="filter-sidebar__summary">
          <strong>{resultCount}</strong> of {totalCount} products
        </p>

        <FilterSection title="Category" badge={activeCategory !== 'all' ? 1 : null}>
          <div className="filter-category-list">
            <button
              type="button"
              className={`filter-category${activeCategory === 'all' ? ' is-active' : ''}`}
              onClick={() => onSelectCategory('all')}
              aria-pressed={activeCategory === 'all'}
            >
              <span className="filter-category__check" aria-hidden="true">
                {activeCategory === 'all' && <Check size={12} strokeWidth={3} />}
              </span>
              <span className="filter-category__label">All Products</span>
              <span className="filter-category__count">{totalCount}</span>
            </button>

            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                className={`filter-category${activeCategory === category.slug ? ' is-active' : ''}`}
                onClick={() => onSelectCategory(category.slug)}
                aria-pressed={activeCategory === category.slug}
              >
                <span className="filter-category__check" aria-hidden="true">
                  {activeCategory === category.slug && <Check size={12} strokeWidth={3} />}
                </span>
                <span className="filter-category__label">{category.label}</span>
                <span className="filter-category__count">{categoryCounts[category.slug] ?? 0}</span>
              </button>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Brand" badge={selectedBrands.length || null}>
          <div className="filter-check-list">
            {brands.map((brand) => {
              const checked = selectedBrands.includes(brand)
              return (
                <label key={brand} className="filter-check">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleBrand(brand)}
                  />
                  <span className="filter-check__box" aria-hidden="true">
                    {checked && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span className="filter-check__label">{brand}</span>
                  <span className="filter-check__count">{brandCounts[brand] ?? 0}</span>
                </label>
              )
            })}
          </div>
        </FilterSection>

        <FilterSection title="Price">
          <div className="filter-price">
            <div className="filter-price__values">
              <span>{formatPrice(priceRange[0])}</span>
              <span className="filter-price__dash" aria-hidden="true">
                to
              </span>
              <span>{formatPrice(priceRange[1])}</span>
            </div>

            <label className="filter-price__slider">
              <span>Minimum price</span>
              <input
                type="range"
                min={priceBounds.min}
                max={priceBounds.max}
                step={10}
                value={priceRange[0]}
                onChange={(event) =>
                  onPriceChange([
                    Math.min(Number(event.target.value), priceRange[1]),
                    priceRange[1],
                  ])
                }
                aria-label="Minimum price"
              />
            </label>

            <label className="filter-price__slider">
              <span>Maximum price</span>
              <input
                type="range"
                min={priceBounds.min}
                max={priceBounds.max}
                step={10}
                value={priceRange[1]}
                onChange={(event) =>
                  onPriceChange([
                    priceRange[0],
                    Math.max(Number(event.target.value), priceRange[0]),
                  ])
                }
                aria-label="Maximum price"
              />
            </label>

            <div className="filter-price__bounds">
              <span>{formatPrice(priceBounds.min)}</span>
              <span>{formatPrice(priceBounds.max)}</span>
            </div>
          </div>
        </FilterSection>

        <FilterSection title="Customer Rating" badge={minRating > 0 ? 1 : null}>
          <div className="filter-rating-list">
            {[
              { value: 0, label: 'All ratings' },
              { value: 4, label: '4 stars & above' },
              { value: 3, label: '3 stars & above' },
            ].map((option) => (
              <label key={option.value} className="filter-rating">
                <input
                  type="radio"
                  name="order-rating-filter"
                  value={option.value}
                  checked={minRating === option.value}
                  onChange={() => onRatingChange(option.value)}
                />
                <span className="filter-rating__dot" aria-hidden="true" />
                <span className="filter-rating__label">
                  {option.value === 0 ? (
                    option.label
                  ) : (
                    <>
                      <span className="filter-rating__stars">
                        {option.value}
                        <Star size={11} strokeWidth={0} fill="currentColor" aria-hidden="true" />
                      </span>
                      {' '}&amp; above
                    </>
                  )}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Size / Quantity" badge={selectedSize !== 'all' ? 1 : null}>
          <label className="filter-select">
            <span className="filter-select__label">Pack size</span>
            <select value={selectedSize} onChange={(event) => onSizeChange(event.target.value)}>
              <option value="all">All sizes</option>
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
        </FilterSection>

        <FilterSection title="Availability" badge={inStockOnly ? 1 : null}>
          <label className="filter-check filter-check--single">
            <input type="checkbox" checked={inStockOnly} onChange={onToggleInStock} />
            <span className="filter-check__box" aria-hidden="true">
              {inStockOnly && <Check size={12} strokeWidth={3} />}
            </span>
            <span className="filter-check__label">In stock only</span>
          </label>
        </FilterSection>

        <div className="filter-sidebar__actions">
          <button
            type="button"
            className="filter-sidebar__clear"
            onClick={onClearAll}
            disabled={activeFilterCount === 0}
          >
            Clear All Filters
          </button>
          <button type="button" className="filter-sidebar__apply" onClick={onClose}>
            Show {resultCount} products
          </button>
        </div>
      </aside>
    </>
  )
}

export default FilterSidebar
