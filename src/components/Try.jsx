import { useMemo, useState } from 'react'
import { inr, readMessage } from '../quote.js'
import { QUOTEDESK } from '../data.js'

const SAMPLES = [
  { label: 'Hinglish', text: 'Bhai 10 box welding electrode 6013 aur 5 nos welding helmet chahiye, Ahmedabad delivery.' },
  { label: 'Gujarati', text: 'અમને ૧૦ નંગ safety helmet અને 25 નંગ safety goggles જોઈએ છે, Surat ડિલિવરી.' },
  { label: 'A tricky one', text: 'Need 500 nos cutting wheel 4 inch, 2 nos angle grinder and 20 nos 2 inch ball valve. Rajkot.' },
]

export default function Try() {
  const [text, setText] = useState(SAMPLES[2].text)
  const quote = useMemo(() => readMessage(text), [text])
  const flagged = quote.lines.filter((l) => l.flag).length

  return (
    <section className="section try on-white" id="try">
      <div className="wrap">
        <h2>Now you send one.</h2>
        <p className="prose try-lede">
          Edit the message and the quotation follows. This small version runs in your browser with a dozen or so
          made-up products like helmets, grinders and drill bits, and nothing you type leaves the page.
        </p>

        <div className="try-grid">
          <div className="try-in">
            <label htmlFor="try-msg">Customer’s message</label>
            <textarea id="try-msg" value={text} maxLength={400} rows={6} onChange={(e) => setText(e.target.value)} spellCheck={false} />
            <div className="samples" role="group" aria-label="Example messages">
              {SAMPLES.map((s) => (
                <button key={s.label} type="button" aria-pressed={text === s.text} onClick={() => setText(s.text)}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="paper sheet" aria-live="polite">
            <p className="paper-title">Quotation</p>
            <p className="paper-sub">{quote.city ? `Delivery to ${quote.city}` : 'Delivery place not given'}</p>

            {quote.lines.length === 0 ? (
              <p className="sheet-empty">
                Nothing to quote yet. Try an amount and a product, like “5 nos bench vice” or “2 dozen drill bit 10mm”.
              </p>
            ) : (
              <>
                <ul className="lines">
                  {quote.lines.map((l, i) => (
                    <li key={`${i}-${l.name}-${l.qty}-${l.unit}`} className={l.flag ? 'is-flagged' : ''}>
                      <span className="line-name">{l.name}</span>
                      <span className="line-total">{inr(l.taxable)}</span>
                      <span className="line-qty">
                        {l.qty.toLocaleString('en-IN')} {l.unit} at {inr(l.rate)}
                      </span>
                      {l.flag && <span className="line-flag">{l.flag}</span>}
                    </li>
                  ))}
                </ul>
                <dl className="totals">
                  <div><dt>GST</dt><dd>{inr(quote.gst)}</dd></div>
                  <div className="grand"><dt>Total</dt><dd>{inr(quote.total)}</dd></div>
                </dl>
                <p className="sheet-note">
                  {flagged
                    ? `${flagged} ${flagged === 1 ? 'line needs' : 'lines need'} a person to look before this goes out.`
                    : 'Every line matched. Ready to send.'}
                </p>
              </>
            )}
          </div>
        </div>
        <p className="prose try-foot">
          The real QuoteDesk uses Gemini, a stricter matcher and the seller’s own price list.{' '}
          <a className="link" href={QUOTEDESK.live} target="_blank" rel="noopener noreferrer">Open QuoteDesk</a>
        </p>
      </div>
    </section>
  )
}
