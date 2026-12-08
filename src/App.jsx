
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'

import {
  Link,
  NavLink,
  Route,
  Routes,
  useNavigate,
  useLocation,
  useParams
} from 'react-router-dom'

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Factory,
  Facebook,
  Instagram,
  Menu,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X
} from 'lucide-react'

import {
  BUSINESS_EMAIL,
  BUSINESS_LOCATION,
  BUSINESS_PHONE,
  whatsappLink
} from './data'

import Admin from './pages/Admin'
import HomePage from './pages/Home'
import { supabase } from './supabase'

// ========================================
// PRODUCTS
// ========================================

const PRODUCTS = [
  {
    id: 'everyday-cap',
    name: 'PUSH-THRU Everyday Cap',
    category: 'Accessories',
    priceUSD: 15,
    description:
      'A clean everyday cap carrying the PUSH-THRU identity. Designed for comfortable daily wear.',
    image: null,
    badge: 'FIRST DROP'
  }
]

const DEFAULT_EXCHANGE_RATE = 185

// ========================================
// CART CONTEXT
// ========================================

const CartContext = createContext(null)

const useCart = () => useContext(CartContext)

const money = (amount, currency, exchangeRate = DEFAULT_EXCHANGE_RATE) =>
  currency === 'LRD'
    ? `L$${(amount * exchangeRate).toLocaleString('en-US', {
        maximumFractionDigits: 2
      })}`
    : `$${amount.toFixed(2)}`

// ========================================
// PRICE DISPLAY
// ========================================

function Price({ amount }) {
  const { currency, exchangeRate } = useCart()

  if (currency === 'USD') {
    return <strong>{money(amount, 'USD')}</strong>
  }

  if (currency === 'LRD') {
    return <strong>{money(amount, 'LRD', exchangeRate)}</strong>
  }

  return (
    <span className="dual-price">
      <strong>{money(amount, 'USD')}</strong>
      <small>{money(amount, 'LRD', exchangeRate)}</small>
    </span>
  )
}

// ========================================
// CAP ILLUSTRATION
// ========================================

function CapIllustration() {
  return (
    <div className="cap-art" aria-label="Black PUSH-THRU cap">
      <div className="cap-top" />
      <div className="cap-brim" />
      <div className="cap-seam" />
    </div>
  )
}

// ========================================
// HEADER
// ========================================

function Header() {
  const [open, setOpen] = useState(false)

  const {
    count,
    currency,
    setCurrency
  } = useCart()

  return (
    <>
      <div className="announcement">
        MADE IN LIBERIA
        <span>•</span>
        BUILDING QUALITY. CREATING OPPORTUNITIES.
      </div>

      <header className="site-header">
        <div className="nav-wrap">

          <Link
            to="/"
            className="brand"
            onClick={() => setOpen(false)}
          >
            <img
              src="/push-thru-logo.png"
              alt="PUSH-THRU"
            />
          </Link>

          <nav className={`nav-links ${open ? 'open' : ''}`}>
            <NavLink to="/" onClick={() => setOpen(false)}>
              HOME
            </NavLink>

            <NavLink to="/products" onClick={() => setOpen(false)}>
              SHOP
            </NavLink>

            <NavLink to="/about" onClick={() => setOpen(false)}>
              ABOUT
            </NavLink>

            <NavLink to="/contact" onClick={() => setOpen(false)}>
              CONTACT
            </NavLink>
          </nav>

          <div className="header-tools">

            <label className="currency-select">
              <span>Currency</span>

              <select
                value={currency}
                onChange={e => setCurrency(e.target.value)}
                aria-label="Display currency"
              >
                <option value="Both">USD + LRD</option>
                <option value="USD">USD</option>
                <option value="LRD">LRD</option>
              </select>

              <ChevronDown size={13} />
            </label>

            <Link
              to="/cart"
              className="cart-link"
              aria-label={`Shopping cart with ${count} items`}
            >
              <ShoppingBag size={19} />
              <span>Cart</span>
              <b>{count}</b>
            </Link>

            <button
              className="mobile-toggle"
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation"
              aria-expanded={open}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>
      </header>
    </>
  )
}

