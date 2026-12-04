
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, Factory, Layers3, PackageCheck,
  MessageCircle, Minus, Plus, ShoppingBag
} from 'lucide-react'
import { whatsappLink } from '../data'
import { supabase } from '../supabase'

const styles = `
.home-page{background:#f5f5f2;color:#171717;overflow:hidden}.home-page *{box-sizing:border-box}.home-page a{text-decoration:none}
.home-hero{background:#171717;color:#fff;min-height:620px;padding:85px 7%;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:55px}
.home-eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:11px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#c62828}.home-eyebrow i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#c62828}
.home-hero h1{margin:28px 0;font-size:clamp(42px,6vw,76px);line-height:1.02;letter-spacing:-3px;font-weight:900}.home-hero h1 em{color:#c62828;font-style:normal}.home-hero-copy>p{max-width:550px;color:#c7c7c7;font-size:16px;line-height:1.9}
.home-actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:32px}.home-button{min-height:49px;padding:0 22px;display:inline-flex;align-items:center;justify-content:center;gap:10px;font-size:13px;font-weight:800;transition:.2s ease}.home-button-light{background:#fff;color:#171717}.home-button-light:hover{background:#c62828;color:#fff}.home-button-outline{border:1px solid #777;color:#fff}.home-button-outline:hover{background:#fff;color:#171717}.home-footnote{margin-top:55px;padding-top:18px;border-top:1px solid #444;color:#aaa;font-size:10px;font-weight:800;letter-spacing:2px}
.home-hero-art{position:relative;padding:25px}.home-logo-frame{min-height:350px;background:#252525;border:1px solid #444;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:35px}.home-logo-frame img{width:min(100%,390px);height:230px;object-fit:contain}.home-logo-caption{width:100%;margin-top:25px;padding-top:18px;border-top:1px solid #444;display:flex;flex-direction:column;gap:8px}.home-logo-caption span{color:#c62828;font-size:10px;font-weight:800;letter-spacing:2px}.home-logo-caption b{font-size:12px;letter-spacing:1px}.home-stamp{position:absolute;right:0;bottom:-12px;width:120px;height:120px;border-radius:50%;background:#c62828;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;transform:rotate(9deg)}.home-stamp strong{font-size:30px;line-height:1}.home-stamp span{margin-top:7px;font-size:10px;font-weight:900;letter-spacing:1px}
.home-intro{padding:95px 7%;text-align:center;background:#fff}.home-intro>span,.home-section-label{color:#c62828;font-size:11px;font-weight:900;letter-spacing:2px}.home-intro h2{margin:22px auto;font-size:clamp(30px,4.5vw,52px);line-height:1.2;letter-spacing:-1.5px}.home-intro h2 strong{color:#c62828}.home-intro p{max-width:650px;margin:auto;color:#666;line-height:1.9}
.home-process{padding:95px 7%;background:#f5f5f2}.home-section-heading{max-width:650px;margin-bottom:45px}.home-section-heading h2{margin:18px 0;font-size:clamp(34px,4vw,52px);line-height:1.1;letter-spacing:-2px}.home-section-heading p{color:#666;line-height:1.8}.home-process-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.home-process-card{background:#fff;padding:35px;border:1px solid #e8e8e4;transition:.25s ease}.home-process-card:hover{transform:translateY(-5px);border-color:#c62828}.home-process-icon{width:58px;height:58px;display:grid;place-items:center;background:#f5e9e9;color:#c62828;margin-bottom:30px}.home-process-card small{color:#c62828;font-size:10px;font-weight:900;letter-spacing:1.5px}.home-process-card h3{margin:15px 0 10px;font-size:22px}.home-process-card p{color:#666;font-size:14px;line-height:1.8}
.home-products{background:#171717;color:#fff;padding:90px 7%}.home-products-inner{max-width:1300px;margin:auto}.home-products h2{margin:20px 0;font-size:clamp(35px,4vw,54px);line-height:1.1}.home-products h2 em{color:#c62828;font-style:normal}.home-products-description{color:#aaa;max-width:600px;line-height:1.8;margin-bottom:38px}.home-product-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:24px}.home-product-card{background:#fff;color:#171717;overflow:hidden}.home-product-image{height:260px;background:#eee;display:flex;justify-content:center;align-items:center;overflow:hidden}.home-product-image img{width:100%;height:100%;object-fit:contain;padding:12px}.home-product-content{padding:23px}.home-product-content h3{font-size:18px;margin:0 0 10px}.home-product-content p{color:#666;font-size:13px;line-height:1.7;min-height:44px}.home-product-bottom{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:20px}.home-product-price{font-size:19px;font-weight:900}.home-product-link{display:inline-flex;align-items:center;gap:7px;padding:11px 14px;background:#171717;color:#fff;font-size:12px;font-weight:800}.home-product-link:hover{background:#c62828}
.home-order-panel{margin-top:18px;padding-top:17px;border-top:1px solid #e8e8e8}.home-add-cart{width:100%;min-height:45px;border:none;background:#171717;color:#fff;display:flex;justify-content:center;align-items:center;gap:9px;font-size:13px;font-weight:800;cursor:pointer;transition:.2s ease}.home-add-cart:hover{background:#c62828}.home-inline-quantity{display:flex;align-items:center;justify-content:center;gap:20px}.home-inline-quantity button{width:38px;height:38px;border:1px solid #ddd;background:#f5f5f2;color:#171717;display:grid;place-items:center;cursor:pointer}.home-inline-quantity button:hover{background:#c62828;color:#fff;border-color:#c62828}.home-inline-quantity strong{min-width:25px;text-align:center;font-size:17px}.home-order-total{display:block;text-align:center;margin-top:12px;color:#666;font-size:12px;font-weight:700}
.home-empty{color:#ccc;padding:25px;border:1px solid #444}.home-explore{text-align:center;margin-top:42px}.home-commitment{padding:95px 7%;background:#fff;text-align:center}.home-commitment h2{margin:20px 0;font-size:clamp(32px,4vw,50px)}.home-commitment p{max-width:650px;margin:auto;color:#666;line-height:1.9}.home-text-link{display:inline-flex;align-items:center;gap:8px;margin-top:25px;color:#c62828;font-size:13px;font-weight:900}
.home-contact{background:#c62828;color:#fff;padding:65px 7%;display:flex;justify-content:space-between;align-items:center;gap:30px}.home-contact .home-eyebrow{color:#fff}.home-contact h2{font-size:clamp(28px,4vw,42px);margin:15px 0}.home-contact p{color:#f2dede;line-height:1.8}.home-contact .home-button-light:hover{background:#171717;color:#fff}.home-loading{color:#fff;padding:20px 0}
@media(max-width:850px){.home-hero{grid-template-columns:1fr;padding-top:65px}.home-hero-art{max-width:600px;width:100%;margin:auto}.home-process-grid{grid-template-columns:1fr}}
@media(max-width:600px){.home-hero{padding:55px 6%}.home-hero h1{letter-spacing:-2px}.home-hero-art{padding:10px}.home-logo-frame{min-height:260px;padding:20px}.home-logo-frame img{height:170px}.home-stamp{width:90px;height:90px}.home-stamp strong{font-size:23px}.home-stamp span{font-size:8px}.home-intro,.home-process,.home-products,.home-commitment{padding:65px 6%}.home-contact{padding:55px 6%;align-items:flex-start;flex-direction:column}.home-actions{flex-direction:column;align-items:stretch}.home-button{width:100%}.home-product-bottom{align-items:flex-start;flex-direction:column}}
`

