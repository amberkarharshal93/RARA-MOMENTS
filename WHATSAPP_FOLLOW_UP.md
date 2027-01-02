# WhatsApp browse follow-up: launch requirements

## Current website behaviour

The homepage offers a voluntary one-message opt-in. The customer checks the consent box, opens a prefilled WhatsApp message and must tap **Send**. A website visit alone does not send a message. The static GitHub Pages site does not store the customer's number or consent, send a follow-up, handle opt-outs, or prevent server-side duplicates. Do not describe the current frontend as automated marketing.

## Backend and WhatsApp Business Platform requirements

1. Use the Meta WhatsApp Business Platform Cloud API with a verified RARA Moments business account and approved sender number. Store the business account ID, phone-number ID, access token and webhook verification secret in server-side environment secrets only.
2. Receive the customer's sent opt-in request through a verified webhook. Record the phone number from the inbound WhatsApp event, consent text/version, timestamp, source, message ID and locale. Opening the chat without sending it is not consent.
3. Use a server-side consent endpoint/webhook handler and a persistent database. Enforce one follow-up per valid consent, idempotency by inbound message ID, and an enquiry exclusion check before sending.
4. Send only the approved RARA Moments marketing template after Meta approval and within the documented consent scope. Keep delivery status and consent evidence for audit and retention controls.
5. Process STOP, UNSUBSCRIBE and equivalent opt-out requests from incoming WhatsApp messages immediately. Maintain a suppression list, cancel queued sends, and never send again unless the customer gives fresh consent.
6. Protect webhook verification and API credentials on the server, validate signatures, rate-limit and log failures without exposing phone numbers in public browser logs.
7. Connect quote/enquiry submission to the same backend suppression check. A customer who has submitted an enquiry must not receive the browse-abandonment follow-up.

## Customer-to-business consent request

The opt-in form opens a customer-to-RARA WhatsApp draft containing only the request for one follow-up, the customer's number, the explicit consent and STOP instruction, and the consent timestamp. The customer must review and send that draft.

## RARA-to-customer reply template

The reusable business reply is exported as `whatsappBusinessFollowUpReplyTemplate` from `src/utils/whatsapp-messages.ts`. It is separate from the customer's consent request, is not rendered on the public website, and is not sent automatically.

> Hello! ✨
>
> Thank you for reaching out to RARA Moments and requesting a gifting follow-up.
>
> We'd be delighted to help you discover something special for your occasion.
>
> Whether you're looking for thoughtful return gifts, elegant hampers, personalised gifts or memorable corporate gifting, we're here to make your celebrations more meaningful.
>
> Is there a particular occasion or gifting collection you'd like us to help you explore?
>
> Every occasion deserves a thoughtful touch. ✨
>
> Wrapped with Grace, always. 💝