// ========================================
// FOOTER
// ========================================

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">

        <div className="footer-brand">
          <img
            src="/push-thru-logo.png"
            alt="PUSH-THRU"
          />

          <p>
            Made in Liberia. Building quality products
            and creating opportunities through local manufacturing.
          </p>

          <strong>
            BUILDING QUALITY. CREATING OPPORTUNITIES.
          </strong>
        </div>

        <div>
          <h3>EXPLORE</h3>

          <div className="footer-links">
            <Link to="/products">Shop products</Link>
            <Link to="/about">About PUSH-THRU</Link>
            <Link to="/contact">Contact us</Link>
            <Link to="/cart">Shopping cart</Link>
            <Link to="/admin">Admin Login</Link>
          </div>
        </div>

        <div className="footer-contact">
          <h3>GET IN TOUCH</h3>

          <p>{BUSINESS_PHONE}</p>
          <p>{BUSINESS_EMAIL}</p>
          <p>{BUSINESS_LOCATION}</p>

          <a
            className="footer-wa"
            href={whatsappLink(
              'Hello PUSH-THRU, I have a question about your products.'
            )}
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="footer-social">
          <h3>FOLLOW US</h3>

          <a
            href="https://www.facebook.com/share/1Jy2p8SWXQ/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="PUSH-THRU on Facebook"
          >
            <Facebook size={18} />
            <span>Facebook</span>
            <ArrowUpRight size={14} />
          </a>

          <a
            href="https://www.instagram.com/pushthru231?hvrq=bGNjdXV0ZzNldm8z&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="PUSH-THRU Instagram account"
          >
            <Instagram size={18} />
            <span>@pushthru231</span>
            <ArrowUpRight size={14} />
          </a>

          <a
            href="https://www.instagram.com/mahacardellattrissi?knvt=MXU2Zmp4NmMzemRkbg%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram profile mahacardellattrissi"
          >
            <Instagram size={18} />
            <span>@mahacardellattrissi</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} PUSH-THRU.
          ALL RIGHTS RESERVED.
        </span>

        <span>PROUDLY MADE IN LIBERIA</span>
      </div>
    </footer>
  )
}

// ========================================
// INLINE PRODUCT QUANTITY
// ========================================

function InlineQuantity({ product }) {
  const {
    items,
    add,
    change,
    currency,
    exchangeRate
  } = useCart()

  const entry = items.find(
    item => item.product.id === product.id
  )

  const quantity = entry?.quantity || 0

  const stock = Math.max(0, Number(product.stockQuantity ?? 0))
  const atLimit = quantity >= stock

  if (!quantity) {
    if (stock < 1) return <span className="stock-unavailable">OUT OF STOCK</span>
    return (
      <button
        className="add-cart"
        onClick={() => add(product)}
        aria-label={`Add ${product.name} to order`}
      >
        <Plus size={18} />
        <span>Add</span>
      </button>
    )
  }

  return (
    <div
      className="inline-order-control"
      aria-label={`${product.name} quantity`}
    >
      <div className="inline-quantity">
        <button
          onClick={() => change(product.id, quantity - 1)}
          aria-label={`Decrease ${product.name} quantity`}
        >
          <Minus size={15} />
        </button>

        <strong>{quantity}</strong>

        <button
          onClick={() => change(product.id, quantity + 1)}
          disabled={atLimit}
          aria-label={`Increase ${product.name} quantity`}
        >
          <Plus size={15} />
        </button>
      </div>

      <small className="inline-line-total">
        {stock - quantity} remaining in stock.
      </small>
      <small className="inline-line-total">
        Item total:{' '}
        {money(
          product.priceUSD * quantity,
          currency === 'LRD' ? 'LRD' : 'USD',
          exchangeRate
        )}

        {currency === 'Both'
          ? ` / ${money(product.priceUSD * quantity, 'LRD', exchangeRate)}`
          : ''}
      </small>
    </div>
  )
}

// ========================================
// PRODUCT CARD
// ========================================

function ProductCard({ product }) {
  return (
    <article className="shop-card">
      <Link
        to={`/products/${product.id}`}
        className="shop-card-image"
      >
        <span className="product-badge">
          {product.badge}
        </span>

        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 16 }}
          />
        ) : (
          <CapIllustration />
        )}

        <span className="image-caption">
          PUSH-THRU / LIBERIA
        </span>
      </Link>

      <div className="shop-card-info">
        <div className="shop-card-description">
          <small>{product.category}</small>

          <h3>
            <Link to={`/products/${product.id}`}>
              {product.name}
            </Link>
          </h3>

          <Price amount={product.priceUSD} />
          <small className="product-stock-label">{Number(product.stockQuantity || 0)} available</small>
        </div>

        <InlineQuantity product={product} />
      </div>
    </article>
  )
}