export default function Home({ cart }) {
  const exchangeRate = Number(cart.exchangeRate) > 0
    ? Number(cart.exchangeRate)
    : 185

  const [products, setProducts] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [productError, setProductError] = useState('')

  useEffect(() => {
    async function loadProducts() {
      setLoadingProducts(true)
      setProductError('')
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Homepage products error:', error)
        setProductError('Our products could not be loaded right now.')
      } else {
        setProducts(data || [])
      }
      setLoadingProducts(false)
    }
    loadProducts()
  }, [])

  const formatPrice = price => new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD'
  }).format(Number(price || 0))

  const formatItemTotal = amount => {
    const usd = formatPrice(amount)
    const lrd = `L$${new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 2
    }).format(amount * exchangeRate)}`
    if (cart.currency === 'USD') return usd
    if (cart.currency === 'LRD') return lrd
    return `${usd} / ${lrd}`
  }

  return (
    <>
      <style>{styles}</style>
      <main className="home-page">
        <section className="home-hero">
          <div className="home-hero-copy">
            <span className="home-eyebrow"><i /> LIBERIAN-OWNED MANUFACTURING COMPANY</span>
            <h1>MADE IN LIBERIA.<br /><em>BUILT WITH PURPOSE.</em></h1>
            <p>We make our own products — taking raw materials through our production process to create finished goods right here in Liberia.</p>
            <div className="home-actions">
              <Link className="home-button home-button-light" to="/about">Discover our story <ArrowRight size={17} /></Link>
              <a className="home-button home-button-outline" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Talk to us</a>
            </div>
            <div className="home-footnote">FROM RAW MATERIALS TO FINISHED PRODUCTS</div>
          </div>
          <div className="home-hero-art">
            <div className="home-logo-frame">
              <img src="/push-thru-logo.png" alt="PUSH-THRU official logo" />
              <div className="home-logo-caption"><span>OUR STANDARD</span><b>LOCAL PRODUCTION. REAL PURPOSE.</b></div>
            </div>
            <div className="home-stamp"><strong>100%</strong><span>PROUDLY<br />LIBERIAN</span></div>
          </div>
        </section>

        <section className="home-intro">
          <span>OUR APPROACH</span>
          <h2>We don't just put products on the market.<br /><strong>We manufacture them.</strong></h2>
          <p>PUSH-THRU is committed to making products locally and showing what Liberian manufacturing can achieve.</p>
        </section>

        <section className="home-process">
          <div className="home-section-heading">
            <span className="home-section-label">HOW WE WORK</span>
            <h2>From raw materials<br />to finished goods.</h2>
            <p>Our work follows a manufacturing journey, with each stage contributing to the finished product.</p>
          </div>
          <div className="home-process-grid">
            <article className="home-process-card"><div className="home-process-icon"><Layers3 size={28} /></div><small>01 / MATERIALS</small><h3>Raw Materials</h3><p>We begin with the materials required to make our products.</p></article>
            <article className="home-process-card"><div className="home-process-icon"><Factory size={28} /></div><small>02 / PRODUCTION</small><h3>Manufacturing</h3><p>We carry out the production process to transform materials into products.</p></article>
            <article className="home-process-card"><div className="home-process-icon"><PackageCheck size={28} /></div><small>03 / FINISHED GOODS</small><h3>Finished Products</h3><p>Our process results in products prepared for everyday use.</p></article>
          </div>
        </section>

        <section className="home-products">
          <div className="home-products-inner">
            <span className="home-eyebrow">THE PUSH-THRU COLLECTION</span>
            <h2>Our products.<br /><em>Made with purpose.</em></h2>
            <p className="home-products-description">Explore products manufactured by PUSH-THRU, proudly made in Liberia.</p>
            {loadingProducts && <p className="home-loading">Loading our products...</p>}
            {productError && <p className="home-empty">{productError}</p>}
            {!loadingProducts && !productError && products.length === 0 && <p className="home-empty">New products are coming soon. Please check back with us.</p>}

            {!loadingProducts && !productError && products.length > 0 && (
              <div className="home-product-grid">
                {products.map(product => {
                  const cartProduct = {
                    id: product.id,
                    name: product.name,
                    category: product.category || 'Products',
                    priceUSD: Number(product.price_usd || 0),
                    description: product.description || '',
                    image: product.image_path || null,
                    badge: 'PUSH-THRU',
                    stockQuantity: Number(product.stock_quantity || 0)
                  }
                  const cartEntry = cart.items.find(item => item.product.id === cartProduct.id)
                  const quantity = cartEntry?.quantity || 0
                  const itemTotal = cartProduct.priceUSD * quantity

                  return (
                    <article className="home-product-card" key={product.id}>
                      <div className="home-product-image">
                        {product.image_path ? <img src={product.image_path} alt={product.name} /> : <PackageCheck size={65} color="#999" strokeWidth={1} />}
                      </div>
                      <div className="home-product-content">
                        <h3>{product.name}</h3>
                        <p>{product.description || 'Proudly made in Liberia.'}</p>
                        <div className="home-product-bottom">
                          <strong className="home-product-price">{formatPrice(product.price_usd)}</strong>
                          <Link className="home-product-link" to="/products">Shop now <ArrowRight size={15} /></Link>
                        </div>
                        <div className="home-order-panel">
                          <small className="home-stock-label">{cartProduct.stockQuantity} available</small>
                          {cartProduct.stockQuantity < 1 ? (
                            <span className="home-out-of-stock">OUT OF STOCK</span>
                          ) : quantity === 0 ? (
                            <button className="home-add-cart" onClick={() => cart.add(cartProduct)}>
                              <ShoppingBag size={17} /> Add to Cart
                            </button>
                          ) : (
                            <>
                              <div className="home-inline-quantity">
                                <button onClick={() => cart.change(cartProduct.id, quantity - 1)} aria-label={`Decrease ${product.name} quantity`}><Minus size={16} /></button>
                                <strong>{quantity}</strong>
                                <button onClick={() => cart.change(cartProduct.id, quantity + 1)} disabled={quantity >= cartProduct.stockQuantity} aria-label={`Increase ${product.name} quantity`}><Plus size={16} /></button>
                              </div>
                              <small className="home-order-total">Item total: {formatItemTotal(itemTotal)}</small>
                              <small className="home-order-total">{Math.max(0, cartProduct.stockQuantity - quantity)} remaining</small>
                            </>
                          )}
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
            <div className="home-explore"><Link className="home-button home-button-light" to="/products">Explore all products <ArrowRight size={17} /></Link></div>
          </div>
        </section>

        <section className="home-commitment">
          <span className="home-section-label">OUR COMMITMENT</span>
          <h2>PROUDLY MADE IN LIBERIA.</h2>
          <p>We believe in the value of local production and in creating finished products through our own manufacturing work.</p>
          <Link to="/about" className="home-text-link">More about our company <ArrowUpRight size={17} /></Link>
        </section>

        <section className="home-contact">
          <div><span className="home-eyebrow">LET'S CONNECT</span><h2>Get to know PUSH-THRU.</h2><p>Contact us to learn more about our manufacturing work and current products.</p></div>
          <Link className="home-button home-button-light" to="/contact">Contact our team <ArrowRight size={17} /></Link>
        </section>
      </main>
    </>
  )
}
