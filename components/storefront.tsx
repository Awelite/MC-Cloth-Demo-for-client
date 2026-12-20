'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Crown,
  Heart,
  Menu,
  Pause,
  Play,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react'
import {
  CATEGORIES,
  formatRupees,
  HERO_SLIDES,
  INSTAGRAM_GALLERY,
  LOOKBOOK_MOMENTS,
  PRODUCTS,
  type CategoryFilter,
  type Product,
} from '@/lib/catalog'
import {
  AccountConciergeModal,
  AtelierStoryModal,
  LookbookModal,
  QuickViewModal,
  type ClientProfile,
  type LookShowcase,
  type OrderRecord,
} from './storefront-modals'
import { CartDrawer, WishlistDrawer, type CartItem } from './storefront-drawers'

type SortOption = 'featured' | 'price-asc' | 'price-desc'

const DEFAULT_PROFILE: ClientProfile = {
  name: '',
  email: '',
  phone: '',
  preferredSize: 'M',
}

function BrandMark({
  light = false,
  onClick,
}: {
  light?: boolean
  onClick?: () => void
}) {
  return (
    <a
      className={`brand-mark${light ? ' brand-mark-light' : ''}`}
      href="#home"
      aria-label="Makkutty Clothings home"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault()
          onClick()
        }
      }}
    >
      <Crown aria-hidden="true" className="brand-crown" strokeWidth={1.35} />
      <span className="brand-monogram">MC</span>
      <span className="brand-name">MAKKUTTY</span>
      <span className="brand-caption">C L O T H I N G S</span>
    </a>
  )
}

