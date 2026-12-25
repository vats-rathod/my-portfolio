// All editable content lives here. Everything below comes from your résumé
// or from details you gave me — nothing is invented. Keep IBM descriptions
// high-level and public-safe.

import mapleHome from './assets/maple-home.png'
import mapleEntries from './assets/maple-entries.png'
import quotedeskBoard from './assets/quotedesk-board.webp'
import quotedeskEnquiry from './assets/quotedesk-enquiry.webp'
import quotedeskQuote from './assets/quotedesk-quote.webp'

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const EXPERIENCE = [
  {
    date: 'Jul 2025 — Present',
    title: 'Software Development Engineer',
    org: 'IBM India Software Labs, Gandhinagar',
    bullets: [
      'Architected backend AI infrastructure for IBM Engineering Lifecycle Management (ELM): database schemas, FastAPI endpoints, and MCP server integration so AI agents can orchestrate tools and communicate with external systems.',
      'Built AI-driven backend services for requirements engineering workflows, using LangChain for LLM integration and tool orchestration.',
      'Developed stateful, multi-step agent workflows with LangGraph, supporting conversational requirements analysis and automated task execution.',
    ],
    status: 'Current',
  },
  {
    date: 'Jan 2025 — Jul 2025',
    title: 'Software Development Engineer Intern',
    org: 'IBM India Software Labs, Gandhinagar',
    bullets: [
      'Developed an AI-powered requirements quality analysis widget using React, TypeScript, and the Carbon Design System.',
      'Implemented real-time quality scoring, AI-driven recommendations, and conversational chat for requirements validation.',
    ],
    status: 'Converted to full-time',
  },
]

// The IBM case study. Deliberately high-level: no internal code, schemas,
// endpoints or screenshots.
export const WORK_IBM = {
  title: 'AI infrastructure for IBM ELM',
  meta: [
    { k: 'Role', v: 'Software Development Engineer, IBM India Software Labs' },
    { k: 'Product', v: 'IBM Engineering Lifecycle Management (ELM)' },
    { k: 'Since', v: 'Intern Jan 2025 · Full-time Jul 2025' },
    { k: 'Stack', v: 'Python · FastAPI · LangChain · LangGraph · MCP' },
  ],
  context:
    'Engineering teams write requirements that need analysis and quality validation. AI-driven workflows, in turn, need a dependable way to call tools and reach external systems.',
  built: [
    'Designed database schemas and FastAPI endpoints for the AI backend inside ELM.',
    'Integrated Model Context Protocol (MCP) servers so AI agents can invoke tools and communicate with external systems.',
    'Used LangChain for LLM integration and tool orchestration in requirements engineering services.',
    'Built stateful, multi-step workflows with LangGraph for conversational requirements analysis and automated task execution.',
  ],
  origin:
    'It started on the front end. As an intern I built a requirements quality analysis widget in React, TypeScript and the Carbon Design System, with quality scoring, AI recommendations and a chat for validation. In July 2025 I converted to full-time and took on the backend work above.',
  flow: [
    { label: 'Request', note: 'A user action in the product' },
    { label: 'Backend API', note: 'FastAPI service' },
    { label: 'Agent workflow', note: 'LangGraph state and steps' },
    { label: 'Tool integration', note: 'Tools exposed through MCP' },
    { label: 'External system', note: 'Whatever the agent needs to reach' },
    { label: 'Response', note: 'The result goes back to the user' },
  ],
  flowLabel: 'How a request moves',
  flowCaption: 'Conceptual and simplified. Not a diagram of an internal system.',
  code: `graph = StateGraph(AgentState)
graph.add_node("analyze", analyze)   # LLM step
graph.add_node("tools", run_tools)   # tool calls

graph.add_edge(START, "analyze")
graph.add_conditional_edges(
    "analyze", needs_tool, {True: "tools", False: END}
)
graph.add_edge("tools", "analyze")   # loop back with results`,
  codeLabel: 'Pattern sketch',
  codeCaption:
    'A generic LangGraph sketch of the pattern: an LLM step that can call tools and loop until done. Illustrative only, not IBM code.',
  note: 'Internal code, schemas and screenshots are intentionally left out.',
}