// ========================================
// OLD HOME PAGE
// Kept here but no longer used by the route.
// ========================================

function Home() {
  return (
    <>
      <section className="hero shop-hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <i />
            MADE IN LIBERIA
          </span>

          <h1>
            BUILDING QUALITY.
            <br />
            <em>CREATING</em>
            <br />
            OPPORTUNITIES.
          </h1>

          <p>
            Discover products made with purpose.
            PUSH-THRU is a Liberian manufacturing company
            committed to building quality and creating opportunities.
          </p>

          <div className="hero-actions">
            <Link className="button button-light" to="/products">
              SHOP PRODUCTS
              <ArrowRight size={16} />
            </Link>

            <Link className="button button-outline" to="/about">
              OUR STORY
            </Link>
          </div>

          <div className="hero-footnote">
            LOCAL MANUFACTURING <span>•</span> LIBERIAN AMBITION
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-art-frame">
            <CapIllustration />

            <div className="hero-art-caption">
              <span>THE FIRST DROP</span>
              <b>PUSH-THRU EVERYDAY CAP</b>
            </div>
          </div>

          <div className="hero-stamp">
            <span>PT</span>
            <b>
              MADE IN
              <br />
              LIBERIA
            </b>
          </div>
        </div>
      </section>

      <section className="intro-band">
        <span>MORE THAN A PRODUCT</span>

        <h2>
          Built here. Made with purpose.
          <br />
          <strong>Ready to PUSH-THRU.</strong>
        </h2>

        <p>
          We believe local manufacturing can create
          quality products, meaningful work and new opportunities.
        </p>
      </section>

      <section className="page-wrap featured-shop">
        <div className="section-heading">
          <span className="eyebrow dark-eyebrow">
            SHOP PUSH-THRU
          </span>

          <h2>Featured product</h2>

          <p>
            Start with our first featured item.
            More products will be added as the catalogue grows.
          </p>
        </div>

        <div className="shop-grid">
          {PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <Link to="/products" className="text-link">
          VIEW ALL PRODUCTS
          <ArrowRight size={16} />
        </Link>
      </section>

      <section className="contact-strip">
        <div>
          <span className="eyebrow">
            HAVE A BUSINESS ENQUIRY?
          </span>

          <h2>Let's build something together.</h2>

          <p>
            Contact our team about products, bulk orders
            or manufacturing enquiries.
          </p>
        </div>

        <Link className="button button-light" to="/contact">
          CONTACT PUSH-THRU
          <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  )
}

// ========================================
// PRODUCTS PAGE
// ========================================

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProducts() {
      setLoading(true)
      setError('')

      const { data, error: loadError } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (loadError) {
        console.error('Shop products error:', loadError)
        setError('Products could not be loaded. Please refresh the page or try again later.')
      } else {
        setProducts((data || []).map(product => ({
          id: product.id,
          name: product.name,
          category: product.category || 'Products',
          priceUSD: Number(product.price_usd || 0),
          description: product.description || '',
          image: product.image_path || null,
          badge: 'PUSH-THRU',
          stockQuantity: Number(product.stock_quantity || 0)
        })))
      }

      setLoading(false)
    }

    loadProducts()
  }, [])

  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">THE PUSH-THRU COLLECTION</span>
        <h1>SHOP PRODUCTS.</h1>
        <p>Explore products manufactured by PUSH-THRU, proudly made in Liberia.</p>
      </section>

      <section className="page-wrap products-area">
        <div className="catalogue-toolbar">
          <span>{loading ? 'Loading products...' : `${products.length} product${products.length === 1 ? '' : 's'}`}</span>
          <span>Prices available in USD and LRD</span>
        </div>

        {loading && <p>Loading our products...</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && products.length === 0 && (
          <p>No active products are available at the moment.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="shop-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  )
}

// ========================================
// PRODUCT DETAILS
// ========================================

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProduct() {
      setLoading(true)
      setError('')

      const { data, error: loadError } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .eq('is_active', true)
        .maybeSingle()

      if (loadError) {
        console.error('Product detail error:', loadError)
        setError('This product could not be loaded right now.')
      } else if (data) {
        setProduct({
          id: data.id,
          name: data.name,
          category: data.category || 'Products',
          priceUSD: Number(data.price_usd || 0),
          description: data.description || '',
          image: data.image_path || null,
          badge: 'PUSH-THRU',
          stockQuantity: Number(data.stock_quantity || 0)
        })
      } else {
        setError('This product is unavailable or may have been removed.')
      }

      setLoading(false)
    }

    loadProduct()
  }, [id])

  if (loading) return <section className="page-wrap product-detail">Loading product...</section>
  if (error || !product) return <section className="page-wrap product-detail"><p role="alert">{error || 'Product not found.'}</p><Link to="/products" className="text-link">BACK TO SHOP</Link></section>

  return (
    <section className="page-wrap product-detail">
      <div className="detail-art">
        {product.image ? (
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 20 }} />
        ) : (
          <CapIllustration />
        )}
      </div>

      <div className="detail-copy">
        <span className="eyebrow dark-eyebrow">{product.category}</span>
        <h1>{product.name}</h1>
        <div className="detail-price"><Price amount={product.priceUSD} /></div>
        <p>{product.description}</p>
        <p className="detail-note">Made for everyday use. Contact PUSH-THRU for availability, bulk quantities and product questions.</p>
        <div className="detail-order-box">
          <b>ADD TO YOUR ORDER</b>
          <InlineQuantity product={product} />
        </div>
        <div className="detail-perks">
          <span><Package size={17} /> Product availability confirmed by team</span>
          <span><Truck size={17} /> Delivery details arranged at checkout</span>
        </div>
      </div>
    </section>
  )
}

