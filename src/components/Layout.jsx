import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X, MessageCircle, Phone, Mail, MapPin, ArrowUpRight, Facebook, Instagram } from 'lucide-react'
import { BUSINESS_EMAIL, BUSINESS_LOCATION, BUSINESS_PHONE, whatsappLink } from '../data'

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return <>
    <div className="announcement">PROUDLY LIBERIAN <span>·</span> FROM RAW MATERIALS TO FINISHED PRODUCTS</div>
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" onClick={close} aria-label="PUSH-THRU home"><img src="/push-thru-logo.png" alt="PUSH-THRU logo" /></Link>
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink><NavLink to="/about" onClick={close}>About Us</NavLink><NavLink to="/shop" onClick={close}>Our Product</NavLink><NavLink to="/contact" onClick={close}>Contact</NavLink>
        </nav>
        <a className="header-cta" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp Us <ArrowUpRight size={15} /></a>
      </div>
    </header>
    <main>{children}</main>
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand"><Link to="/"><img src="/push-thru-logo.png" alt="PUSH-THRU" /></Link><p>Liberian-owned manufacturing. Building locally made products from raw materials to finished goods.</p><strong>MADE IN LIBERIA.</strong></div>
        <div className="footer-links"><h3>EXPLORE</h3><Link to="/">Home</Link><Link to="/about">About PUSH-THRU</Link><Link to="/shop">Our Product</Link><Link to="/contact">Contact</Link></div>
        <div className="footer-contact"><h3>GET IN TOUCH</h3><p><Phone size={16} /> {BUSINESS_PHONE}</p><p><Mail size={16} /> {BUSINESS_EMAIL}</p><p><MapPin size={16} /> {BUSINESS_LOCATION}</p><a className="footer-wa" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Message us on WhatsApp <ArrowUpRight size={15} /></a></div>
        <div className="footer-social"><h3>FOLLOW US</h3>
          <a href="https://www.facebook.com/share/1Jy2p8SWXQ/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="PUSH-THRU on Facebook"><Facebook size={18} /><span>Facebook</span><ArrowUpRight size={14} /></a>
          <a href="https://www.instagram.com/pushthru231?hvrq=bGNjdXV0ZzNldm8z&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="PUSH-THRU on Instagram"><Instagram size={18} /><span>@pushthru231</span><ArrowUpRight size={14} /></a>
          <a href="https://www.instagram.com/mahacardellattrissi?knvt=MXU2Zmp4NmMzemRkbg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram profile mahacardellattrissi"><Instagram size={18} /><span>@mahacardellattrissi</span><ArrowUpRight size={14} /></a>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} PUSH-THRU. All rights reserved.</span><span>PROUDLY MADE IN LIBERIA</span></div>
    </footer>
  </>
}
