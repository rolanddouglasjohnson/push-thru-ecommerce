import { MessageCircle, Sun, ShieldCheck, Flag, ArrowUpRight } from 'lucide-react'
import { whatsappLink } from '../data'

export default function Shop() {
  const message = 'Hello PUSH-THRU, I am interested in your everyday cap. Please share more information.'
  return <>
    <section className="page-hero product-page-hero"><span className="eyebrow"><i /> OUR PRODUCT</span><h1>MADE FOR<br /><em>EVERYDAY LIFE.</em></h1><p>Our current manufactured product is an everyday cap, designed with sunny weather, practical use, comfort and style in mind.</p></section>
    <section className="catalogue page-wrap"><div className="catalogue-art"><div className="cap-art large-cap"><div className="cap-top"></div><div className="cap-brim"></div><div className="cap-seam"></div></div><span>PUSH-THRU / EVERYDAY CAP</span><small>PRODUCT ILLUSTRATION — NOT A PHOTOGRAPH</small></div><div className="catalogue-info"><span className="eyebrow dark-eyebrow">CURRENT MANUFACTURED PRODUCT</span><h2>The Everyday Cap</h2><p>PUSH-THRU currently manufactures caps for everyday use, particularly during sunny weather. We focus on a practical product that brings together comfort and style.</p><div className="catalogue-features"><div><Sun /><span><b>Everyday use</b><small>For daily wear, including sunny days</small></span></div><div><ShieldCheck /><span><b>Practical focus</b><small>Designed with comfort and usefulness in mind</small></span></div><div><Flag /><span><b>Made in Liberia</b><small>A product of local manufacturing</small></span></div></div><a className="button button-dark" href={whatsappLink(message)} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Enquire on WhatsApp <ArrowUpRight size={16} /></a><small className="enquiry-note">Contact us for current availability and product details.</small></div></section>
    <section className="catalogue-note"><span className="eyebrow dark-eyebrow">MORE TO COME</span><h2>Growing through local production.</h2><p>As PUSH-THRU develops, this page will introduce additional products manufactured by the company.</p></section>
  </>
}
