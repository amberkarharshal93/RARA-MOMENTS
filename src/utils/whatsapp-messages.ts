/** Customer-to-business message prepared after the visitor explicitly opts in. */
export function createWhatsAppConsentRequestMessage(customerNumber: string, consentTimestamp: string) {
  return [
    'Hello RARA Moments,',
    '',
    'Please record my request for one WhatsApp gifting follow-up.',
    `My WhatsApp number: ${customerNumber}`,
    'I explicitly consent to receive one WhatsApp follow-up from RARA Moments and understand that I can opt out by replying STOP.',
    `Consent timestamp (UTC): ${consentTimestamp}`,
  ].join('\n')
}

/** Reusable RARA-to-customer reply. The public website does not display or send it. */
export const whatsappBusinessFollowUpReplyTemplate = `Hello! ✨

Thank you for reaching out to RARA Moments and requesting a gifting follow-up.

We'd be delighted to help you discover something special for your occasion.

Whether you're looking for thoughtful return gifts, elegant hampers, personalised gifts or memorable corporate gifting, we're here to make your celebrations more meaningful.

Is there a particular occasion or gifting collection you'd like us to help you explore?

Every occasion deserves a thoughtful touch. ✨

Wrapped with Grace, always. 💝`
