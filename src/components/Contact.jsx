import { useState } from 'react'
import { CONTACT } from '../data.js'

const OPENER = 'Hi Vatsal, I saw your site and '

export default function Contact() {
  const [msg, setMsg] = useState(OPENER)
  const number = CONTACT.whatsapp.split('?')[0]

  return (
    <section className="section contact on-yellow" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2>Your message goes here.</h2>
          <p className="prose">
            Tell me about an agent backend, a messy process that needs a tool, or a role you’re hiring for. I’m in
            Gandhinagar, Gujarat.
          </p>
          <p className="prose">
            You can also find me on{' '}
            <a className="link" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>.
          </p>
        </div>
        <div className="compose">
          <label htmlFor="msg">Message</label>
          <textarea id="msg" rows={5} maxLength={600} value={msg} onChange={(e) => setMsg(e.target.value)} />
          <a className="btn" href={`${number}?text=${encodeURIComponent(msg.trim() || OPENER.trim())}`} target="_blank" rel="noopener noreferrer">
            Open in WhatsApp
          </a>
          <p className="aside">WhatsApp opens with your message filled in. Nothing is sent until you press send there.</p>
        </div>
      </div>
    </section>
  )
}
