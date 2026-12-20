'use client'

import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Gift,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react'
import { formatRupees, type Product } from '@/lib/catalog'
import type { ClientProfile, OrderRecord } from './storefront-modals'

export type CartItem = {
  product: Product
  quantity: number
  size: string
}

const FREE_SHIPPING_THRESHOLD = 4000

export function CartDrawer({
  cart,
  profile,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onRecordOrder,
  onOpenOrders,
  onExplore,
}: {
  cart: CartItem[]
  profile: ClientProfile
  onClose: () => void
  onUpdateQuantity: (index: number, delta: number) => void
  onRemoveItem: (index: number) => void
  onClearCart: () => void
  onRecordOrder: (order: OrderRecord) => void
  onOpenOrders: () => void
  onExplore: () => void
}) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag')
  const [giftWrap, setGiftWrap] = useState(true)
  const [giftNote, setGiftNote] = useState('')
  const [promoCode, setPromoCode] = useState('')
  const [appliedDiscount, setAppliedDiscount] = useState(0)
  const [promoStatus, setPromoStatus] = useState('')

  const [recipient, setRecipient] = useState(profile.name || '')
  const [email, setEmail] = useState(profile.email || '')
  const [phone, setPhone] = useState(profile.phone || '')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'CARD' | 'COD'>('UPI')
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null)

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const discountAmount = Math.round(subtotal * appliedDiscount)
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 190
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee)
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))

  function applyPromo() {
    const clean = promoCode.trim().toUpperCase()
    if (clean === 'ATELIER10' || clean === 'MAKKUTTY10') {
      setAppliedDiscount(0.1)
      setPromoStatus('10% Private Privilege applied')
    } else if (clean === '') {
      setAppliedDiscount(0)
      setPromoStatus('')
    } else {
      setPromoStatus('Try code ATELIER10 for 10% off')
    }
  }

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault()
    const randomNum = Math.floor(1000 + Math.random() * 9000)
    const order: OrderRecord = {
      id: `MK-2026-${randomNum}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      items: cart.map((item) => ({ ...item })),
      total: grandTotal,
      recipient: recipient || 'Atelier Guest',
      city: city || 'India',
      paymentMethod,
      giftWrap,
    }
    onRecordOrder(order)
    setConfirmedOrder(order)
    onClearCart()
    setStep('confirmed')
  }

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <aside className="side-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="drawer-header">
          <div>
            <span className="eyebrow">
              {step === 'bag'
                ? 'YOUR SELECTION'
                : step === 'checkout'
                  ? 'ATELIER CHECKOUT'
                  : 'ORDER CONFIRMED'}
            </span>
            <h2 id="cart-title">
              {step === 'bag' ? (
                <>
                  Your Bag <span>({cartCount})</span>
                </>
              ) : step === 'checkout' ? (
                'Private Delivery'
              ) : (
                'Thank You'
              )}
            </h2>
          </div>
          <button className="icon-button" aria-label="Close shopping bag" onClick={onClose}>
            <X />
          </button>
        </div>

        {step === 'confirmed' && confirmedOrder ? (
          <div className="empty-cart" style={{ textAlign: 'left', alignItems: 'flex-start' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'var(--ink)',
                color: 'var(--gold-light)',
                display: 'grid',
                placeItems: 'center',
                marginBottom: 16,
              }}
            >
              <Check size={22} />
            </div>
            <span className="eyebrow">ATELIER REFERENCE · #{confirmedOrder.id}</span>
            <h3 style={{ maxWidth: 'none', margin: '8px 0 8px' }}>
              Your Makkutty pieces are being prepared.
            </h3>
            <p style={{ marginBottom: 18 }}>
              Dispatched in our complimentary keepsake linen box to{' '}
              <strong>
                {confirmedOrder.recipient}, {confirmedOrder.city}
              </strong>
              .
            </p>
            <div
              style={{
                width: '100%',
                padding: 14,
                background: 'var(--paper)',
                border: '1px solid var(--line)',
                marginBottom: 22,
                fontSize: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span>Total Paid ({confirmedOrder.paymentMethod})</span>
                <strong>{formatRupees(confirmedOrder.total)}</strong>
              </div>
              <div style={{ color: 'var(--stone)', fontSize: 11 }}>
                {confirmedOrder.items.length} item(s) ·{' '}
                {confirmedOrder.giftWrap ? 'Complimentary Linen Gift Box' : 'Standard Packing'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, width: '100%' }}>
              <button
                type="button"
                className="button button-dark"
                style={{ flex: 1 }}
                onClick={() => {
                  onClose()
                  onOpenOrders()
                }}
              >
                VIEW IN PORTAL
              </button>
              <button
                type="button"
                className="button button-outline"
                onClick={onClose}
              >
                DONE
              </button>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={32} strokeWidth={1.2} />
            <h3>A little room for something lovely.</h3>
            <p>Your Makkutty garment bag is waiting for its first piece.</p>
            <button
              type="button"
              className="button button-dark"
              onClick={() => {
                onClose()
                onExplore()
              }}
            >
              EXPLORE THE COLLECTION <ArrowRight size={15} />
            </button>
          </div>
        ) : step === 'bag' ? (
          <>
            <div className="shipping-meter">
              <div className="shipping-meter-text">
                <span>
                  {subtotal >= FREE_SHIPPING_THRESHOLD
                    ? 'Complimentary Express Insured Delivery unlocked'
                    : `Add ${formatRupees(FREE_SHIPPING_THRESHOLD - subtotal)} for complimentary express delivery`}
                </span>
                <span>{shippingProgress}%</span>
              </div>
              <div className="shipping-bar-bg">
                <div className="shipping-bar-fill" style={{ width: `${shippingProgress}%` }} />
              </div>
            </div>

            <div className="cart-items">
              {cart.map((item, index) => (
                <div className="cart-item" key={`${item.product.id}-${item.size}`}>
                  <img src={item.product.image} alt={item.product.name} />
                  <div className="cart-item-info">
                    <span>{item.product.category.toUpperCase()}</span>
                    <h3>{item.product.name}</h3>
                    <span>
                      Size: {item.size} · {formatRupees(item.product.price)}
                    </span>
                    <div className="cart-item-actions">
                      <div className="cart-item-quantity">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(index, -1)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                        >
                          <Minus size={12} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(index, 1)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => onRemoveItem(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <strong style={{ fontSize: 12.5 }}>
                    {formatRupees(item.product.price * item.quantity)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="cart-extras">
              <label className="gift-toggle">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                />
                <Gift size={14} style={{ color: 'var(--gold-dark)' }} />
                <span>Complimentary Linen Keepsake Gift Box</span>
              </label>
              {giftWrap && (
                <input
                  className="gift-note-input"
                  placeholder="Add a handwritten atelier card note (optional)..."
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                />
              )}
              <div>
                <div className="promo-row">
                  <input
                    className="promo-input"
                    placeholder="Privilege code (try ATELIER10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <button type="button" className="promo-btn" onClick={applyPromo}>
                    APPLY
                  </button>
                </div>
                {promoStatus && (
                  <p style={{ margin: '5px 0 0', fontSize: 11, color: 'var(--gold-dark)' }}>
                    {promoStatus}
                  </p>
                )}
              </div>
            </div>

            <div className="cart-summary">
              <div className="summary-line">
                <span>SUBTOTAL</span>
                <span>{formatRupees(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="summary-line" style={{ color: 'var(--gold-dark)' }}>
                  <span>PRIVILEGE (10%)</span>
                  <span>-{formatRupees(discountAmount)}</span>
                </div>
              )}
              <div className="summary-line">
                <span>EXPRESS DELIVERY</span>
                <span>{shippingFee === 0 ? 'COMPLIMENTARY' : formatRupees(shippingFee)}</span>
              </div>
              <div className="summary-line total">
                <span>TOTAL</span>
                <span>{formatRupees(grandTotal)}</span>
              </div>

              <button
                type="button"
                className="button button-dark"
                style={{ width: '100%', justifyContent: 'space-between', marginBottom: 8 }}
                onClick={() => setStep('checkout')}
              >
                <span>PROCEED TO CHECKOUT · {formatRupees(grandTotal)}</span>
                <ArrowRight size={15} />
              </button>

              <a
                className="button button-outline"
                style={{ width: '100%', minHeight: 40, justifyContent: 'space-between', marginBottom: 6 }}
                href={`https://wa.me/919800000000?text=${encodeURIComponent(
                  `Hello Makkutty Atelier! I would like to order: ${cart
                    .map((i) => `${i.product.name} (${i.size} x${i.quantity})`)
                    .join(', ')} — Total ${formatRupees(grandTotal)}`
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <span>ORDER VIA WHATSAPP CONCIERGE</span>
                <Sparkles size={14} />
              </a>

              <button
                type="button"
                className="underlined-link"
                style={{ width: '100%', justifyContent: 'center', marginTop: 6, borderBottom: 0 }}
                onClick={onClose}
              >
                <ArrowLeft size={13} /> CONTINUE SHOPPING
              </button>
            </div>
          </>
        ) : (
          <form className="atelier-form" onSubmit={handlePlaceOrder}>
            <button
              type="button"
              onClick={() => setStep('bag')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                border: 0,
                background: 'transparent',
                padding: 0,
                fontSize: 10.5,
                letterSpacing: '0.12em',
                color: 'var(--stone)',
                cursor: 'pointer',
                marginBottom: 4,
              }}
            >
              <ArrowLeft size={13} /> BACK TO BAG
            </button>

            <div className="atelier-field">
              <label htmlFor="chk-name">RECIPIENT NAME</label>
              <input
                id="chk-name"
                required
                placeholder="Full name"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div className="atelier-field">
                <label htmlFor="chk-email">EMAIL</label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="atelier-field">
                <label htmlFor="chk-phone">PHONE</label>
                <input
                  id="chk-phone"
                  required
                  placeholder="+91 98..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="atelier-field">
              <label htmlFor="chk-address">DELIVERY ADDRESS</label>
              <input
                id="chk-address"
                required
                placeholder="House / Suite, Street, Landmark"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div className="atelier-field">
              <label htmlFor="chk-city">CITY & PIN CODE</label>
              <input
                id="chk-city"
                required
                placeholder="Mumbai 400001"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div className="atelier-field">
              <label>PAYMENT PREFERENCE</label>
              <div className="payment-options">
                {(['UPI', 'CARD', 'COD'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    className={`payment-option${paymentMethod === method ? ' is-active' : ''}`}
                    onClick={() => setPaymentMethod(method)}
                  >
                    {method === 'COD' ? 'PAY ON DELIVERY' : method}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                marginTop: 'auto',
                paddingTop: 14,
                borderTop: '1px solid var(--line)',
              }}
            >
              <div className="summary-line total">
                <span>ORDER TOTAL</span>
                <span>{formatRupees(grandTotal)}</span>
              </div>
              <button
                type="submit"
                className="button button-dark"
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span>CONFIRM ORDER · {formatRupees(grandTotal)}</span>
                <ShieldCheck size={16} />
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  )
}

