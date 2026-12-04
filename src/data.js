// PUSH-THRU business contact details
export const WHATSAPP_NUMBER = '231888383787'
export const BUSINESS_PHONE = '+231 888 38 37 87'
export const BUSINESS_EMAIL = 'pushthru66@gmail.com'
export const BUSINESS_LOCATION = 'Old Road, Liberia'
export const whatsappLink = (message = 'Hello PUSH-THRU, I would like to learn more about your caps.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
