import { memo } from 'react'
import { Heart, Plus, ShoppingBag, Star } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'
import './ProductCard.css'

const formatPrice = (value) => `₹${value.toLocaleString('en-IN')}`

function ProductCard({ product, onOpen }) {
  const { addItem, toggleWishlist, wishlistSet, quantityById } = useCart()
  const { showToast } = useToast()
  const inCart = quantityById[product.id] ?? 0
  const isWished = wishlistSet.has(product.id)

  const handleAdd = () => {
    if (!product.inStock) return
    addItem(product.id, 1)
    showToast(`${product.name} added to cart`)
  }

  const handleWishlist = () => {
    toggleWishlist(product.id)
    showToast(
      isWished ? `${product.name} removed from wishlist` : `${product.name} saved to wishlist`,
      { tone: 'wishlist' },
    )
  }

  const handleImageError = (event) => {
    const image = event.currentTarget
    if (image.dataset.fallback === 'true') {
      image.style.visibility = 'hidden'
      return
    }
    image.dataset.fallback = 'true'
    image.src = product.image
  }

  return (
    <article className={`product-card${product.inStock ? '' : ' product-card--sold-out'}`}>
      <button
        type="button"
        className="product-card__media"
        onClick={() => onOpen(product)}
        aria-label={`View ${product.name}`}
      >
        <img
          className="product-card__image"
          src={product.thumbnail}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onError={handleImageError}
        />
        {product.discount > 0 && (
          <span className="product-card__discount">{product.discount}% off</span>
        )}
        {!product.inStock && <span className="product-card__sold-out">Out of stock</span>}
      </button>

      <button
        type="button"
        className={`product-card__wishlist${isWished ? ' is-active' : ''}`}
        onClick={handleWishlist}
        aria-label={isWished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        aria-pressed={isWished}
      >
        <Heart size={17} strokeWidth={1.9} fill={isWished ? 'currentColor' : 'none'} />
      </button>

      <div className="product-card__body">
        <p className="product-card__brand">{product.brand}</p>

        <button type="button" className="product-card__name" onClick={() => onOpen(product)}>
          {product.name}
        </button>

        <p className="product-card__meta">
          <span>{product.productType}</span>
          <span className="product-card__size">{product.size}</span>
        </p>

        <div className="product-card__rating" aria-label={`Rated ${product.rating} out of 5`}>
          <span className="product-card__rating-pill">
            {product.rating.toFixed(1)}
            <Star size={11} strokeWidth={0} fill="currentColor" aria-hidden="true" />
          </span>
          <span className="product-card__reviews">({product.reviewCount})</span>
          <span className="product-card__demo-tag">demo</span>
        </div>

        <div className="product-card__price-row">
          <span className="product-card__price">{formatPrice(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="product-card__mrp">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        <button
          type="button"
          className={`product-card__add${inCart > 0 ? ' is-in-cart' : ''}`}
          onClick={handleAdd}
          disabled={!product.inStock}
        >
          {product.inStock ? (
            <>
              {inCart > 0 ? <ShoppingBag size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
              <span>{inCart > 0 ? `In cart · ${inCart}` : 'Add to Cart'}</span>
            </>
          ) : (
            <span>Out of Stock</span>
          )}
        </button>
      </div>
    </article>
  )
}

export default memo(ProductCard)
