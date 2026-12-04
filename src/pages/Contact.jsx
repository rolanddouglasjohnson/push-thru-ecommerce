import { MessageCircle, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { BUSINESS_EMAIL, BUSINESS_LOCATION, BUSINESS_PHONE, whatsappLink } from '../data'

export default function Contact() {
  return <>
    <section className="page-hero contact-hero"><span className="eyebrow"><i /> CONTACT PUSH-THRU</span><h1>LET'S START<br /><em>A CONVERSATION.</em></h1><p>Have a question about our company or our current product? Reach out using any of the contact details below.</p></section>
    <section className="contact-content page-wrap"><div className="contact-intro"><span className="eyebrow dark-eyebrow">GET IN TOUCH</span><h2>We'd be glad<br />to hear from you.</h2><p>Contact PUSH-THRU to learn more about our manufacturing work, everyday caps or general business enquiries.</p><a className="button button-dark" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Chat with us on WhatsApp <ArrowUpRight size={16} /></a></div><div className="contact-details"><a href={whatsappLink()} target="_blank" rel="noreferrer"><span><MessageCircle /></span><div><small>WHATSAPP</small><b>{BUSINESS_PHONE}</b><em>Send us a message</em></div><ArrowUpRight /></a><a href={`tel:${BUSINESS_PHONE.replaceAll(' ', '')}`}><span><Phone /></span><div><small>PHONE</small><b>{BUSINESS_PHONE}</b><em>Call our business</em></div><ArrowUpRight /></a><a href={`mailto:${BUSINESS_EMAIL}`}><span><Mail /></span><div><small>EMAIL</small><b>{BUSINESS_EMAIL}</b><em>Send an email</em></div><ArrowUpRight /></a><div className="contact-static"><span><MapPin /></span><div><small>LOCATION</small><b>{BUSINESS_LOCATION}</b><em>Liberia</em></div></div></div></section>
  </>
}
