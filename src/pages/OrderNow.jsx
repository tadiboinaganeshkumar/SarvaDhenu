import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ChevronRight,
  Leaf,
  Package,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  X,
} from 'lucide-react'
import { brands, categories, categoryMap, priceBounds, products, sizes } from '../data/products'
import CategoryNavigation from '../components/order/CategoryNavigation'
import FilterSidebar from '../components/order/FilterSidebar'
import ProductGrid from '../components/order/ProductGrid'
import ProductDetails from '../components/order/ProductDetails'
import SortDropdown from '../components/order/SortDropdown'
import EmptyState from '../components/order/EmptyState'
import './OrderNow.css'

const DEFAULT_PRICE_RANGE = [priceBounds.min, priceBounds.max]
const PAGE_TITLE = 'Order Now'

function normaliseSearchText(value) {
  return value.toLowerCase().replace(/\s+/g, ' ').trim()
}

function OrderNow() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [selectedBrands, setSelectedBrands] = useState([])
  const [priceRange, setPriceRange] = useState(DEFAULT_PRICE_RANGE)
  const [minRating, setMinRating] = useState(0)
  const [selectedSize, setSelectedSize] = useState('all')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sort, setSort] = useState('recommended')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState(null)

  const requestedCategory = searchParams.get('category')
  const activeCategory = requestedCategory && categoryMap[requestedCategory] ? requestedCategory : 'all'
  const activeCategoryMeta = activeCategory === 'all' ? null : categoryMap[activeCategory]

  const categoryCounts = useMemo(() => {
    const counts = {}
    products.forEach((product) => {
      counts[product.category] = (counts[product.category] ?? 0) + 1
    })
    return counts
  }, [])

  const brandCounts = useMemo(() => {
    const counts = {}
    products.forEach((product) => {
      counts[product.brand] = (counts[product.brand] ?? 0) + 1
    })
    return counts
  }, [])

  const categoryImages = useMemo(() => {
    const images = {}
    products.forEach((product) => {
      if (!images[product.category]) images[product.category] = product.thumbnail
    })
    return images
  }, [])

  const updateCategory = useCallback(
    (slug) => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)
          if (slug === 'all') next.delete('category')
          else next.set('category', slug)
          return next
        },
        { replace: false },
      )
    },
    [setSearchParams],
  )

  const handleSelectCategory = useCallback(
    (slug) => {
      updateCategory(slug)
      setFiltersOpen(false)
    },
    [updateCategory],
  )

  const toggleBrand = useCallback((brand) => {
    setSelectedBrands((current) =>
      current.includes(brand) ? current.filter((item) => item !== brand) : [...current, brand],
    )
  }, [])

  const handleClearAll = useCallback(() => {
    setSearch('')
    setSelectedBrands([])
    setPriceRange(DEFAULT_PRICE_RANGE)
    setMinRating(0)
    setSelectedSize('all')
    setInStockOnly(false)
    updateCategory('all')
  }, [updateCategory])

  const handleClearSearch = useCallback(() => setSearch(''), [])

  const openProduct = useCallback((product) => setActiveProduct(product), [])
  const closeProduct = useCallback(() => setActiveProduct(null), [])

  const filteredProducts = useMemo(() => {
    const query = normaliseSearchText(search)

    return products.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) return false
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false
      if (minRating > 0 && product.rating < minRating) return false
      if (selectedSize !== 'all' && product.size !== selectedSize) return false
      if (inStockOnly && !product.inStock) return false

      if (query) {
        const haystack = normaliseSearchText(
          `${product.name} ${product.brand} ${product.categoryLabel} ${product.productType} ${product.size}`,
        )
        if (!haystack.includes(query)) return false
      }

      return true
    })
  }, [activeCategory, search, selectedBrands, priceRange, minRating, selectedSize, inStockOnly])

  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts]

    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
        break
      case 'newest':
        sorted.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))
        break
      default:
        sorted.sort((a, b) => a.featuredRank - b.featuredRank)
    }

    return sorted
  }, [filteredProducts, sort])

  const priceChanged =
    priceRange[0] !== priceBounds.min || priceRange[1] !== priceBounds.max

  const activeFilterCount =
    (activeCategory !== 'all' ? 1 : 0) +
    selectedBrands.length +
    (minRating > 0 ? 1 : 0) +
    (selectedSize !== 'all' ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (priceChanged ? 1 : 0)

  const hasAnyFilterOrSearch = activeFilterCount > 0 || search.trim().length > 0

  const activeChips = useMemo(() => {
    const chips = []

    if (search.trim()) {
      chips.push({
        key: 'search',
        label: `“${search.trim()}”`,
        onRemove: () => setSearch(''),
      })
    }

    if (activeCategoryMeta) {
      chips.push({
        key: `category-${activeCategory}`,
        label: activeCategoryMeta.label,
        onRemove: () => updateCategory('all'),
      })
    }

    selectedBrands.forEach((brand) => {
      chips.push({
        key: `brand-${brand}`,
        label: brand,
        onRemove: () => toggleBrand(brand),
      })
    })

    if (priceChanged) {
      chips.push({
        key: 'price',
        label: `₹${priceRange[0].toLocaleString('en-IN')} – ₹${priceRange[1].toLocaleString('en-IN')}`,
        onRemove: () => setPriceRange(DEFAULT_PRICE_RANGE),
      })
    }

    if (minRating > 0) {
      chips.push({
        key: 'rating',
        label: `${minRating}★ & above`,
        onRemove: () => setMinRating(0),
      })
    }

    if (selectedSize !== 'all') {
      chips.push({
        key: 'size',
        label: selectedSize,
        onRemove: () => setSelectedSize('all'),
      })
    }

    if (inStockOnly) {
      chips.push({
        key: 'stock',
        label: 'In stock only',
        onRemove: () => setInStockOnly(false),
      })
    }

    return chips
  }, [
    search,
    activeCategoryMeta,
    activeCategory,
    selectedBrands,
    priceChanged,
    priceRange,
    minRating,
    selectedSize,
    inStockOnly,
    toggleBrand,
    updateCategory,
  ])

  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const heading = activeCategoryMeta ? activeCategoryMeta.label : 'Explore Our Products'
  const subtitle = activeCategoryMeta
    ? activeCategoryMeta.description
    : 'A curated marketplace of fresh dairy, farm care and cow-based essentials — browse every collection in one place.'
  const resultNoun = sortedProducts.length === 1 ? 'product' : 'products'

  return (
    <main className="order-page">
      <section className="order-hero">
        <div className="container">
          <nav className="order-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to="/order">Order Now</Link>
            {activeCategoryMeta && (
              <>
                <ChevronRight size={13} aria-hidden="true" />
                <span aria-current="page">{activeCategoryMeta.label}</span>
              </>
            )}
          </nav>

          <div className="order-hero__grid">
            <div className="order-hero__copy">
              <p className="order-hero__eyebrow">
                <Leaf size={14} aria-hidden="true" /> SarvaDhenu Marketplace
              </p>
              <h1>{heading}</h1>
              <p className="order-hero__subtitle">{subtitle}</p>
              <div className="order-hero__stats">
                <span className="order-hero__stat">
                  <Package size={15} aria-hidden="true" />
                  {products.length} products available
                </span>
                <span className="order-hero__stat">
                  <ShieldCheck size={15} aria-hidden="true" />
                  Farm-fresh daily picks
                </span>
              </div>
            </div>

            <div className="order-hero__shop">
              <div className="order-search" role="search">
                <Search size={19} className="order-search__icon" aria-hidden="true" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search milk, ghee, brands or pack sizes…"
                  aria-label="Search products"
                />
                {search && (
                  <button
                    type="button"
                    className="order-search__clear"
                    onClick={handleClearSearch}
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              <div className="order-hero__trust">
                <span>
                  <Truck size={14} aria-hidden="true" /> Free delivery over ₹499
                </span>
                <span>
                  <ShieldCheck size={14} aria-hidden="true" /> Secure packaging
                </span>
              </div>
            </div>
          </div>

          <CategoryNavigation
            categories={categories}
            counts={categoryCounts}
            images={categoryImages}
            activeCategory={activeCategory}
            onSelect={handleSelectCategory}
            totalCount={products.length}
          />
        </div>
      </section>

      <div className="container order-layout">
        <FilterSidebar
          categories={categories}
          categoryCounts={categoryCounts}
          totalCount={products.length}
          brands={brands}
          brandCounts={brandCounts}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          selectedBrands={selectedBrands}
          onToggleBrand={toggleBrand}
          priceRange={priceRange}
          priceBounds={priceBounds}
          onPriceChange={setPriceRange}
          minRating={minRating}
          onRatingChange={setMinRating}
          sizes={sizes}
          selectedSize={selectedSize}
          onSizeChange={setSelectedSize}
          inStockOnly={inStockOnly}
          onToggleInStock={() => setInStockOnly((current) => !current)}
          onClearAll={handleClearAll}
          activeFilterCount={activeFilterCount}
          resultCount={filteredProducts.length}
          isOpen={filtersOpen}
          onClose={() => setFiltersOpen(false)}
        />

        <div className="order-main">
          <div className="order-results">
            <div className="order-results__head">
              <div>
                <p className="order-results__eyebrow">{PAGE_TITLE}</p>
                <h2>
                  {activeCategoryMeta ? `${activeCategoryMeta.label} collection` : 'All products'}
                </h2>
              </div>

              <div className="order-results__controls">
                <button
                  type="button"
                  className="order-results__filter-btn"
                  onClick={() => setFiltersOpen(true)}
                  aria-label="Open filters"
                >
                  <SlidersHorizontal size={16} aria-hidden="true" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="order-results__filter-count">{activeFilterCount}</span>
                  )}
                </button>

                <SortDropdown value={sort} onChange={setSort} />
              </div>
            </div>

            <div className="order-results__meta">
              <p>
                Showing <strong>{sortedProducts.length}</strong> {resultNoun}
                {activeCategoryMeta ? ` in ${activeCategoryMeta.label}` : ''}
              </p>
              {activeChips.length > 0 && (
                <button type="button" className="order-results__clear" onClick={handleClearAll}>
                  Clear all filters
                </button>
              )}
            </div>

            {activeChips.length > 0 && (
              <div className="order-chips" aria-label="Active filters">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    className="order-chip"
                    onClick={chip.onRemove}
                  >
                    <span>{chip.label}</span>
                    <X size={12} aria-hidden="true" />
                    <span className="sr-only">Remove filter</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <ProductGrid
            products={sortedProducts}
            onOpen={openProduct}
            emptyState={
              <EmptyState
                icon={Package}
                title={search.trim() ? 'No products match your search' : 'No products found'}
                message={
                  search.trim()
                    ? `We could not find anything for “${search.trim()}”. Try a different product, brand or pack size.`
                    : 'No products match the selected filters right now. Clear a few filters to see more of the collection.'
                }
                actionLabel={
                  search.trim()
                    ? 'Clear search'
                    : hasAnyFilterOrSearch
                      ? 'Clear all filters'
                      : undefined
                }
                onAction={search.trim() ? handleClearSearch : handleClearAll}
                secondaryLabel={search.trim() && hasAnyFilterOrSearch ? 'Clear all filters' : undefined}
                onSecondary={search.trim() && hasAnyFilterOrSearch ? handleClearAll : undefined}
              />
            }
          />
        </div>
      </div>

      {activeProduct && (
        <ProductDetails key={activeProduct.id} product={activeProduct} onClose={closeProduct} />
      )}
    </main>
  )
}

export default OrderNow
