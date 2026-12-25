import { MAPLE as M } from '../data.js'

export default function Maple() {
  return (
    <section className="section maple on-pink" id="maple">
      <div className="wrap maple-grid">
        <div className="maple-copy">
          <h2>Maple</h2>
          <p className="prose">{M.intro}</p>
          <p className="prose">{M.detail}</p>
          <p className="aside">Built with {M.stack} Screens are from the running app, on a local build.</p>
        </div>
        <div className="phones">
          {M.shots.map((s) => (
            <img key={s.src} src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  )
}