// ========================================
// SHOPPING CART
// ========================================

function Cart() {
  const {
    items,
    change,
    remove,
    subtotal,
    clear
  } = useCart()

  const navigate = useNavigate()

  return (
    <>
      <section className="page-hero cart-hero">
        <span className="eyebrow">YOUR SELECTION</span>

        <h1>SHOPPING CART.</h1>

        <p>
          Review your items before continuing to checkout.
        </p>
      </section>

      <section className="page-wrap cart-area">
        {items.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={42} />

            <h2>Your cart is empty</h2>

            <p>
              Explore the PUSH-THRU collection
              and add a product to get started.
            </p>

            <Link to="/products" className="button button-dark">
              SHOP PRODUCTS
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {items.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <div className="cart-item-art">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 10 }}
                      />
                    ) : (
                      <CapIllustration />
                    )}
                  </div>

                  <div className="cart-item-info">
                    <small>{product.category}</small>

                    <h3>{product.name}</h3>

                    <Price amount={product.priceUSD} />

                    <div className="quantity-control">
                      <button
                        onClick={() => change(product.id, quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>

                      <span>{quantity}</span>

                      <button
                        onClick={() => change(product.id, quantity + 1)}
                        disabled={quantity >= Number(product.stockQuantity ?? 0)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <small>{Math.max(0, Number(product.stockQuantity ?? 0) - quantity)} remaining in stock</small>
                  </div>

                  <div className="cart-item-end">
                    <strong>
                      <Price amount={product.priceUSD * quantity} />
                    </strong>

                    <button
                      className="remove-item"
                      onClick={() => remove(product.id)}
                    >
                      <Trash2 size={15} />
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <aside className="order-summary">
              <h2>ORDER SUMMARY</h2>

              <div>
                <span>Subtotal</span>
                <Price amount={subtotal} />
              </div>

              <div>
                <span>Delivery</span>
                <small>Confirmed after order</small>
              </div>

              <div className="summary-total">
                <b>Estimated total</b>
                <Price amount={subtotal} />
              </div>

              <button
                className="button button-dark checkout-button"
                onClick={() => navigate('/checkout')}
              >
                PROCEED TO CHECKOUT
                <ArrowRight size={16} />
              </button>

              <button className="clear-cart" onClick={clear}>
                Clear cart
              </button>

              <p>
                Final delivery charges and availability
                will be confirmed by PUSH-THRU.
              </p>
            </aside>
          </div>
        )}
      </section>
    </>
  )
}

// ========================================
// CHECKOUT
// ========================================