export function WishlistDrawer({
  savedProducts,
  onClose,
  onRemoveWishlist,
  onMoveToBag,
  onOpenProduct,
}: {
  savedProducts: Product[]
  onClose: () => void
  onRemoveWishlist: (productId: string) => void
  onMoveToBag: (product: Product, size: string) => void
  onOpenProduct: (product: Product) => void
}) {
  const [pickedSizes, setPickedSizes] = useState<Record<string, string>>({})

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <aside className="side-drawer" role="dialog" aria-modal="true" aria-labelledby="wishlist-title">
        <div className="drawer-header">
          <div>
            <span className="eyebrow">CURATED FAVORITES</span>
            <h2 id="wishlist-title">
              Saved Pieces <span>({savedProducts.length})</span>
            </h2>
          </div>
          <button className="icon-button" aria-label="Close wishlist" onClick={onClose}>
            <X />
          </button>
        </div>

        {savedProducts.length === 0 ? (
          <div className="empty-cart">
            <Heart size={32} strokeWidth={1.2} />
            <h3>Your private edit is waiting.</h3>
            <p>Tap the heart on any piece to curate your personal wishlist.</p>
            <button type="button" className="button button-dark" onClick={onClose}>
              CONTINUE BROWSING <ArrowRight size={15} />
            </button>
          </div>
        ) : (
          <div className="cart-items">
            {savedProducts.map((product) => {
              const selectedSize =
                pickedSizes[product.id] || (product.sizes.includes('M') ? 'M' : product.sizes[0])
              return (
                <div className="cart-item" key={product.id}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      onClose()
                      onOpenProduct(product)
                    }}
                  />
                  <div className="cart-item-info">
                    <span>{product.category.toUpperCase()}</span>
                    <button
                      type="button"
                      onClick={() => {
                        onClose()
                        onOpenProduct(product)
                      }}
                      style={{
                        border: 0,
                        background: 'transparent',
                        padding: 0,
                        fontFamily: 'var(--font-serif)',
                        fontSize: 17,
                        fontWeight: 500,
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                    >
                      {product.name}
                    </button>
                    <span style={{ color: 'var(--gold-dark)', marginTop: 2 }}>
                      {formatRupees(product.price)}
                    </span>

                    <div style={{ display: 'flex', gap: 4, marginTop: 8, flexWrap: 'wrap' }}>
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setPickedSizes({ ...pickedSizes, [product.id]: s })}
                          className="quick-size-pill"
                          style={
                            selectedSize === s
                              ? { background: 'var(--ink)', color: 'var(--ivory)', borderColor: 'var(--ink)' }
                              : undefined
                          }
                        >
                          {s}
                        </button>
                      ))}
                    </div>

                    <div className="cart-item-actions" style={{ marginTop: 10 }}>
                      <button
                        type="button"
                        className="button button-dark"
                        style={{ minHeight: 32, padding: '0 12px', fontSize: 9 }}
                        onClick={() => onMoveToBag(product, selectedSize)}
                      >
                        MOVE TO BAG ({selectedSize})
                      </button>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => onRemoveWishlist(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </aside>
    </div>
  )
}
