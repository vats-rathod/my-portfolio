import { QUOTEDESK as Q } from '../data.js'

const Shot = ({ s, ...rest }) => <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" {...rest} />

export default function Projects() {
  return (
    <section className="qd on-red" id="quotedesk">
      <div className="wrap section">
        <div className="qd-head">
          <h2>QuoteDesk</h2>
          <p className="prose">{Q.intro}</p>
        </div>
        <Shot s={Q.board} className="qd-board" />

        <ol className="rules">
          {Q.rules.map((r) => (
            <li key={r.title}>
              <p className="statement">{r.title}</p>
              <p className="prose">{r.text}</p>
            </li>
          ))}
        </ol>

        <figure className="pair">
          <div className="pair-left">
            <Shot s={Q.enquiry} />
            <figcaption>{Q.shotCaption}</figcaption>
          </div>
          <Shot s={Q.quote} />
        </figure>

        <div className="built">
          <p className="prose">Live as an early version. Built with {Q.stack}</p>
          <a className="btn" href={Q.live} target="_blank" rel="noopener noreferrer">Open QuoteDesk</a>
        </div>
      </div>
    </section>
  )
}