function Checkout() {
  const {
    items,
    subtotal,
    clear,
    currency,
    exchangeRate,
    refreshStock
  } = useCart()

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: ''
  })

  const [done, setDone] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const update = event => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    })
  }

  const submit = async event => {
    event.preventDefault()

    if (submitting || !items.length) return

    setSubmitting(true)
    setSubmitError('')

    // Open a temporary tab during the user click so the browser
    // is less likely to block WhatsApp after the database save.
    const whatsappWindow = window.open('about:blank', '_blank')

    try {
      // The database function locks each product row, checks stock,
      // creates the order and order items, and deducts stock atomically.
      const { data: savedOrderId, error: orderError } = await supabase.rpc(
        'place_push_thru_order',
        {
          p_customer: {
            customer_name: form.name.trim(),
            customer_phone: form.phone.trim(),
            customer_email: form.email.trim() || null,
            delivery_address: form.address.trim() || null,
            customer_notes: form.notes.trim() || null
          },
          p_items: items.map(item => ({
            product_id: item.product.id,
            quantity: item.quantity
          })),
          p_currency: String(currency || 'Both').toLowerCase(),
          p_exchange_rate: exchangeRate
        }
      )

      if (orderError) {
        throw new Error(`Could not place your order: ${orderError.message}`)
      }

      const savedOrder = { id: savedOrderId }
      if (!savedOrder.id) throw new Error('The database did not return an order reference.')

      // Build the WhatsApp message after both database inserts succeed.
      const message = `Hello PUSH-THRU, I would like to place an order.

Order reference: ${savedOrder.id}

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || 'Not provided'}
Address: ${form.address}

Items:
${items.map(item =>
  `${item.product.name} x ${item.quantity} — $${(item.product.priceUSD * item.quantity).toFixed(2)} / L$${(item.product.priceUSD * item.quantity * exchangeRate).toLocaleString('en-US', { maximumFractionDigits: 2 })}`
).join('\n')}

Subtotal: $${subtotal.toFixed(2)} / L$${(subtotal * exchangeRate).toLocaleString('en-US', { maximumFractionDigits: 2 })}

Notes: ${form.notes || 'None'}

Please confirm availability, LRD equivalent and delivery.`

      const localOrder = {
        ...form,
        orderId: savedOrder.id,
        items: items.map(item => ({
          name: item.product.name,
          quantity: item.quantity,
          unitPriceUSD: item.product.priceUSD
        })),
        subtotalUSD: subtotal,
        subtotalLRD: Number((subtotal * exchangeRate).toFixed(2)),
        currencyDisplay: String(currency || 'Both').toLowerCase(),
        exchangeRateUsed: exchangeRate,
        createdAt: new Date().toISOString(),
        status: 'pending'
      }

      localStorage.setItem(
        'pushthru-last-order',
        JSON.stringify(localOrder)
      )

      const whatsappUrl = whatsappLink(message)

      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.opener = null
        whatsappWindow.location.href = whatsappUrl
      } else {
        window.location.href = whatsappUrl
      }

      setDone(true)
      await refreshStock()
      clear()
    } catch (error) {
      if (whatsappWindow && !whatsappWindow.closed) {
        whatsappWindow.close()
      }

      setSubmitError(
        error.message || 'Something went wrong while saving your order.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (!items.length && !done) {
    return (
      <section className="page-wrap empty-cart">
        <h2>Your cart is empty</h2>

        <Link to="/products" className="button button-dark">
          SHOP PRODUCTS
        </Link>
      </section>
    )
  }

  return (
    <section className="page-wrap checkout-area">
      <div>
        <span className="eyebrow dark-eyebrow">
          FINAL STEP
        </span>

        <h1>CHECKOUT.</h1>

        <p>
          Enter your details. Your order will be saved
          and sent to PUSH-THRU through WhatsApp.
        </p>

        {done ? (
          <div className="success-panel">
            <Check size={30} />

            <h2>Order successfully recorded!</h2>

            <p>
              Your order has been saved in the PUSH-THRU
              database. WhatsApp should open with your
              order details. Send the message to complete
              your request.
            </p>

            <Link to="/products" className="text-link">
              CONTINUE SHOPPING
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <form className="checkout-form" onSubmit={submit}>
            <label>
              Full name

              <input
                required
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Your full name"
              />
            </label>

            <label>
              Phone / WhatsApp

              <input
                required
                name="phone"
                value={form.phone}
                onChange={update}
                placeholder="Your contact number"
              />
            </label>

            <label>
              Email address
              <small>(optional)</small>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                placeholder="you@example.com"
              />
            </label>

            <label>
              Delivery address / location

              <textarea
                required
                name="address"
                value={form.address}
                onChange={update}
                placeholder="Enter your delivery location"
                rows="3"
              />
            </label>

            <label>
              Order notes
              <small>(optional)</small>

              <textarea
                name="notes"
                value={form.notes}
                onChange={update}
                placeholder="Any additional details"
                rows="3"
              />
            </label>

            {submitError && (
              <div className="admin-error" role="alert">
                {submitError}
              </div>
            )}

            <button
              className="button button-dark"
              type="submit"
              disabled={submitting}
            >
              {submitting
                ? 'SAVING YOUR ORDER...'
                : 'SEND ORDER VIA WHATSAPP'}

              <ArrowUpRight size={16} />
            </button>
          </form>
        )}
      </div>

      <aside className="order-summary">
        <h2>YOUR ORDER</h2>

        {items.map(item => (
          <div key={item.product.id}>
            <span>
              {item.product.name} × {item.quantity}
            </span>

            <Price
              amount={item.product.priceUSD * item.quantity}
            />
          </div>
        ))}

        <div className="summary-total">
          <b>Subtotal</b>
          <Price amount={subtotal} />
        </div>

        <p>
          Payment and delivery arrangements will be confirmed
          directly with the PUSH-THRU team.
          Online card payment is not activated yet.
        </p>
      </aside>
    </section>
  )
}

