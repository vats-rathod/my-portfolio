import { useEffect, useRef, useState } from 'react'

const LAYERS = [
  { title: 'Someone sends a message.', text: 'No form and no product codes. Just a normal WhatsApp message.' },
  { title: 'Gemini reads it.', text: 'It picks out the items, the quantities and the place. It has no say in the price.' },
  { title: 'Code checks every item.', text: 'Each one is matched against the seller’s own catalog. If a match looks doubtful, the seller is asked.' },
  { title: 'The server does the maths.', text: 'Rates, GST and the total are calculated in Python. Out comes a quotation the seller can send.' },
]

function Plane({ i, refFn }) {
  const props = { ref: refFn }
  if (i === 0)
    return (
      <div className="plane plane-msg" {...props}>
        <p className="msg-text">
          Bhai 10 box welding electrode 6013 aur 5 nos welding helmet chahiye, Ahmedabad delivery.
        </p>
      </div>
    )
  if (i === 1)
    return (
      <div className="plane" {...props}>
        <p className="tokens">
          Bhai <mark className="t-qty">10 box</mark> <mark>welding electrode 6013</mark> aur{' '}
          <mark className="t-qty">5 nos</mark> <mark>welding helmet</mark> chahiye,{' '}
          <mark className="t-place">Ahmedabad</mark> delivery.
        </p>
      </div>
    )
  if (i === 2)
    return (
      <div className="plane plane-shelf" {...props}>
        <ul className="shelf">
          <li><span>Low Hydrogen Electrode E7018</span><span>₹880</span></li>
          <li className="hit"><span>Welding Electrode E6013 3.15mm</span><span>₹620 per box</span></li>
          <li><span>Industrial Safety Helmet Yellow</span><span>₹175</span></li>
          <li className="hit"><span>Welding Helmet Auto-Darkening</span><span>₹1,850 each</span></li>
          <li><span>Electrode Holder 400A</span><span>₹245</span></li>
          <li><span>Leather Welding Gloves</span><span>₹165</span></li>
        </ul>
      </div>
    )
  return (
    <div className="plane paper" {...props}>
      <p className="paper-title">Quotation</p>
      <p className="paper-sub">Delivery to Ahmedabad</p>
      <table className="sum">
        <tbody>
          <tr><td>10 box, Welding Electrode E6013</td><td>₹6,200.00</td></tr>
          <tr><td>5 nos, Welding Helmet</td><td>₹9,250.00</td></tr>
          <tr><td>GST at 18%</td><td>₹2,781.00</td></tr>
          <tr><td>Total</td><td>₹18,231.00</td></tr>
        </tbody>
      </table>
    </div>
  )
}

// Scraps of real-sounding enquiries that drift past as you fly through.
const BITS = [
  'rate bhejo', '20 nos', 'urgent hai', 'GST bill', '2 inch', 'kal tak chahiye', 'PN16', '૫૦ નંગ', 'best price?', '6013', 'Morbi delivery', '3.15mm',
  '4 dozen', 'same as last time', 'Rajkot', '10mm', 'M12x50', 'ભાવ મોકલો', 'kitna lagega', 'transport extra?', '8.8 grade', '1 set', 'Surat', '850W',
]
const PLACED = BITS.map((text, i) => {
  const angle = i * 2.4
  const far = 560 + ((i * 137) % 420)
  const x = Math.cos(angle) * far
  let y = Math.sin(angle) * far * 0.68
  // The captions sit to the left of the stack: keep that band clear.
  if (x < -120 && Math.abs(y) < 420) y = (y < 0 ? -1 : 1) * (420 + ((i * 53) % 160))
  return { text, x, y, z: 150 - i * 132, size: 24 + ((i * 7) % 4) * 11 }
})

const GAP = 900
// What fills the screen once you are through sheet n: red cover, then each sheet's own colour.
const WORLDS = ['--red', '--pink', '--yellow', '--carbon', '--white'].map((c) => `var(${c})`)
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ease = (t) => t * t * (3 - 2 * t)
const mix = (a, b, t) => a + (b - a) * t

