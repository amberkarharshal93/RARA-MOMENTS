export const whatsappBusinessNumber = '919870687792'

export function whatsappHref(message: string) {
  return `https://wa.me/${whatsappBusinessNumber}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp(message: string) {
  window.open(whatsappHref(message), '_blank', 'noopener,noreferrer')
}

export const whatsappLink = whatsappHref('Hello RARA Moments, I would like to know more about your gifts.')