// ========================================
// ABOUT PAGE
// ========================================

function About() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">OUR COMPANY</span>

        <h1>MADE IN LIBERIA.</h1>

        <p>
          PUSH-THRU is a Liberian manufacturing company
          focused on building quality and creating opportunities.
        </p>
      </section>

      <section className="page-wrap about-story">
        <div>
          <span className="eyebrow dark-eyebrow">
            WHO WE ARE
          </span>

          <h2>
            Building locally.
            <br />
            Moving forward.
          </h2>
        </div>

        <div>
          <p className="large-copy">
            We believe in the potential of Liberian manufacturing
            and the value of products made with care,
            purpose and ambition.
          </p>

          <p>
            Our goal is to grow a company that contributes
            to local opportunity while delivering products
            customers can feel confident choosing.
          </p>
        </div>
      </section>
    </>
  )
}

// ========================================
// CONTACT PAGE
// ========================================

function Contact() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">TALK TO OUR TEAM</span>

        <h1>LET'S CONNECT.</h1>

        <p>
          Questions about a product, bulk order
          or manufacturing opportunity?
          Get in touch with PUSH-THRU.
        </p>
      </section>

      <section className="page-wrap contact-content">
        <div className="contact-intro">
          <h2>We're ready to hear from you.</h2>

          <p>
            Reach out directly and our team can help
            with product availability, order details
            and business enquiries.
          </p>

          <a
            className="button button-dark"
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
          >
            CHAT ON WHATSAPP
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="contact-details">
          <div className="contact-static">
            <span><Factory /></span>

            <div>
              <small>LOCATION</small>
              <b>{BUSINESS_LOCATION}</b>
            </div>
          </div>

          <div className="contact-static">
            <span><Package /></span>

            <div>
              <small>PHONE</small>
              <b>{BUSINESS_PHONE}</b>
            </div>
          </div>

          <div className="contact-static">
            <span><ArrowUpRight /></span>

            <div>
              <small>EMAIL</small>
              <b>{BUSINESS_EMAIL}</b>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// ========================================
// 404 PAGE
// ========================================

function NotFound() {
  return (
    <section className="page-wrap not-found">
      <h1>Page not found</h1>

      <p>
        The page you're looking for doesn't exist.
      </p>

      <Link to="/" className="button button-dark">
        RETURN HOME
      </Link>
    </section>
  )
}

// ========================================
// HOMEPAGE CART BRIDGE
// Passes the existing cart context into the Supabase-connected homepage.
// ========================================

function HomeRoute() {
  const cart = useCart()
  return <HomePage cart={cart} />
}

// ========================================
// MAIN APPLICATION
// ========================================

