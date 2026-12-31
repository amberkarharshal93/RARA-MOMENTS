import { customerFacingProductId, customerFacingProductName } from '../data/catalog'

export const whatsappBusinessNumber = '919870687792'

export function whatsappHref(message: string) {
  return `https://wa.me/${whatsappBusinessNumber}?text=${encodeURIComponent(message)}`
}

export function productEnquiryMessage(product: { name: string; id: string }, quantity: number | string = 'Please advise') {
  const siteBase = `${window.location.origin}${window.location.pathname}`
  const productId = customerFacingProductId(product)
  const productName = customerFacingProductName(product)
  return [
    'Hello RARA Moments!',
    '',
    'I am interested in:',
    `Product: ${productName}`,
    `Product ID: ${productId}`,
    `Product page: ${siteBase}#/products/${encodeURIComponent(productId)}`,
    `Quantity: ${quantity}`,
    '',
    'Please share the price and availability.',
  ].join('\n')
}

export function openWhatsApp(message: string) {
  try { sessionStorage.setItem('rara:enquiry-started', '1') } catch { /* Continue opening WhatsApp if session storage is unavailable. */ }
  window.open(whatsappHref(message), '_blank', 'noopener,noreferrer')
}

export const whatsappLink = whatsappHref('Hello RARA Moments, I would like to know more about your gifts.')
