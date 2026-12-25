import { IBM } from '../data.js'

export default function Work() {
  return (
    <section className="ibm on-carbon" id="ibm">
      <div className="wrap section">
        <h2>At IBM, I put AI into tools engineers already use.</h2>
        <p className="prose ibm-lede">{IBM.intro}</p>

        <div className="jobs">
          {IBM.work.map((w) => (
            <article key={w.title}>
              <h3 className="statement">{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>

        <div className="ibm-foot">
          <p className="award">{IBM.award}</p>
          <p className="aside">{IBM.dates}</p>
        </div>
      </div>
    </section>
  )
}