export default function App() {
  const location = useLocation()
  const isAdminPage = location.pathname.startsWith('/admin')

  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('pushthru-cart') || '[]'
      )
    } catch {
      return []
    }
  })

  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('pushthru-currency') || 'Both'
  })

  const [exchangeRate, setExchangeRate] = useState(DEFAULT_EXCHANGE_RATE)

  const refreshExchangeRate = async () => {
    const { data, error } = await supabase
      .from('store_settings')
      .select('usd_to_lrd')
      .eq('id', 'default')
      .single()

    if (error) {
      console.error('Could not load the current exchange rate:', error)
      return
    }

    const rate = Number(data?.usd_to_lrd)
    if (Number.isFinite(rate) && rate > 0) {
      setExchangeRate(rate)
    }
  }

  const refreshStock = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('id, stock_quantity, price_usd, name, description, image_path, is_active')

    if (error) {
      console.error('Could not refresh product stock:', error)
      return
    }

    const liveProducts = new Map(
      (data || []).map(product => [String(product.id), product])
    )

    setItems(current =>
      current.map(item => {
        const live = liveProducts.get(String(item.product.id))

        if (!live) return item

        return {
          ...item,
          product: {
            ...item.product,
            name: live.name,
            priceUSD: Number(live.price_usd || 0),
            description: live.description || '',
            image: live.image_path || null,
            stockQuantity: Number(live.stock_quantity || 0),
            isActive: live.is_active
          }
        }
      })
    )
  }

  useEffect(() => {
    refreshStock()
    const stockTimer = window.setInterval(refreshStock, 30000)
    return () => window.clearInterval(stockTimer)
  }, [])

  useEffect(() => {
    refreshExchangeRate()
    const rateTimer = window.setInterval(refreshExchangeRate, 60000)
    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible') refreshExchangeRate()
    }
    document.addEventListener('visibilitychange', refreshWhenVisible)

    return () => {
      window.clearInterval(rateTimer)
      document.removeEventListener('visibilitychange', refreshWhenVisible)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(
      'pushthru-cart',
      JSON.stringify(items)
    )
  }, [items])

  useEffect(() => {
    localStorage.setItem(
      'pushthru-currency',
      currency
    )
  }, [currency])

  const add = product => {
    if (Number(product.stockQuantity ?? 0) < 1) return
    setItems(old => {
      const found = old.find(
        item => item.product.id === product.id
      )

      if (found) {
        if (found.quantity >= Number(product.stockQuantity ?? 0)) return old
        return old.map(item =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        )
      }

      return [
        ...old,
        {
          product,
          quantity: 1
        }
      ]
    })
  }

  const change = (id, quantity) => {
    setItems(old => {
      const current = old.find(item => item.product.id === id)
      if (quantity > Number(current?.product.stockQuantity ?? 0)) return old
      if (quantity < 1) {
        return old.filter(
          item => item.product.id !== id
        )
      }

      return old.map(item =>
        item.product.id === id
          ? {
              ...item,
              quantity
            }
          : item
      )
    })
  }

  const remove = id => {
    setItems(old =>
      old.filter(item => item.product.id !== id)
    )
  }

  const clear = () => {
    setItems([])
  }

  const count = items.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const subtotal = items.reduce(
    (total, item) =>
      total + item.product.priceUSD * item.quantity,
    0
  )

  const value = useMemo(() => ({
    items,
    add,
    change,
    remove,
    clear,
    count,
    subtotal,
    currency,
    setCurrency,
    exchangeRate,
    refreshExchangeRate,
    refreshStock
  }), [
    items,
    count,
    subtotal,
    currency,
    exchangeRate,
    refreshExchangeRate,
    refreshStock
  ])

  return (
    <CartContext.Provider value={value}>
      {!isAdminPage && <Header />}

      <main>
        <Routes>
          {/* Supabase-connected homepage */}
          <Route path="/" element={<HomeRoute />} />

          <Route path="/products" element={<Products />} />

          <Route
            path="/products/:id"
            element={<ProductDetail />}
          />

          <Route path="/cart" element={<Cart />} />

          <Route path="/checkout" element={<Checkout />} />

          <Route path="/about" element={<About />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/admin" element={<Admin />} />


          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!isAdminPage && <Footer />}
    </CartContext.Provider>
  )
}
