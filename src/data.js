// All editable content lives here. Everything below comes from your résumé
// or from details you gave me — nothing is invented. Keep IBM descriptions
// high-level and public-safe.

import mapleHome from './assets/maple-home.png'
import mapleEntries from './assets/maple-entries.png'
import quotedeskBoard from './assets/quotedesk-board.webp'
import quotedeskEnquiry from './assets/quotedesk-enquiry.webp'
import quotedeskQuote from './assets/quotedesk-quote.webp'

export const NAV = [
  { id: 'try', label: 'Try it', tone: 'on-white' },
  { id: 'quotedesk', label: 'QuoteDesk', tone: 'on-red' },
  { id: 'ibm', label: 'IBM', tone: 'on-carbon' },
  { id: 'maple', label: 'Maple', tone: 'on-pink' },
  { id: 'contact', label: 'Contact', tone: 'on-yellow' },
]

// IBM. Only things IBM already talks about in public, plus what I did.
// No customer names, repositories, endpoints, settings or screenshots.
export const IBM = {
  intro:
    'I’m on the team behind Engineering AI Hub. The people who use it design big, complicated things, and we try to take some of the boring work off them.',
  work: [
    {
      title: 'A chat that lives where the work is',
      text: 'Engineers can ask the Engineering Assistant about a requirement without leaving the page they’re on. The chat window is mostly my work, and I’ve been on it since I was an intern.',
    },
    {
      title: 'The plumbing nobody sees',
      text: 'Big companies have strict networks, and AI still has to work inside them. I added support for that in one shared place, so the rest of the team didn’t have to think about it.',
    },
    {
      title: 'An idea that got built',
      text: 'I pitched something at work, it got picked up, and a team of us built it. The full story is better in person.',
    },
  ],
  award: 'In December 2025 I got an IBM Outstanding Technical Achievement Award for my part in Engineering AI Hub.',
  dates: 'IBM India Software Labs, Gandhinagar. Joined as an intern in January 2025, full-time since that July.',
}

// Personal projects. Every claim here is something the code does today.
export const QUOTEDESK = {
  intro:
    'Small industrial suppliers get enquiries as messy WhatsApp messages in English, Hinglish or Gujarati. They look up rates by hand, type out a quotation, and often forget to follow up. QuoteDesk drafts the quotation from the supplier’s own price list, then reminds them to chase it.',
  board: {
    src: quotedeskBoard,
    w: 2296,
    h: 1120,
    alt: 'QuoteDesk follow-up board with New, Quoted, Follow-up due, Won and Lost columns. One overdue quotation shows a drafted reminder with WhatsApp, Done and Snooze buttons.',
  },
  rules: [
    {
      title: 'The AI never sets a price.',
      text: 'Gemini can suggest a product, but separate matching code checks it against the catalog, and the rate always comes from the seller’s own list.',
    },
    {
      title: 'When it isn’t sure, it asks.',
      text: 'Vague items, unknown products and mismatched units are flagged for the seller. A price it can’t work out stays at zero.',
    },
    {
      title: 'If the AI goes down, work carries on.',
      text: 'Rule-based reading takes over, and the screen says so. Every business sees only its own data.',
    },
  ],
  enquiry: {
    src: quotedeskEnquiry,
    w: 760,
    h: 700,
    alt: 'Customer message in QuoteDesk asking for 10 boxes of welding electrode 6013, 5 welding helmets and 2 electrode holders, with a delivery address and contact details.',
  },
  quote: {
    src: quotedeskQuote,
    w: 1392,
    h: 1998,
    alt: 'The resulting QuoteDesk quotation: three catalog products with quantities, units, rates and 18% GST, and a grand total of ₹18,809.20.',
  },
  shotCaption:
    'A customer enquiry turned into a priced GST quotation, matched against the seller’s catalog. Fictional demo data, local build in rule-based mode.',
  stack: 'React, TypeScript, Tailwind CSS, FastAPI, SQLModel, PostgreSQL, Gemini, RapidFuzz and ReportLab.',
  live: 'https://quotedesk-chi.vercel.app',
}

export const MAPLE = {
  intro:
    'A small food counter keeps its orders in a paper notebook. Maple replaces it: record each sale, note whether it was paid by cash or UPI or is still pending, and see the totals for a day or a date range.',
  detail:
    'Each sale keeps its own copy of the item names and prices, so changing the menu later never rewrites the past. It is a working version for one owner, without login yet.',
  stack: 'React, Vite, Node.js, Express, Mongoose and MongoDB.',
  shots: [
    {
      src: mapleHome,
      w: 780,
      h: 1600,
      alt: 'Maple home screen on a phone: sales total for the last three months with a Cash and UPI split, an all-payments-received status, New Sale and Entries buttons, and a list of recent sales.',
    },
    {
      src: mapleEntries,
      w: 780,
      h: 940,
      alt: 'Maple entries screen: sales grouped by date, each showing items, amount and a Cash or UPI badge.',
    },
  ],
}

// Leave a value empty to hide its button. Add verified URLs only.
export const CONTACT = {
  whatsapp:
    'https://wa.me/917621858105?text=Hi%20Vatsal%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
  linkedin: 'https://www.linkedin.com/in/vatsal-rathod-545404236/',
  // github: 'https://github.com/vats-rathod',
  email: '',
}