// Personal projects. `shots` ([{ src, alt }]), `status`, `repo` and `live`
// render only when set — add real screenshots or a verified status and they
// replace the diagram / appear. Nothing is faked. The first project leads the
// section; `wide` ({ src, alt, w, h }) gives it a full-width screenshot.
// `shotsStacked` puts the screenshots one above the other instead of side by side.
export const PROJECTS = [
  {
    id: 'P-01',
    title: 'QuoteDesk',
    kicker: 'Main project · Enquiry to quotation',
    problem:
      'Small industrial suppliers get enquiries as messy WhatsApp messages in English, Hinglish or Gujarati. They look up rates by hand, type out a quotation, and often forget to follow up. QuoteDesk turns that message into a draft GST quotation from the supplier’s own price list, then reminds them to chase it.',
    how: 'A React and TypeScript frontend over a FastAPI and PostgreSQL backend. Gemini reads the message and pulls out the items; a separate fuzzy-matching step checks each one against the catalog, so the model can suggest a product but never set a price. Uncertain matches are flagged for the owner to review, and unknown items or mismatched units get a rate of zero instead of a guess. If the AI is unavailable, rule-based extraction takes over and the screen says so. Totals are calculated on the server, every business sees only its own data, and quotes go out as a PDF through WhatsApp or email.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'SQLModel', 'PostgreSQL', 'Gemini', 'RapidFuzz', 'ReportLab'],
    wide: {
      src: quotedeskBoard,
      w: 2296,
      h: 1120,
      alt: 'QuoteDesk follow-up board with New, Quoted, Follow-up due, Won and Lost columns. One overdue quotation shows a drafted reminder with WhatsApp, Done and Snooze buttons.',
    },
    shotsStacked: true,
    shots: [
      {
        src: quotedeskEnquiry,
        w: 760,
        h: 700,
        alt: 'Customer message in QuoteDesk asking for 10 boxes of welding electrode 6013, 5 welding helmets and 2 electrode holders, with a delivery address and contact details.',
      },
      {
        src: quotedeskQuote,
        w: 1392,
        h: 1998,
        alt: 'The resulting QuoteDesk quotation: three catalog products with quantities, units, rates and 18% GST, and a grand total of ₹18,809.20.',
      },
    ],
    shotCaption: 'A customer enquiry turned into a priced GST quotation, matched against the seller’s catalog. Fictional demo data, local build in rule-based mode.',
    status: 'Live, early version.',
    repo: '',
    live: 'https://quotedesk-chi.vercel.app',
    liveLabel: 'Open QuoteDesk',
  },
  {
    id: 'P-02',
    title: 'Maple',
    kicker: 'Sales and payments tracker',
    problem:
      'A small food counter keeps its orders in a paper notebook. Maple replaces it: record each sale, note whether it was paid by cash or UPI or is still pending, and see the totals for a day or a date range.',
    how: 'A mobile-first React and Vite frontend over a Node.js and Express API, with Mongoose and MongoDB underneath. Each sale is built from menu items and snapshots their name and price, so later menu edits do not rewrite past sales. Pending payments get their own list and can be marked Cash or UPI later. Daily and date-range summaries are computed on the server.',
    stack: ['React', 'Vite', 'React Router', 'Node.js', 'Express', 'Mongoose', 'MongoDB'],
    shots: [
      {
        src: mapleHome,
        alt: 'Maple home screen on a phone: sales total for the last three months with a Cash and UPI split, an all-payments-received status, New Sale and Entries buttons, and a list of recent sales.',
      },
      {
        src: mapleEntries,
        alt: 'Maple entries screen: sales grouped by date, each showing items, amount and a Cash or UPI badge.',
      },
    ],
    shotCaption: 'Screens from the running app (local build).',
    status: 'Single-owner MVP, no authentication.',
    repo: '',
    live: '',
  },
]

// Leave a value empty to hide its button. Add verified URLs only.
export const CONTACT = {
  whatsapp:
    'https://wa.me/917621858105?text=Hi%20Vatsal%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
  linkedin: 'https://www.linkedin.com/in/vatsal-rathod-545404236/',
  // github: 'https://github.com/vats-rathod',
  email: '',
}