function HeroCopy({ copyRef }) {
  return (
    <div className="hero-copy" ref={copyRef}>
      <h1>I build what happens after someone hits send.</h1>
      <p>
        I’m Vatsal Rathod, a software engineer at IBM India Software Labs. I work on AI tools for engineering teams,
        and I make QuoteDesk on the side.
      </p>
      <div className="hero-cta">
        <a href="#try" className="btn">Send it a message</a>
        <a href="#contact" className="btn btn-quiet">Talk to me</a>
      </div>
    </div>
  )
}

export default function Hero() {
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const stage = useRef(null)
  const world = useRef(null)
  const view = useRef(null)
  const bits = useRef(null)
  const copy = useRef(null)
  const planes = useRef([])
  const caps = useRef([])
  const bitEls = useRef([])

  useEffect(() => {
    if (still) return
    let raf = 0
    let born = 0
    let px = 0
    let py = 0
    let tx = 0
    let ty = 0
    let p = -1 // where the camera is; it glides towards the scroll position
    let last = 0
    let w, h, small, scale, rest, cover

    const measure = () => {
      w = stage.current.clientWidth
      h = window.innerHeight
      small = w <= 900
      scale = small ? Math.min((w - 40) / 580, 1) : Math.min(w / 1440, h / 860, 1.25)
      cover = 1.35 * Math.max(w / 580, h / 400) / scale // how much a sheet grows to fill the screen
      // On phones the stack rests just below the buttons, however long the copy runs.
      rest = Math.max(h * 0.285, copy.current.offsetTop + copy.current.offsetHeight + 235 * scale - h / 2)
    }

    const draw = (now) => {
      raf = 0
      if (!born) born = now
      const r = stage.current.getBoundingClientRect()
      const goal = clamp(-r.top / (r.height - 2 * h)) // the last screenful belongs to the next section
      const dt = Math.min(now - last, 50)
      last = now
      // Wheels scroll in steps. Easing towards the goal turns those steps into one movement.
      if (p < 0 || r.bottom < 0) p = goal
      else p += (goal - p) * (1 - Math.exp(-dt / (goal === 1 ? 70 : 130)))
      if (Math.abs(goal - p) < 0.00005) p = goal
      const opening = 1 - Math.pow(1 - clamp((now - born) / 1500), 4) // the stack lifts apart once on load
      const m = ease(clamp(p / 0.13)) // 0 = seen from outside, 1 = flying through it
      // Rest on each layer, travel between them.
      const run = clamp((p - 0.16) / 0.84) * 3.68
      const at = Math.floor(run)
      const f = at + ease(clamp((run - at - 0.2) / 0.8))
      const through = clamp((f - Math.floor(f)) * 2) // 1 = the sheet has swallowed the screen
      const passed = Math.floor(f + 0.5)
      px += (tx - px) * 0.08
      py += (ty - py) * 0.08

      const x = small ? 0 : mix(w * 0.235, w * 0.185, m)
      const y = small ? mix(rest, h * 0.13, m) : mix(h * 0.03, h * 0.01, m)
      const s = scale * (small ? mix(0.62, 1, m) : mix(0.84, 1, m))
      world.current.style.transform =
        `translate3d(${x}px,${y}px,0) scale3d(${s},${s},${s}) rotateX(${mix(60, 0, m) - py * 4 * (1 - through)}deg) rotateY(${px * 5 * m * (1 - through)}deg) rotateZ(${mix(-40 + px * 5, 0, m)}deg)`

      const gap = (small ? 125 : 150) * opening * (1 - m * 0.9) // the stack closes up behind the top sheet
      planes.current.forEach((el, i) => {
        const d = i - f * m
        const t = clamp(-d * 2) // how far through this sheet we are
        const size = Math.pow(cover, t)
        // Stacked at first. After that the next sheet grows out of the one you are entering,
        // so there is always something on screen.
        const z = m < 1 ? -d * gap + (1 - m) * 1.5 * gap : i
        const grow = d < 0 ? size : m < 1 ? 1 : Math.pow(0.32, d)
        const o = d < 0 ? (t < 1 ? 1 : 0) : m < 1 ? 1 : ease(clamp((0.78 - d) / 0.34))
        el.style.transform = `translate3d(${(-x / s) * ease(t)}px,${(-y / s) * ease(t)}px,${z}px) scale(${grow})`
        el.style.opacity = o
        el.style.visibility = o < 0.01 ? 'hidden' : 'visible'
        el.style.setProperty('--content', 1 - ease(clamp(t * 2.3)))
      })

      view.current.style.background = WORLDS[passed]
      view.current.style.color = passed === 3 ? 'var(--white)' : 'var(--carbon)'
      document.documentElement.style.setProperty('--stage-fg', Math.floor(f + 0.6) === 3 ? 'var(--white)' : 'var(--carbon)')

      bits.current.style.transform = `translate3d(${x}px,${small ? 0 : y}px,${f * GAP * m - (1 - m) * 700}px) rotateY(${px * 5}deg)`
      PLACED.forEach((b, i) => {
        const z = b.z + f * GAP * m - (1 - m) * 700
        bitEls.current[i].style.opacity = m * clamp((z + 2300) / 1500) * clamp((620 - z) / 300) * (small && b.y < 0 ? 0 : 0.26)
      })

      const out = clamp(1 - p / 0.09)
      copy.current.style.opacity = out
      copy.current.style.visibility = out ? 'visible' : 'hidden'
      caps.current.forEach((el, i) => {
        const o = ease(clamp(1.3 - Math.abs(f - i) * 3.4)) * clamp((p - 0.12) / 0.05)
        el.style.opacity = o
        el.style.translate = `0 ${(i - f) * 70}px`
      })

      const moving = now - born < 1500 || Math.abs(tx - px) + Math.abs(ty - py) > 0.002 || p !== goal
      if (moving && r.bottom > 0) request()
    }
    const request = () => {
      if (raf) return
      raf = requestAnimationFrame(draw)
    }
    const onSize = () => (measure(), request())
    const onPointer = (e) => {
      if (e.pointerType !== 'mouse') return
      tx = (e.clientX / w) * 2 - 1
      ty = (e.clientY / h) * 2 - 1
      request()
    }
    measure()
    request()
    document.fonts?.ready.then(onSize)
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', onSize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', onSize)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [still])

  if (still)
    return (
      <section className="stage is-still" id="top">
        <div className="wrap">
          <HeroCopy />
          <ol className="still-list">
            {LAYERS.map((l, i) => (
              <li key={l.title}>
                <div>
                  <h2>{l.title}</h2>
                  <p>{l.text}</p>
                </div>
                <Plane i={i} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    )

  return (
    <section className="stage" id="top" ref={stage}>
      <div className="stage-view" ref={view}>
        <div className="bits" ref={bits} aria-hidden="true">
          {PLACED.map((b, i) => (
            <span
              key={b.text}
              className="bit"
              ref={(el) => (bitEls.current[i] = el)}
              style={{ fontSize: b.size, transform: `translate3d(${b.x}px,${b.y}px,${b.z}px) translate(-50%,-50%)`, opacity: 0 }}
            >
              {b.text}
            </span>
          ))}
        </div>
        <div className="world" ref={world} aria-hidden="true">
          {LAYERS.map((l, i) => (
            <Plane key={l.title} i={i} refFn={(el) => (planes.current[i] = el)} />
          ))}
        </div>
        <div className="stage-copy">
          <div className="wrap">
            <HeroCopy copyRef={copy} />
            <ol className="captions">
              {LAYERS.map((l, i) => (
                <li key={l.title} ref={(el) => (caps.current[i] = el)}>
                  <h2>{l.title}</h2>
                  <p>{l.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
