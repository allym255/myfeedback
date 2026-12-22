// Site-wide settings for the public pages. Change a value here and every
// page that uses it updates. Leave a value empty ('') to hide that part.

export const SITE_URL = 'https://myfeedback.business'

// Email shown on the site and used when WhatsApp is not set.
// Change to an address on your own domain (for example hello@myfeedback.business)
// once that inbox works.
export const CONTACT_EMAIL = 'hello@myfeedback.business'

// WhatsApp number in international format, digits only: no +, spaces or dashes.
// Example: '971501234567'. When set, every demo button opens WhatsApp and a
// floating WhatsApp button appears. When empty, the buttons open an email.
export const WHATSAPP_NUMBER = '971507434016'

// The id of a demo branch (for example "Demo Café") made in /admin.
// When set, the QR code on the home page becomes a real code that opens
// that branch's guest page, so visitors can try it. When empty, the QR stays a drawing.
export const DEMO_BRANCH_ID = ''

// A short line about who runs the service, shown above the FAQ. Empty = hidden.
// Example: "Built by Ally in the UAE. I set up every restaurant myself and I'm one WhatsApp message away."
export const ABOUT_TEXT = ''

// Founding offer shown in the hero and on the price card. Empty = hidden.
export const FOUNDING_OFFER =
  'Founding offer: the first 10 UAE restaurants get 3 months at half price after the free 30 days.'

export const PRICE = '$29'
export const PRICE_LOCAL = 'about AED 107' // $29 at the fixed rate of 3.6725

const DEMO_MESSAGE =
  "Hi, I'd like a free 5-minute demo of My Feedback.\n\nRestaurant name:\nNumber of branches:"

export const WHATSAPP_LINK = WHATSAPP_NUMBER
  ? 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(DEMO_MESSAGE)
  : ''

export const EMAIL_DEMO_LINK =
  'mailto:' +
  CONTACT_EMAIL +
  '?subject=' +
  encodeURIComponent('Demo request: My Feedback') +
  '&body=' +
  encodeURIComponent(DEMO_MESSAGE + '\nPhone / WhatsApp:')

// The link every "Book a demo" button uses.
export const DEMO_LINK = WHATSAPP_LINK || EMAIL_DEMO_LINK

export const DEMO_FEEDBACK_URL = DEMO_BRANCH_ID
  ? SITE_URL + '/feedback?branch=' + encodeURIComponent(DEMO_BRANCH_ID)
  : ''
