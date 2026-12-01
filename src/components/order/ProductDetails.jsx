import { useEffect, useRef, useState } from 'react'
import { Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'
import './ProductDetails.css'

const formatPrice = (value) => `₹${value.toLocaleString('en-IN')}`
const MAX_QUANTITY = 20

function ProductDetails({ product, onClose }) {
  const [quantity, setQuantity] = useState(1)
  const closeRef = useRef(null)
  const { addItem, toggleWishlist, wishlistSet, quantityById } = useCart()
  const { showToast } = useToast()
  const isWished = wishlistSet.has(product.id)
  const inCart = quantityById[product.id] ?? 0

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const handleAdd = () => {
    if (!product.inStock) return
    addItem(product.id, quantity)
    showToast(`${quantity} × ${product.name} added to cart`)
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
    if (image.dataset.fallback === 'true') return
    image.dataset.fallback = 'true'
    image.src = product.image
  }

  return (
    <div className="details-backdrop" onClick={onClose}>
      <div
        className="details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`product-details-title-${product.id}`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="details-modal__close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={20} />
        </button>

        <div className="details-media">
          <img
            src={product.thumbnail}
            alt={product.name}
            onError={handleImageError}
            decoding="async"
          />
          {product.discount > 0 && (
            <span className="details-media__discount">{product.discount}% off</span>
          )}
        </div>

        <div className="details-content">
          <p className="details-content__eyebrow">
            {product.brand}
            <span aria-hidden="true">·</span>
            {product.categoryLabel}
          </p>

          <h2 id={`product-details-title-${product.id}`}>{product.name}</h2>

          <div className="details-content__rating">
            <span className="details-content__rating-pill">
              {product.rating.toFixed(1)}
              <Star size={12} strokeWidth={0} fill="currentColor" aria-hidden="true" />
            </span>
            <span>{product.reviewCount} ratings</span>
            <span className="details-content__demo">demo ratings</span>
          </div>

          <div className="details-content__price">
            <span className="details-content__current">{formatPrice(product.price)}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="details-content__mrp">{formatPrice(product.originalPrice)}</span>
                <span className="details-content__save">
                  Save {formatPrice(product.originalPrice - product.price)}
                </span>
              </>
            )}
          </div>
          <p className="details-content__tax">Inclusive of all taxes · {product.size} pack</p>

          <p className="details-content__description">{product.description}</p>

          <dl className="details-content__facts">
            <div>
              <dt>Product type</dt>
              <dd>{product.productType}</dd>
            </div>
            <div>
              <dt>Size / quantity</dt>
              <dd>{product.size}</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd className={product.inStock ? 'is-in-stock' : 'is-out-of-stock'}>
                {product.inStock ? 'In stock' : 'Out of stock'}
              </dd>
            </div>
          </dl>

          <div className="details-content__buy">
            <div className="details-quantity">
              <span className="details-quantity__label">Quantity</span>
              <div className="details-quantity__control">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.min(MAX_QUANTITY, current + 1))}
                  disabled={quantity >= MAX_QUANTITY}
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            <button
              type="button"
              className="details-content__add"
              onClick={handleAdd}
              disabled={!product.inStock}
            >
              <ShoppingBag size={17} aria-hidden="true" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>

            <button
              type="button"
              className={`details-content__wishlist${isWished ? ' is-active' : ''}`}
              onClick={handleWishlist}
              aria-pressed={isWished}
            >
              <Heart size={17} fill={isWished ? 'currentColor' : 'none'} aria-hidden="true" />
              {isWished ? 'Saved' : 'Save'}
            </button>
          </div>

          {inCart > 0 && (
            <p className="details-content__in-cart">
              {inCart} already in your cart. Adding {quantity} more would make {inCart + quantity}.
            </p>
          )}

          <ul className="details-content__assurances">
            <li>
              <Truck size={16} aria-hidden="true" /> Free delivery on orders over ₹499
            </li>
            <li>
              <ShieldCheck size={16} aria-hidden="true" /> Carefully packed, farm-fresh dispatch
            </li>
          </ul>

          <p className="details-content__disclaimer">
            Demonstration listing — product names, brands, prices, ratings and availability are
            sample data for this store preview.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
