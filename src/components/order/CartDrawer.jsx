import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'
import EmptyState from './EmptyState'
import './Cart.css'

const formatPrice = (value) => `₹${value.toLocaleString('en-IN')}`

function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    savings,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isCartOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeCart()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isCartOpen, closeCart])

  const handleRemove = (item) => {
    removeItem(item.id)
    showToast(`${item.name} removed from cart`, { tone: 'info' })
  }

  const handleCheckout = () => {
    showToast('This is a demo store — checkout and payment are not enabled.', { tone: 'info' })
  }

  return (
    <>
      <div
        className={`cart-backdrop${isCartOpen ? ' is-open' : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        className={`cart-drawer${isCartOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        aria-hidden={!isCartOpen || undefined}
      >
        <header className="cart-drawer__head">
          <h2>
            <ShoppingBag size={19} aria-hidden="true" />
            Your Cart
            <span className="cart-drawer__count">{itemCount}</span>
          </h2>
          <button type="button" className="cart-drawer__close" onClick={closeCart} aria-label="Close cart">
            <X size={20} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="cart-drawer__empty">
            <EmptyState
              icon={ShoppingBag}
              title="Your cart is empty"
              message="Every cart starts with something good. Browse the marketplace and add your favourites."
              actionLabel="Browse products"
              onAction={() => {
                closeCart()
                navigate('/order')
              }}
            />
          </div>
        ) : (
          <>
            <div className="cart-drawer__items">
              {items.map((item) => (
                <article key={item.id} className="cart-item">
                  <Link
                    to={`/order?category=${item.category}`}
                    className="cart-item__media"
                    onClick={closeCart}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img src={item.thumbnail} alt="" loading="lazy" />
                  </Link>

                  <div className="cart-item__info">
                    <p className="cart-item__brand">{item.brand}</p>
                    <p className="cart-item__name">{item.name}</p>
                    <p className="cart-item__meta">
                      {item.size}
                      {item.productType ? ` · ${item.productType}` : ''}
                    </p>

                    <div className="cart-item__bottom">
                      <div className="cart-quantity">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus size={13} />
                        </button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= 20}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <span className="cart-item__price">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="cart-item__remove"
                    onClick={() => handleRemove(item)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 size={15} />
                  </button>
                </article>
              ))}
            </div>

            <footer className="cart-drawer__footer">
              {savings > 0 && (
                <p className="cart-drawer__savings">
                  You save {formatPrice(savings)} on this order
                </p>
              )}

              <div className="cart-drawer__row">
                <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                <span className="cart-drawer__total">{formatPrice(subtotal)}</span>
              </div>
              <p className="cart-drawer__note">Delivery calculated at checkout · Demo store</p>

              <button type="button" className="cart-drawer__checkout" onClick={handleCheckout}>
                Proceed to Checkout
              </button>

              <div className="cart-drawer__actions">
                <button type="button" className="cart-drawer__continue" onClick={closeCart}>
                  Continue shopping
                </button>
                <button type="button" className="cart-drawer__clear" onClick={clearCart}>
                  Clear cart
                </button>
              </div>
            </footer>
          </>
        )}
      </aside>
    </>
  )
}

export default CartDrawer