function ProductCard({
  product,
  isSaved,
  onOpen,
  onAdd,
  onToggleWishlist,
}: {
  product: Product
  isSaved: boolean
  onOpen: (product: Product) => void
  onAdd: (product: Product, size?: string) => void
  onToggleWishlist: (productId: string) => void
}) {
  return (
    <article className="product-card" style={{ animation: 'hero-fade 0.55s var(--ease-luxury) both' }}>
      <div className="product-media">
        <button
          type="button"
          className="product-photo-trigger"
          onClick={() => onOpen(product)}
          aria-label={`View details for ${product.name}`}
        >
          <img
            className="img-primary"
            src={product.image}
            alt={product.name}
            loading="lazy"
            style={product.imagePosition ? { objectPosition: product.imagePosition } : undefined}
          />
          <img
            className="img-alt"
            src={product.altImage}
            alt={`${product.name} alternate view`}
            loading="lazy"
          />
        </button>

        {product.tag && <span className="product-tag">{product.tag}</span>}

        <button
          type="button"
          className={`wish-button${isSaved ? ' is-saved' : ''}`}
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={isSaved}
        >
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        <div className="quick-size-dock" aria-label={`Quick add size for ${product.name}`}>
          <span className="quick-size-label">QUICK ADD</span>
          <div className="quick-size-pills">
            {product.sizes.map((sz) => (
              <button
                key={sz}
                type="button"
                className="quick-size-pill"
                onClick={() => onAdd(product, sz)}
                aria-label={`Add ${product.name} size ${sz} to bag`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="product-info">
        <div className="product-meta">
          <span>{product.category.toUpperCase()}</span>
          <span className="product-color-chip">
            <span className="color-dot" style={{ background: product.colorHex }} />
            {product.colorway}
          </span>
        </div>

        <div className="product-title-row">
          <button type="button" className="product-name" onClick={() => onOpen(product)}>
            {product.name}
          </button>
          <span className="product-price">
            {formatRupees(product.price)}
            {product.compareAtPrice && (
              <span className="product-compare">{formatRupees(product.compareAtPrice)}</span>
            )}
          </span>
        </div>

        <p className="product-sub">{product.subtitle}</p>

        <div className="product-card-actions">
          <button
            type="button"
            className="quick-add"
            onClick={() => onAdd(product, product.sizes.includes('M') ? 'M' : product.sizes[0])}
          >
            QUICK ADD <Plus size={13} />
          </button>
          <button type="button" className="quick-view-link" onClick={() => onOpen(product)}>
            VIEW DETAILS
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Storefront() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All')
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  const [heroIndex, setHeroIndex] = useState(0)
  const [heroPaused, setHeroPaused] = useState(false)
  const [coupleIdx, setCoupleIdx] = useState(0)

  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [orders, setOrders] = useState<OrderRecord[]>([])
  const [profile, setProfile] = useState<ClientProfile>(DEFAULT_PROFILE)

  const [cartOpen, setCartOpen] = useState(false)
  const [wishlistOpen, setWishlistOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<{
    product: Product
    tab?: 'details' | 'craft' | 'size'
  } | null>(null)
  const [activeLook, setActiveLook] = useState<LookShowcase | null>(null)
  const [storyModalOpen, setStoryModalOpen] = useState(false)
  const [accountModal, setAccountModal] = useState<{
    open: boolean
    tab: 'profile' | 'orders' | 'concierge'
    subject?: string
  }>({ open: false, tab: 'profile' })

  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false)
  const [notice, setNotice] = useState('')
  const [badgePop, setBadgePop] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  // Hydrate persisted state cleanly on client
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('makkutty_cart')
      if (savedCart) setCart(JSON.parse(savedCart))
      const savedWish = localStorage.getItem('makkutty_wishlist')
      if (savedWish) setWishlistIds(JSON.parse(savedWish))
      const savedOrders = localStorage.getItem('makkutty_orders')
      if (savedOrders) setOrders(JSON.parse(savedOrders))
      const savedProfile = localStorage.getItem('makkutty_profile')
      if (savedProfile) setProfile(JSON.parse(savedProfile))
      const savedSub = localStorage.getItem('makkutty_newsletter')
      if (savedSub === 'true') setNewsletterSubscribed(true)
    } catch {
      // ignore storage errors
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('makkutty_cart', JSON.stringify(cart))
    } catch {
      // ignore
    }
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem('makkutty_wishlist', JSON.stringify(wishlistIds))
    } catch {
      // ignore
    }
  }, [wishlistIds])

  useEffect(() => {
    try {
      localStorage.setItem('makkutty_orders', JSON.stringify(orders))
    } catch {
      // ignore
    }
  }, [orders])

  useEffect(() => {
    try {
      localStorage.setItem('makkutty_profile', JSON.stringify(profile))
    } catch {
      // ignore
    }
  }, [profile])

  // Scroll listener for frosted sticky header + top gold progress bar
  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY
      setIsScrolled(top > 32)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // IntersectionObserver for smooth editorial scroll reveals
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    )
    nodes.forEach((n) => observer.observe(n))
    return () => observer.disconnect()
  }, [])

  // Auto-advance hero campaign slides
  useEffect(() => {
    if (heroPaused) return
    const timer = window.setInterval(() => {
      setHeroIndex((curr) => (curr + 1) % HERO_SLIDES.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [heroPaused])

  // Escape key & body scroll lock
  const anyOverlayOpen = Boolean(
    cartOpen ||
      wishlistOpen ||
      selectedProduct ||
      activeLook ||
      storyModalOpen ||
      accountModal.open
  )

  useEffect(() => {
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [anyOverlayOpen])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null)
        setActiveLook(null)
        setStoryModalOpen(false)
        setAccountModal((prev) => ({ ...prev, open: false }))
        setCartOpen(false)
        setWishlistOpen(false)
        setSearchOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function showToast(msg: string) {
    setNotice(msg)
    window.setTimeout(() => {
      setNotice((current) => (current === msg ? '' : current))
    }, 2800)
  }

  function addToCart(product: Product, chosenSize?: string, amount = 1, openDrawer = true) {
    const finalSize = chosenSize || (product.sizes.includes('M') ? 'M' : product.sizes[0])
    setCart((current) => {
      const existingIdx = current.findIndex(
        (item) => item.product.id === product.id && item.size === finalSize
      )
      if (existingIdx > -1) {
        return current.map((item, idx) =>
          idx === existingIdx ? { ...item, quantity: item.quantity + amount } : item
        )
      }
      return [...current, { product, quantity: amount, size: finalSize }]
    })
    setSelectedProduct(null)
    if (openDrawer) setCartOpen(true)
    setBadgePop(true)
    window.setTimeout(() => setBadgePop(false), 450)
    showToast(`${product.name} (${finalSize}) added to your bag`)
  }

  function updateCartQuantity(index: number, delta: number) {
    setCart((current) =>
      current
        .map((item, idx) =>
          idx === index ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  function removeCartItem(index: number) {
    setCart((current) => current.filter((_, idx) => idx !== index))
    showToast('Piece removed from your bag')
  }

  function toggleWishlist(productId: string) {
    const target = PRODUCTS.find((p) => p.id === productId)
    setWishlistIds((current) => {
      const exists = current.includes(productId)
      const next = exists ? current.filter((id) => id !== productId) : [...current, productId]
      if (target) {
        showToast(exists ? `${target.name} removed from saved pieces` : `${target.name} saved to your wishlist`)
      }
      return next
    })
  }

  function scrollToSection(id: string) {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function jumpToCollection(category: CategoryFilter) {
    setActiveCategory(category)
    scrollToSection('arrivals')
  }

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    const list = PRODUCTS.filter((product) => {
      const catMatch =
        activeCategory === 'All'
          ? true
          : activeCategory === 'Shirts'
            ? Boolean(product.isShirt)
            : product.category === activeCategory
      const searchMatch =
        q === '' ||
        product.name.toLowerCase().includes(q) ||
        product.subtitle.toLowerCase().includes(q) ||
        product.colorway.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
      return catMatch && searchMatch
    })

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [activeCategory, searchTerm, sortBy])

  const searchPreviewResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    if (!q) return PRODUCTS.slice(0, 4)
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.colorway.toLowerCase().includes(q)
    ).slice(0, 4)
  }, [searchTerm])

  const coupleProducts = useMemo(() => PRODUCTS.filter((p) => p.category === 'Couple'), [])
  const activeCoupleProduct = coupleProducts[coupleIdx] || coupleProducts[0]
  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  )

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const activeSlide = HERO_SLIDES[heroIndex]
  const accountInitial = profile.name ? profile.name.trim().charAt(0).toUpperCase() : 'M'

  function handleNewsletterSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    setNewsletterSubscribed(true)
    try {
      localStorage.setItem('makkutty_newsletter', 'true')
    } catch {
      // ignore
    }
    showToast('Welcome to Makkutty Private Clientèle · Code ATELIER10 unlocked')
  }

  return (
    <main id="home">
      {/* Scroll progress hairline */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      {/* Top Infinite Luxury Marquee */}
      <div className="announcement-bar" aria-label="Atelier highlights">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup} aria-hidden={dup === 1}>
              <button
                type="button"
                className="marquee-item"
                onClick={() => jumpToCollection('All')}
              >
                <span>THE 2026 HERITAGE EDIT IS HERE</span>
                <span className="marquee-diamond">✦</span>
              </button>
              <button
                type="button"
                className="marquee-item"
                onClick={() => setStoryModalOpen(true)}
              >
                <span>HAND-ILLUSTRATED MULBERRY SILK & BELGIAN FLAX</span>
                <span className="marquee-diamond">✦</span>
              </button>
              <button
                type="button"
                className="marquee-item"
                onClick={() => setCartOpen(true)}
              >
                <span>COMPLIMENTARY LINEN GIFT BOX & CODE ATELIER10</span>
                <span className="marquee-diamond">✦</span>
              </button>
              <button
                type="button"
                className="marquee-item"
                onClick={() => jumpToCollection('Couple')}
              >
                <span>COORDINATED COUPLE CAPSULES</span>
                <span className="marquee-diamond">✦</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Frosted Luxury Header */}
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <button
          type="button"
          className="mobile-menu icon-button"
          onClick={() => {
            setSearchOpen(false)
            setMobileOpen(!mobileOpen)
          }}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>

        <BrandMark onClick={() => scrollToSection('home')} />

        <nav className={`main-nav${mobileOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
          <button type="button" onClick={() => scrollToSection('home')}>
            HOME
          </button>
          <button
            type="button"
            className={activeCategory === 'All' ? 'nav-active' : ''}
            onClick={() => jumpToCollection('All')}
          >
            SHOP ALL
          </button>
          <button
            type="button"
            className={activeCategory === 'Men' ? 'nav-active' : ''}
            onClick={() => jumpToCollection('Men')}
          >
            MEN
          </button>
          <button
            type="button"
            className={activeCategory === 'Women' ? 'nav-active' : ''}
            onClick={() => jumpToCollection('Women')}
          >
            WOMEN
          </button>
          <button
            type="button"
            className={activeCategory === 'Couple' ? 'nav-active' : ''}
            onClick={() => scrollToSection('couple')}
          >
            COUPLE EDIT
          </button>
          <button type="button" onClick={() => scrollToSection('story')}>
            ATELIER
          </button>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-button"
            aria-label="Search the collection"
            aria-expanded={searchOpen}
            onClick={() => {
              setMobileOpen(false)
              setSearchOpen(!searchOpen)
            }}
          >
            <Search />
          </button>

          <button
            type="button"
            className="icon-button"
            aria-label={`Saved pieces wishlist, ${wishlistIds.length} items`}
            onClick={() => setWishlistOpen(true)}
          >
            <Heart />
            {wishlistIds.length > 0 && <span className="bag-count is-gold">{wishlistIds.length}</span>}
          </button>

          <button
            type="button"
            className="icon-button"
            aria-label="Open Atelier Account & Private Concierge"
            onClick={() => setAccountModal({ open: true, tab: 'profile' })}
          >
            <span className="account-circle">{accountInitial}</span>
          </button>

          <button
            type="button"
            className="icon-button"
            aria-label={`Shopping bag, ${cartCount} items`}
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag />
            <span className={`bag-count${badgePop ? ' pop' : ''}`}>{cartCount}</span>
          </button>
        </div>

        {/* Full-Width Search Overlay */}
        {searchOpen && (
          <div className="search-drawer" role="search">
            <div className="search-inner">
              <div className="search-input-row">
                <Search size={20} style={{ color: 'var(--gold-dark)' }} />
                <input
                  autoFocus
                  aria-label="Search silhouettes, prints, or fabrics"
                  placeholder="Search silk shirts, botanical dresses, couple sets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setSearchOpen(false)
                      jumpToCollection('All')
                    }
                  }}
                />
                {searchTerm && (
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => setSearchTerm('')}
                  >
                    CLEAR
                  </button>
                )}
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="search-tags">
                <span className="search-tags-label">TRENDING:</span>
                {['Silk', 'Couple', 'Marigold', 'Ivory', 'Maxi', 'Saffron'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    className="search-pill"
                    onClick={() => setSearchTerm(term)}
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="search-results-grid">
                {searchPreviewResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="search-result-card"
                    onClick={() => {
                      setSearchOpen(false)
                      setSelectedProduct({ product: item })
                    }}
                  >
                    <img src={item.image} alt={item.name} />
                    <div className="search-result-meta">
                      <span>{item.category.toUpperCase()}</span>
                      <strong>{item.name}</strong>
                      <em>{formatRupees(item.price)}</em>
                    </div>
                  </button>
                ))}
              </div>

              {searchTerm && (
                <div style={{ marginTop: 18, textAlign: 'right' }}>
                  <button
                    type="button"
                    className="underlined-link"
                    onClick={() => {
                      setSearchOpen(false)
                      jumpToCollection('All')
                    }}
                  >
                    VIEW ALL RESULTS FOR “{searchTerm.toUpperCase()}” <ArrowRight size={13} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Campaign Stage */}
      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-rule" /> {activeSlide.eyebrow}
          </span>

          <div className="hero-title-mask" key={activeSlide.id}>
            <h1 id="hero-heading">
              {activeSlide.titleTop}
              <em>{activeSlide.titleEmphasis}</em>
            </h1>
          </div>

          <p className="hero-subtitle" key={`${activeSlide.id}-sub`}>
            {activeSlide.subtitle}
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="button button-dark"
              onClick={() =>
                jumpToCollection(heroIndex === 1 || heroIndex === 2 ? 'Couple' : 'All')
              }
            >
              {activeSlide.ctaLabel} <ArrowRight size={15} />
            </button>
            <button
              type="button"
              className="button button-text"
              onClick={() => scrollToSection('couple')}
            >
              THE COUPLE EDIT <ArrowDown size={14} />
            </button>
          </div>

          <div className="hero-controls">
            <div className="hero-slide-dots" role="tablist" aria-label="Campaign slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={heroIndex === idx}
                  className={`hero-dot-btn${heroIndex === idx ? ' is-active' : ''}`}
                  onClick={() => setHeroIndex(idx)}
                >
                  0{idx + 1}
                </button>
              ))}
              <span style={{ color: 'var(--stone)', fontSize: 10, letterSpacing: '0.14em' }}>
                / 0{HERO_SLIDES.length}
              </span>
            </div>

            <div className="hero-arrows">
              <button
                type="button"
                className="hero-arrow-btn"
                onClick={() => setHeroPaused(!heroPaused)}
                aria-label={heroPaused ? 'Play campaign slides' : 'Pause campaign slides'}
              >
                {heroPaused ? <Play size={12} /> : <Pause size={12} />}
              </button>
              <button
                type="button"
                className="hero-arrow-btn"
                onClick={() =>
                  setHeroIndex((curr) => (curr - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous campaign slide"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                className="hero-arrow-btn"
                onClick={() => setHeroIndex((curr) => (curr + 1) % HERO_SLIDES.length)}
                aria-label="Next campaign slide"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

        <div className="hero-media">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              className={`hero-slide-frame${heroIndex === idx ? ' is-active' : ''}`}
              aria-hidden={heroIndex !== idx}
            >
              <img
                src={slide.image}
                alt={`${slide.titleTop} ${slide.titleEmphasis} campaign photography`}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
              />
            </div>
          ))}

          <button
            type="button"
            className="hero-shop-look-pill"
            onClick={() =>
              setActiveLook({
                title: activeSlide.lookTag,
                subtitle: activeSlide.eyebrow,
                location: 'Makkutty 2026 Resort Campaign',
                image: activeSlide.image,
                story: activeSlide.subtitle,
                productIds: activeSlide.featuredProductIds,
              })
            }
          >
            <span className="hero-shop-look-dot" />
            <span>SHOP THIS LOOK</span>
            <ArrowRight size={13} />
          </button>

          <div className="hero-vertical">MADE FOR YOUR EVERYDAY MOMENTS</div>
        </div>
      </section>

      {/* Atelier Provenance Strip */}
      <section className="provenance-strip" aria-label="Atelier craftsmanship standards">
        <div className="provenance-grid">
          <div className="provenance-item">
            <strong>19-MOMME MULBERRY SILK</strong>
            <span>Featherlight breathable drape</span>
          </div>
          <div className="provenance-item">
            <strong>HAND-DRAWN BOTANICALS</strong>
            <span>Exclusive small-batch editions</span>
          </div>
          <div className="provenance-item">
            <strong>MOTHER-OF-PEARL FINISH</strong>
            <span>French interior seam tailoring</span>
          </div>
          <div className="provenance-item">
            <strong>LINEN KEEPSAKE BOXING</strong>
            <span>Complimentary on every order</span>
          </div>
        </div>
      </section>

      {/* Curated Worlds Bento Grid */}
      <section className="category-section section-wrap" id="shop" aria-labelledby="category-heading">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-rule" /> A WORLD OF PRINTS
            </span>
            <h2 id="category-heading">
              Explore our <em>world.</em>
            </h2>
          </div>
          <button
            type="button"
            className="underlined-link"
            onClick={() => jumpToCollection('All')}
          >
            VIEW ALL COLLECTIONS <ArrowRight size={14} />
          </button>
        </div>

        <div className="category-grid">
          {CATEGORIES.map((category, index) => (
            <button
              type="button"
              key={category.id}
              className={`category-card category-${index + 1} reveal reveal-delay-${index + 1}`}
              onClick={() => jumpToCollection(category.filter)}
            >
              <img src={category.image} alt={category.title} loading="lazy" />
              <div className="category-top-meta">
                <span>0{index + 1}</span>
                <span>{category.countLabel}</span>
              </div>
              <div className="category-overlay">
                <div className="category-overlay-text">
                  <span>{category.note}</span>
                  <h3>{category.title}</h3>
                </div>
                <span className="category-arrow">
                  <ArrowRight size={15} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Signature Collection */}
      <section className="arrivals-section" id="arrivals" aria-labelledby="arrivals-heading">
        <div className="section-wrap">
          <div className="section-heading arrivals-heading reveal">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-rule" /> CURATED EDITIONS
              </span>
              <h2 id="arrivals-heading">
                Fresh from the <em>atelier.</em>
              </h2>
              <p>Expressive hand-illustrated silks, linens, and coordinated pairings.</p>
            </div>
            <button
              type="button"
              className="underlined-link"
              onClick={() => {
                setSelectedProduct({ product: PRODUCTS[0], tab: 'size' })
              }}
            >
              ATELIER SIZE GUIDE <ArrowRight size={14} />
            </button>
          </div>

          <div className="collection-toolbar">
            <div className="filter-tabs" role="tablist" aria-label="Filter collection by category">
              {(
                [
                  ['All', 'ALL PIECES'],
                  ['Men', 'MEN'],
                  ['Women', 'WOMEN'],
                  ['Couple', 'COUPLE'],
                  ['Shirts', 'PRINTED SHIRTS'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === value}
                  className={`filter-tab${activeCategory === value ? ' filter-active' : ''}`}
                  onClick={() => setActiveCategory(value)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="toolbar-right">
              {searchTerm && (
                <span className="search-chip">
                  “{searchTerm}”
                  <button
                    type="button"
                    aria-label="Clear search filter"
                    onClick={() => setSearchTerm('')}
                  >
                    <X size={12} />
                  </button>
                </span>
              )}

              <select
                aria-label="Sort products"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
              >
                <option value="featured">SORT: CURATED</option>
                <option value="price-asc">PRICE: LOW TO HIGH</option>
                <option value="price-desc">PRICE: HIGH TO LOW</option>
              </select>

              <span className="product-count">{filteredProducts.length} PIECES</span>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-search-state">
              <h3>No pieces match your current selection</h3>
              <p>Try clearing your search term or viewing all atelier silhouettes.</p>
              <button
                type="button"
                className="button button-dark"
                onClick={() => {
                  setActiveCategory('All')
                  setSearchTerm('')
                }}
              >
                RESET FILTERS
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSaved={wishlistIds.includes(product.id)}
                  onOpen={(item) => setSelectedProduct({ product: item })}
                  onAdd={(item, sz) => addToCart(item, sz)}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Matching Edit (Couple Feature) */}
      <section className="couple-feature" id="couple" aria-labelledby="couple-heading">
        <div className="couple-image">
          <img
            src={activeCoupleProduct.image}
            alt={activeCoupleProduct.name}
            loading="lazy"
            key={activeCoupleProduct.id}
          />
          <span className="photo-caption">
            THE MATCHING EDIT · LOOK 0{coupleIdx + 1} · {formatRupees(activeCoupleProduct.price)}
          </span>
        </div>

        <div className="couple-copy reveal">
          <span className="eyebrow">
            <span className="eyebrow-rule" /> FOR MOMENTS MADE TO SHARE
          </span>
          <h2 id="couple-heading">
            Better<br />
            <em>together.</em>
          </h2>
          <p>{activeCoupleProduct.description}</p>

          <div className="couple-look-selector" role="tablist" aria-label="Select couple look">
            {coupleProducts.map((cp, idx) => (
              <button
                key={cp.id}
                type="button"
                role="tab"
                aria-selected={coupleIdx === idx}
                className={`couple-look-tab${coupleIdx === idx ? ' is-active' : ''}`}
                onClick={() => setCoupleIdx(idx)}
              >
                <span>0{idx + 1} · {cp.colorway.split('&')[0].trim()}</span>
                <strong>{cp.name.replace(' Couple Set', '').replace(' Set', '')}</strong>
              </button>
            ))}
          </div>

          <div className="couple-actions">
            <button
              type="button"
              className="button button-dark"
              onClick={() => addToCart(activeCoupleProduct, 'M')}
            >
              ADD SET TO BAG · {formatRupees(activeCoupleProduct.price)} <ShoppingBag size={14} />
            </button>
            <button
              type="button"
              className="underlined-link"
              onClick={() => setSelectedProduct({ product: activeCoupleProduct })}
            >
              CUSTOMIZE SIZES <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Atelier Story & Craftsmanship */}
      <section className="story-section" id="story" aria-labelledby="story-heading">
        <div className="story-image">
          <img
            src="/images/story-atelier.jpg"
            alt="Artisan sketching botanical prints onto mulberry silk in the Makkutty atelier"
            loading="lazy"
          />
          <span className="story-image-note">PRINTS WITH HANDCRAFTED FEELING</span>
        </div>

        <div className="story-copy reveal">
          <span className="eyebrow">
            <span className="eyebrow-rule" /> A NOTE ON CRAFT
          </span>
          <h2 id="story-heading">
            More than<br />
            just <em>fashion.</em>
          </h2>
          <p>
            Every Makkutty garment begins on paper—illustrated botanicals pressed onto luminous
            mulberry silk and breathable flax linen so comfort and quiet grandeur move as one.
          </p>

          <div className="story-pillars">
            <div className="story-pillar">
              <strong>100%</strong>
              <span>NATURAL FIBERS</span>
            </div>
            <div className="story-pillar">
              <strong>19 mm</strong>
              <span>MULBERRY SILK</span>
            </div>
            <div className="story-pillar">
              <strong>300</strong>
              <span>EDITION CAP</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center' }}>
            <button
              type="button"
              className="button button-dark"
              onClick={() => setStoryModalOpen(true)}
            >
              READ THE ATELIER STORY <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="underlined-link"
              onClick={() =>
                setAccountModal({
                  open: true,
                  tab: 'concierge',
                  subject: 'Private Styling & Bespoke Sizing Consultation',
                })
              }
            >
              BOOK PRIVATE STYLING
            </button>
          </div>

          <span className="story-monogram" aria-hidden="true">
            MC
          </span>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="values-section" aria-label="The Makkutty Way">
        <div className="values-title reveal">
          <span className="eyebrow">THE MAKKUTTY WAY</span>
          <h2>
            Made for <em>real life.</em>
          </h2>
        </div>

        <button
          type="button"
          className="value-item reveal reveal-delay-1"
          onClick={() => setStoryModalOpen(true)}
        >
          <span className="value-symbol">✳</span>
          <h3>SIGNATURE ARTWORK</h3>
          <p>Original hand-illustrated botanical prints developed exclusively inside our studio.</p>
        </button>

        <button
          type="button"
          className="value-item reveal reveal-delay-2"
          onClick={() => jumpToCollection('All')}
        >
          <span className="value-symbol">◌</span>
          <h3>DIRECT ATELIER VALUE</h3>
          <p>Couture-grade silks and Belgian linen delivered directly without heritage markups.</p>
        </button>

        <button
          type="button"
          className="value-item reveal reveal-delay-3"
          onClick={() => setAccountModal({ open: true, tab: 'concierge' })}
        >
          <span className="value-symbol">◇</span>
          <h3>BESPOKE CONCIERGE</h3>
          <p>Complimentary partner sizing assistance, linen gift boxes, and attentive care.</p>
        </button>
      </section>

      {/* Editorial Customer Lookbook */}
      <section className="customer-section section-wrap" aria-labelledby="lookbook-heading">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-rule" /> WORN EVERYWHERE
            </span>
            <h2 id="lookbook-heading">
              Style looks better <em>on you.</em>
            </h2>
          </div>
          <span className="underlined-link" style={{ borderBottom: 0, cursor: 'default' }}>
            CLICK ANY MOMENT TO SHOP THE LOOK
          </span>
        </div>

        <div className="customer-grid">
          {LOOKBOOK_MOMENTS.map((moment, idx) => (
            <button
              key={moment.id}
              type="button"
              className={`customer-photo reveal reveal-delay-${idx + 1}`}
              onClick={() => setActiveLook(moment)}
              aria-label={`Open lookbook details for ${moment.title}`}
            >
              <img src={moment.image} alt={moment.title} loading="lazy" />
              <div className="customer-caption">
                <div>
                  <strong>{moment.title}</strong>
                  <span>{moment.location}</span>
                </div>
                <span className="customer-open-pill">SHOP LOOK</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Instagram Style Journal */}
      <section className="instagram-section" id="instagram" aria-labelledby="ig-heading">
        <div className="instagram-intro reveal">
          <Camera size={20} strokeWidth={1.5} style={{ color: 'var(--gold-dark)' }} />
          <span className="eyebrow" style={{ marginTop: 14 }}>
            STYLE JOURNAL
          </span>
          <h2 id="ig-heading">
            Follow the<br />
            <em>Makkutty style.</em>
          </h2>
          <p style={{ margin: '0 0 24px', color: 'var(--stone)', fontSize: 13.5, maxWidth: 280 }}>
            Tap any frame to discover the exact silk & linen garments featured, or join our community on Instagram.
          </p>
          <a
            href="https://www.instagram.com/makkutty_clothings/"
            target="_blank"
            rel="noreferrer"
            className="button button-outline"
          >
            @MAKKUTTY_CLOTHINGS <ArrowRight size={14} />
          </a>
        </div>

        <div className="instagram-grid">
          {INSTAGRAM_GALLERY.map((post, idx) => (
            <button
              type="button"
              key={post.id}
              className="instagram-tile"
              aria-label={`Shop Instagram look ${idx + 1}`}
              onClick={() =>
                setActiveLook({
                  title: `@MAKKUTTY_CLOTHINGS · 0${idx + 1}`,
                  subtitle: 'FROM THE STYLE JOURNAL',
                  image: post.image,
                  story: post.caption,
                  productIds: [post.productId],
                  instagramLink: true,
                })
              }
            >
              <img src={post.image} alt={post.caption} loading="lazy" />
              <div className="instagram-tile-hover">
                <Sparkles size={18} />
                <span>SHOP THIS POST</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Private Client Dispatch (Newsletter) */}
      <section className="newsletter-band" aria-labelledby="newsletter-heading">
        <div className="newsletter-inner reveal">
          <span className="eyebrow">
            <span className="eyebrow-rule" /> PRIVATE CLIENT DISPATCH
          </span>
          <h2 id="newsletter-heading">
            Receive early access to <em>capsule releases.</em>
          </h2>
          <p>
            Join our private list for quiet invitations to small-batch silk drops and receive{' '}
            <strong>10% off</strong> your first edit with code <strong>ATELIER10</strong>.
          </p>

          {newsletterSubscribed ? (
            <div className="newsletter-success">
              <Check size={16} style={{ color: 'var(--gold-dark)' }} />
              <span>
                You are on the Makkutty Private List. Apply code <strong>ATELIER10</strong> in your bag.
              </span>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                required
                aria-label="Email address for private client dispatch"
                placeholder="Enter your email address..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit" className="button button-dark">
                JOIN LIST <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Dark Obsidian Luxury Footer */}
      <footer className="site-footer" id="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <BrandMark light onClick={() => scrollToSection('home')} />
            <p>
              Hand-illustrated botanical silks, breathable Belgian flax, and coordinated luxury edits
              crafted for modern shared wardrobes.
            </p>
            <div className="footer-socials">
              <a
                className="footer-social-btn"
                href="https://www.instagram.com/makkutty_clothings/"
                target="_blank"
                rel="noreferrer"
                aria-label="Makkutty Clothings on Instagram"
              >
                <Camera size={16} />
              </a>
              <button
                type="button"
                className="footer-social-btn"
                aria-label="Open Private Concierge"
                onClick={() => setAccountModal({ open: true, tab: 'concierge' })}
              >
                <Sparkles size={16} />
              </button>
            </div>
          </div>

          <div className="footer-links">
            <div>
              <span className="footer-label">EXPLORE</span>
              <button type="button" onClick={() => scrollToSection('home')}>
                Home
              </button>
              <button type="button" onClick={() => jumpToCollection('All')}>
                Shop all pieces
              </button>
              <button type="button" onClick={() => setStoryModalOpen(true)}>
                Our atelier story
              </button>
              <button
                type="button"
                onClick={() => setSelectedProduct({ product: PRODUCTS[0], tab: 'size' })}
              >
                Size & fit guide
              </button>
            </div>

            <div>
              <span className="footer-label">COLLECTIONS</span>
              <button type="button" onClick={() => jumpToCollection('Men')}>
                Men&apos;s silk & linen
              </button>
              <button type="button" onClick={() => jumpToCollection('Women')}>
                Women&apos;s resortwear
              </button>
              <button type="button" onClick={() => jumpToCollection('Couple')}>
                Couple collection
              </button>
              <button type="button" onClick={() => jumpToCollection('Shirts')}>
                Printed shirts
              </button>
            </div>

            <div>
              <span className="footer-label">CLIENT CONCIERGE</span>
              <button
                type="button"
                onClick={() => setAccountModal({ open: true, tab: 'concierge' })}
              >
                Book private styling
              </button>
              <button type="button" onClick={() => setAccountModal({ open: true, tab: 'orders' })}>
                Track my orders ({orders.length})
              </button>
              <a
                href="https://wa.me/919800000000?text=Hello%20Makkutty%20Atelier!"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Atelier
              </a>
              <a
                href="https://www.instagram.com/makkutty_clothings/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram Journal
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 MAKKUTTY CLOTHINGS ATELIER</span>
          <span>MADE FOR YOUR EVERYDAY MOMENTS</span>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('home')
            }}
          >
            BACK TO TOP ↑
          </a>
        </div>
      </footer>

      {/* Toast Notification */}
      {notice && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={16} />
          <span>{notice}</span>
        </div>
      )}

      {/* Modals & Drawers */}
      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct.product}
          initialTab={selectedProduct.tab || 'details'}
          isSaved={wishlistIds.includes(selectedProduct.product.id)}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(prod, sz, qty) => addToCart(prod, sz, qty, true)}
          onToggleWishlist={toggleWishlist}
          onOpenConcierge={(subject) => {
            setSelectedProduct(null)
            setAccountModal({ open: true, tab: 'concierge', subject })
          }}
        />
      )}

      {activeLook && (
        <LookbookModal
          look={activeLook}
          onClose={() => setActiveLook(null)}
          onSelectProduct={(prod) => setSelectedProduct({ product: prod })}
          onQuickAdd={(prod) => addToCart(prod, undefined, 1, true)}
        />
      )}

      {storyModalOpen && (
        <AtelierStoryModal
          onClose={() => setStoryModalOpen(false)}
          onExploreCollection={() => jumpToCollection('All')}
        />
      )}

      {accountModal.open && (
        <AccountConciergeModal
          initialTab={accountModal.tab}
          prefillSubject={accountModal.subject}
          profile={profile}
          orders={orders}
          onSaveProfile={(next) => setProfile(next)}
          onNotify={showToast}
          onClose={() => setAccountModal((prev) => ({ ...prev, open: false }))}
        />
      )}

      {wishlistOpen && (
        <WishlistDrawer
          savedProducts={savedProducts}
          onClose={() => setWishlistOpen(false)}
          onRemoveWishlist={toggleWishlist}
          onMoveToBag={(prod, sz) => {
            setWishlistOpen(false)
            addToCart(prod, sz, 1, true)
          }}
          onOpenProduct={(prod) => setSelectedProduct({ product: prod })}
        />
      )}

      {cartOpen && (
        <CartDrawer
          cart={cart}
          profile={profile}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={updateCartQuantity}
          onRemoveItem={removeCartItem}
          onClearCart={() => setCart([])}
          onRecordOrder={(order) => setOrders((prev) => [order, ...prev])}
          onOpenOrders={() => setAccountModal({ open: true, tab: 'orders' })}
          onExplore={() => jumpToCollection('All')}
        />
      )}
    </main>
  )
}
