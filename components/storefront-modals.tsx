'use client'

import { useState } from 'react'
import {
  ArrowRight,
  Calendar,
  Check,
  Crown,
  Heart,
  MapPin,
  Minus,
  Package,
  Plus,
  Ruler,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import {
  ATELIER_CHAPTERS,
  formatRupees,
  PRODUCTS,
  SIZE_GUIDE_DATA,
  type Product,
} from '@/lib/catalog'

export type OrderRecord = {
  id: string
  date: string
  items: { product: Product; size: string; quantity: number }[]
  total: number
  recipient: string
  city: string
  paymentMethod: string
  giftWrap: boolean
}

export type ClientProfile = {
  name: string
  email: string
  phone: string
  preferredSize: string
}

export type LookShowcase = {
  title: string
  subtitle: string
  location?: string
  image: string
  story: string
  productIds: string[]
  instagramLink?: boolean
}

export function QuickViewModal({
  product,
  isSaved,
  initialTab = 'details',
  onClose,
  onAddToCart,
  onToggleWishlist,
  onOpenConcierge,
}: {
  product: Product
  isSaved: boolean
  initialTab?: 'details' | 'craft' | 'size'
  onClose: () => void
  onAddToCart: (product: Product, size: string, quantity: number) => void
  onToggleWishlist: (productId: string) => void
  onOpenConcierge: (prefillSubject: string) => void
}) {
  const [activeImage, setActiveImage] = useState(product.image)
  const [activeTab, setActiveTab] = useState<'details' | 'craft' | 'size'>(initialTab)
  const [size, setSize] = useState(product.sizes.includes('M') ? 'M' : product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [unit, setUnit] = useState<'in' | 'cm'>('in')

  const galleryImages = [product.image, product.altImage]

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="qv-title">
        <button className="modal-close icon-button" aria-label="Close quick view" onClick={onClose}>
          <X />
        </button>

        <div className="quick-view-gallery">
          <div className="quick-view-main-img">
            <img src={activeImage} alt={product.name} />
            {product.tag && <span className="product-tag">{product.tag}</span>}
          </div>
          <div className="quick-view-thumbs" aria-label="Product angles">
            {galleryImages.map((img, idx) => (
              <button
                key={img + idx}
                type="button"
                className={`quick-view-thumb${activeImage === img ? ' is-active' : ''}`}
                onClick={() => setActiveImage(img)}
                aria-label={`View image ${idx + 1} of ${product.name}`}
              >
                <img src={img} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="quick-view-info">
          <span className="eyebrow">
            <span className="eyebrow-rule" /> {product.category.toUpperCase()} · {product.origin}
          </span>
          <h2 id="qv-title">{product.name}</h2>
          <p className="quick-view-price">
            {formatRupees(product.price)}
            {product.compareAtPrice && (
              <span className="product-compare">{formatRupees(product.compareAtPrice)}</span>
            )}
          </p>

          <div className="qv-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'details'}
              className={`qv-tab${activeTab === 'details' ? ' is-active' : ''}`}
              onClick={() => setActiveTab('details')}
            >
              THE PIECE
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'craft'}
              className={`qv-tab${activeTab === 'craft' ? ' is-active' : ''}`}
              onClick={() => setActiveTab('craft')}
            >
              FABRIC & CARE
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'size'}
              className={`qv-tab${activeTab === 'size' ? ' is-active' : ''}`}
              onClick={() => setActiveTab('size')}
            >
              SIZE GUIDE
            </button>
          </div>

          {activeTab === 'details' && (
            <div className="qv-panel">
              <p style={{ margin: '0 0 10px' }}>{product.description}</p>
              <div className="product-color-chip" style={{ color: 'var(--ink)', fontSize: 12 }}>
                <span className="color-dot" style={{ background: product.colorHex }} />
                <span>
                  Colorway: <strong>{product.colorway}</strong>
                </span>
              </div>
            </div>
          )}

          {activeTab === 'craft' && (
            <div className="qv-panel">
              <p style={{ margin: '0 0 8px', color: 'var(--ink)' }}>
                <strong>{product.fabric}</strong>
              </p>
              <p style={{ margin: '0 0 8px' }}>{product.craftNote}</p>
              <ul className="qv-spec-list">
                {product.care.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'size' && (
            <div className="qv-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: 'var(--ink)' }}>
                  <Ruler size={13} style={{ display: 'inline', marginRight: 5 }} />
                  Relaxed Atelier Resort Fit
                </span>
                <div className="unit-toggle" role="group" aria-label="Measurement unit">
                  <button
                    type="button"
                    className={unit === 'in' ? 'is-active' : ''}
                    onClick={() => setUnit('in')}
                  >
                    IN
                  </button>
                  <button
                    type="button"
                    className={unit === 'cm' ? 'is-active' : ''}
                    onClick={() => setUnit('cm')}
                  >
                    CM
                  </button>
                </div>
              </div>
              <table className="size-table">
                <thead>
                  <tr>
                    <th>SIZE</th>
                    <th>CHEST</th>
                    <th>WAIST</th>
                    <th>SHOULDER</th>
                    <th>LENGTH</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE_DATA[unit].map((row) => (
                    <tr key={row.size}>
                      <td>
                        <strong>{row.size}</strong>
                      </td>
                      <td>{row.chest}</td>
                      <td>{row.waist}</td>
                      <td>{row.shoulder}</td>
                      <td>{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="field-label">
            <span>SELECT SIZE · {size}</span>
            <button type="button" onClick={() => setActiveTab('size')}>
              OPEN SIZE GUIDE
            </button>
          </div>
          <div className="size-options">
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                className={size === option ? 'size-selected' : ''}
                aria-pressed={size === option}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="field-label">
            <span>QUANTITY</span>
            <span style={{ color: 'var(--stone)', fontWeight: 400 }}>COMPLIMENTARY GIFT BOX</span>
          </div>
          <div className="quantity-row">
            <div className="quantity-control">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
            <button
              type="button"
              className="button button-outline"
              style={{ flex: 1, minHeight: 40 }}
              onClick={() => onToggleWishlist(product.id)}
              aria-pressed={isSaved}
            >
              <Heart size={15} fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'SAVED TO WISHLIST' : 'SAVE PIECE'}
            </button>
          </div>

          <div className="qv-cta-stack">
            <button
              type="button"
              className="button button-dark"
              style={{ width: '100%', justifyContent: 'space-between' }}
              onClick={() => onAddToCart(product, size, quantity)}
            >
              <span>ADD TO BAG · {formatRupees(product.price * quantity)}</span>
              <ShoppingBag size={16} />
            </button>
            <div className="qv-secondary-row">
              <button
                type="button"
                className="button button-outline"
                style={{ minHeight: 40, padding: '0 12px', fontSize: 9.5 }}
                onClick={() =>
                  onOpenConcierge(`Bespoke Fit / Partner Sizing Enquiry: ${product.name}`)
                }
              >
                PRIVATE CONCIERGE
              </button>
              <a
                className="button button-outline"
                style={{ minHeight: 40, padding: '0 12px', fontSize: 9.5 }}
                href={`https://wa.me/919800000000?text=${encodeURIComponent(
                  `Hello Makkutty Atelier! I would like to enquire about ${product.name} (Size ${size}).`
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                WHATSAPP ATELIER <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function LookbookModal({
  look,
  onClose,
  onSelectProduct,
  onQuickAdd,
}: {
  look: LookShowcase
  onClose: () => void
  onSelectProduct: (product: Product) => void
  onQuickAdd: (product: Product) => void
}) {
  const featured = PRODUCTS.filter((p) => look.productIds.includes(p.id))

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="look-title">
        <button className="modal-close icon-button" aria-label="Close lookbook" onClick={onClose}>
          <X />
        </button>

        <div className="quick-view-gallery" style={{ minHeight: 480 }}>
          <div className="quick-view-main-img">
            <img src={look.image} alt={look.title} />
          </div>
        </div>

        <div className="quick-view-info">
          <span className="eyebrow">
            <span className="eyebrow-rule" /> {look.subtitle}
          </span>
          <h2 id="look-title">{look.title}</h2>
          {look.location && (
            <p
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                margin: '4px 0 14px',
                fontSize: 12,
                color: 'var(--gold-dark)',
              }}
            >
              <MapPin size={14} /> {look.location}
            </p>
          )}
          <p style={{ margin: '0 0 22px', color: 'var(--stone)', fontSize: 13.5, lineHeight: 1.75 }}>
            {look.story}
          </p>

          <span className="field-label" style={{ marginBottom: 12 }}>
            SHOP THIS LOOK ({featured.length} {featured.length === 1 ? 'PIECE' : 'PIECES'})
          </span>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
            {featured.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '64px 1fr auto',
                  gap: 12,
                  alignItems: 'center',
                  padding: 10,
                  background: 'var(--paper)',
                  border: '1px solid var(--line)',
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: 64, height: 82, objectFit: 'cover' }}
                />
                <div>
                  <span style={{ fontSize: 9.5, letterSpacing: '0.12em', color: 'var(--stone)' }}>
                    {item.category.toUpperCase()}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClose()
                      onSelectProduct(item)
                    }}
                    style={{
                      display: 'block',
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
                    {item.name}
                  </button>
                  <span style={{ fontSize: 12, color: 'var(--gold-dark)' }}>
                    {formatRupees(item.price)}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <button
                    type="button"
                    className="button button-dark"
                    style={{ minHeight: 34, padding: '0 12px', fontSize: 9 }}
                    onClick={() => onQuickAdd(item)}
                  >
                    ADD M <Plus size={12} />
                  </button>
                  <button
                    type="button"
                    className="quick-view-link"
                    style={{ textAlign: 'center', padding: 0 }}
                    onClick={() => {
                      onClose()
                      onSelectProduct(item)
                    }}
                  >
                    DETAILS
                  </button>
                </div>
              </div>
            ))}
          </div>

          {look.instagramLink && (
            <a
              href="https://www.instagram.com/makkutty_clothings/"
              target="_blank"
              rel="noreferrer"
              className="underlined-link"
              style={{ marginTop: 22, alignSelf: 'flex-start' }}
            >
              VIEW ON @MAKKUTTY_CLOTHINGS <ArrowRight size={13} />
            </a>
          )}
        </div>
      </section>
    </div>
  )
}

export function AtelierStoryModal({
  onClose,
  onExploreCollection,
}: {
  onClose: () => void
  onExploreCollection: () => void
}) {
  const [chapterIdx, setChapterIdx] = useState(0)
  const chapter = ATELIER_CHAPTERS[chapterIdx]

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="story-modal-title">
        <button className="modal-close icon-button" aria-label="Close atelier story" onClick={onClose}>
          <X />
        </button>

        <div className="quick-view-gallery" style={{ minHeight: 460 }}>
          <div className="quick-view-main-img">
            <img src={chapter.image} alt={chapter.title} />
            <span className="product-tag">CHAPTER {chapter.number}</span>
          </div>
        </div>

        <div className="quick-view-info">
          <span className="eyebrow">
            <span className="eyebrow-rule" /> THE MAKKUTTY ARCHIVE
          </span>
          <h2 id="story-modal-title">{chapter.title}</h2>
          <p
            style={{
              margin: '0 0 18px',
              fontSize: 10.5,
              letterSpacing: '0.16em',
              color: 'var(--gold-dark)',
            }}
          >
            {chapter.subtitle}
          </p>

          <div className="qv-tabs">
            {ATELIER_CHAPTERS.map((c, idx) => (
              <button
                key={c.number}
                type="button"
                className={`qv-tab${chapterIdx === idx ? ' is-active' : ''}`}
                onClick={() => setChapterIdx(idx)}
              >
                {c.number} · {c.title.split(' ')[0].toUpperCase()}
              </button>
            ))}
          </div>

          <p style={{ margin: '0 0 14px', fontSize: 14, color: 'var(--ink)', lineHeight: 1.8 }}>
            {chapter.body}
          </p>
          <p
            style={{
              margin: '0 0 24px',
              padding: '12px 14px',
              background: 'var(--sand)',
              fontSize: 12.5,
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
            }}
          >
            “{chapter.detail}”
          </p>

          <div style={{ marginTop: 'auto', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="button button-dark"
              onClick={() => {
                onClose()
                onExploreCollection()
              }}
            >
              SHOP THE COLLECTION <ArrowRight size={14} />
            </button>
            {chapterIdx < ATELIER_CHAPTERS.length - 1 && (
              <button
                type="button"
                className="button button-outline"
                onClick={() => setChapterIdx(chapterIdx + 1)}
              >
                NEXT CHAPTER
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export function AccountConciergeModal({
  initialTab = 'profile',
  prefillSubject = '',
  profile,
  orders,
  onSaveProfile,
  onNotify,
  onClose,
}: {
  initialTab?: 'profile' | 'orders' | 'concierge'
  prefillSubject?: string
  profile: ClientProfile
  orders: OrderRecord[]
  onSaveProfile: (next: ClientProfile) => void
  onNotify: (msg: string) => void
  onClose: () => void
}) {
  const [tab, setTab] = useState<'profile' | 'orders' | 'concierge'>(initialTab)
  const [formProfile, setFormProfile] = useState<ClientProfile>(profile)
  const [apptName, setApptName] = useState(profile.name)
  const [apptEmail, setApptEmail] = useState(profile.email)
  const [apptDate, setApptDate] = useState('')
  const [apptNotes, setApptNotes] = useState(prefillSubject)
  const [apptSent, setApptSent] = useState(false)

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault()
    onSaveProfile(formProfile)
    onNotify('Atelier client profile updated')
  }

  function handleSendConcierge(e: React.FormEvent) {
    e.preventDefault()
    setApptSent(true)
    onNotify('Private styling request sent to Makkutty Concierge')
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <section className="modal-sheet" role="dialog" aria-modal="true" aria-labelledby="account-title">
        <button className="modal-close icon-button" aria-label="Close atelier portal" onClick={onClose}>
          <X />
        </button>

        <span className="eyebrow">
          <Crown size={13} /> MAKKUTTY PRIVATE CLIENTELE
        </span>
        <h2
          id="account-title"
          style={{
            margin: '8px 0 18px',
            fontFamily: 'var(--font-serif)',
            fontSize: 34,
            fontWeight: 400,
          }}
        >
          Atelier <em>Portal.</em>
        </h2>

        <div className="qv-tabs" style={{ marginBottom: 22 }}>
          <button
            type="button"
            className={`qv-tab${tab === 'profile' ? ' is-active' : ''}`}
            onClick={() => setTab('profile')}
          >
            <User size={12} style={{ display: 'inline', marginRight: 5 }} /> CLIENT PROFILE
          </button>
          <button
            type="button"
            className={`qv-tab${tab === 'orders' ? ' is-active' : ''}`}
            onClick={() => setTab('orders')}
          >
            <Package size={12} style={{ display: 'inline', marginRight: 5 }} /> ORDERS ({orders.length})
          </button>
          <button
            type="button"
            className={`qv-tab${tab === 'concierge' ? ' is-active' : ''}`}
            onClick={() => setTab('concierge')}
          >
            <Sparkles size={12} style={{ display: 'inline', marginRight: 5 }} /> PRIVATE CONCIERGE
          </button>
        </div>

        {tab === 'profile' && (
          <form className="atelier-form" onSubmit={handleSaveProfile}>
            <div className="atelier-field">
              <label htmlFor="client-name">FULL NAME</label>
              <input
                id="client-name"
                required
                placeholder="e.g. Aarav & Meera"
                value={formProfile.name}
                onChange={(e) => setFormProfile({ ...formProfile, name: e.target.value })}
              />
            </div>
            <div className="atelier-field">
              <label htmlFor="client-email">EMAIL ADDRESS</label>
              <input
                id="client-email"
                type="email"
                required
                placeholder="you@domain.com"
                value={formProfile.email}
                onChange={(e) => setFormProfile({ ...formProfile, email: e.target.value })}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="atelier-field">
                <label htmlFor="client-phone">WHATSAPP / PHONE</label>
                <input
                  id="client-phone"
                  placeholder="+91 98..."
                  value={formProfile.phone}
                  onChange={(e) => setFormProfile({ ...formProfile, phone: e.target.value })}
                />
              </div>
              <div className="atelier-field">
                <label htmlFor="client-size">PREFERRED FIT SIZE</label>
                <select
                  id="client-size"
                  value={formProfile.preferredSize}
                  onChange={(e) => setFormProfile({ ...formProfile, preferredSize: e.target.value })}
                >
                  {['XS', 'S', 'M', 'L', 'XL'].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="button button-dark" style={{ marginTop: 8 }}>
              SAVE CLIENT PREFERENCES <Check size={15} />
            </button>
          </form>
        )}

        {tab === 'orders' && (
          <div>
            {orders.length === 0 ? (
              <div style={{ padding: '32px 16px', textAlign: 'center', background: 'var(--paper)', border: '1px solid var(--line)' }}>
                <Package size={28} strokeWidth={1.3} style={{ color: 'var(--gold-dark)' }} />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, margin: '10px 0 4px' }}>
                  No recent orders yet
                </h3>
                <p style={{ margin: 0, color: 'var(--stone)', fontSize: 13 }}>
                  Completed bag orders appear here immediately with atelier tracking references.
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {orders.map((order) => (
                  <div
                    key={order.id}
                    style={{
                      padding: 16,
                      background: 'var(--paper)',
                      border: '1px solid var(--line)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <strong style={{ fontSize: 12, letterSpacing: '0.12em' }}>#{order.id}</strong>
                      <span style={{ fontSize: 11, color: 'var(--gold-dark)' }}>{order.date}</span>
                    </div>
                    <p style={{ margin: '0 0 8px', fontSize: 12.5, color: 'var(--stone)' }}>
                      {order.items.map((i) => `${i.product.name} (${i.size} × ${i.quantity})`).join(', ')}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                      <span>
                        To: {order.recipient} · {order.city}
                      </span>
                      <strong>{formatRupees(order.total)}</strong>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'concierge' && (
          <div>
            {apptSent ? (
              <div style={{ padding: 28, textAlign: 'center', background: 'var(--paper)', border: '1px solid var(--gold)' }}>
                <Check size={28} style={{ color: 'var(--gold-dark)', margin: '0 auto 10px' }} />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 25, margin: '0 0 8px' }}>
                  Your Private Stylist Has Received Your Note
                </h3>
                <p style={{ margin: '0 0 18px', color: 'var(--stone)', fontSize: 13 }}>
                  Expect a personal response within 2 hours for bespoke sizing, couple coordination, or destination wedding curation.
                </p>
                <button
                  type="button"
                  className="button button-outline"
                  onClick={() => setApptSent(false)}
                >
                  SEND ANOTHER ENQUIRY
                </button>
              </div>
            ) : (
              <form className="atelier-form" onSubmit={handleSendConcierge}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="atelier-field">
                    <label htmlFor="appt-name">YOUR NAME</label>
                    <input
                      id="appt-name"
                      required
                      placeholder="Full name"
                      value={apptName}
                      onChange={(e) => setApptName(e.target.value)}
                    />
                  </div>
                  <div className="atelier-field">
                    <label htmlFor="appt-email">EMAIL OR WHATSAPP</label>
                    <input
                      id="appt-email"
                      required
                      placeholder="Email or +91 phone"
                      value={apptEmail}
                      onChange={(e) => setApptEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className="atelier-field">
                  <label htmlFor="appt-date">
                    <Calendar size={11} style={{ display: 'inline', marginRight: 4 }} /> PREFERRED CONSULTATION DATE
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    value={apptDate}
                    onChange={(e) => setApptDate(e.target.value)}
                  />
                </div>
                <div className="atelier-field">
                  <label htmlFor="appt-notes">STYLING OR BESPOKE REQUEST</label>
                  <textarea
                    id="appt-notes"
                    rows={3}
                    required
                    placeholder="Tell us about your event, couple sizing, or custom print request..."
                    value={apptNotes}
                    onChange={(e) => setApptNotes(e.target.value)}
                  />
                </div>
                <button type="submit" className="button button-dark">
                  REQUEST PRIVATE STYLING <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
