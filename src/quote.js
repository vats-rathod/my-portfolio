// A small, in-browser cousin of QuoteDesk's rule-based reader. It runs on a few
// fictional demo products. The real app uses Gemini plus a stricter matcher.

export const CATALOG = [
  { sku: 'WE-6013-32', name: 'Welding Electrode E6013 3.15mm', unit: 'box', rate: 620, gst: 18, alias: ['welding electrode', 'electrode 6013', 'welding rod', '6013'] },
  { sku: 'SF-WH-DK', name: 'Welding Helmet Auto-Darkening', unit: 'nos', rate: 1850, gst: 18, alias: ['welding helmet', 'welding shield'] },
  { sku: 'WH-400A', name: 'Electrode Holder 400A', unit: 'nos', rate: 245, gst: 18, alias: ['electrode holder', 'welding holder'] },
  { sku: 'CW-4-125', name: 'Cutting Wheel 4 inch (box of 50)', unit: 'box', rate: 850, gst: 18, alias: ['cutting wheel 4 inch', 'cutting wheel', 'cutting disc', 'cut off wheel'] },
  { sku: 'AG-4-850', name: 'Angle Grinder 4 inch 850W', unit: 'nos', rate: 2850, gst: 18, alias: ['angle grinder 4 inch', '4 inch grinder'] },
  { sku: 'AG-7-2000', name: 'Angle Grinder 7 inch 2000W', unit: 'nos', rate: 6400, gst: 18, alias: ['angle grinder 7 inch', '7 inch grinder'] },
  { sku: 'HSS-DR-080', name: 'HSS Twist Drill Bit 8mm', unit: 'nos', rate: 78, gst: 18, alias: ['hss drill 8 mm', 'hss drill bit 8 mm', 'drill bit 8 mm'] },
  { sku: 'HSS-DR-100', name: 'HSS Twist Drill Bit 10mm', unit: 'nos', rate: 115, gst: 18, alias: ['hss drill 10 mm', 'hss drill bit 10 mm', 'drill bit 10 mm'] },
  { sku: 'SF-HLM-YL', name: 'Industrial Safety Helmet Yellow', unit: 'nos', rate: 175, gst: 18, alias: ['safety helmet', 'hard hat'] },
  { sku: 'SF-GOG-CL', name: 'Safety Goggles Clear', unit: 'nos', rate: 65, gst: 18, alias: ['safety goggles', 'safety glasses', 'goggles'] },
  { sku: 'SF-GLV-LT', name: 'Leather Welding Gloves (pair)', unit: 'set', rate: 165, gst: 12, alias: ['leather gloves', 'welding gloves'] },
  { sku: 'SF-GLV-NT', name: 'Nitrile Coated Gloves (pair)', unit: 'set', rate: 72, gst: 12, alias: ['nitrile gloves', 'coated gloves'] },
  { sku: 'HT-VC-4', name: 'Bench Vice 4 inch', unit: 'nos', rate: 1650, gst: 18, alias: ['bench vice'] },
]

const UNIT = {
  nos: 'nos', no: 'nos', pcs: 'nos', pc: 'nos', piece: 'nos', pieces: 'nos', nang: 'nos', 'નંગ': 'nos',
  box: 'box', boxes: 'box', pair: 'set', pairs: 'set', set: 'set', sets: 'set', kg: 'kg', kgs: 'kg', dozen: 'dozen', doz: 'dozen',
}
const UNIT_NAME = { nos: 'piece', box: 'box', set: 'pair', kg: 'kg' }
const UNIT_RE = Object.keys(UNIT).sort((a, b) => b.length - a.length).join('|')
const QTY = new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(${UNIT_RE})(?![\\p{L}\\p{M}])\\.?`, 'iu')
const NOISE = new Set(
  'bhai sir hello hi dear please pls send need want required chahiye joiye rate rates best price quote quotation for of the a an i we me ka ki ke ko aur and also with share give to bhejo bhejna hai kindly delivery deliver urgent gst bill invoice'.split(' '),
)
const CITIES = ['Ahmedabad', 'Rajkot', 'Surat', 'Vadodara', 'Morbi', 'Gandhinagar', 'Jamnagar', 'Bhavnagar', 'Mumbai', 'Pune', 'Delhi']

export const inr = (n) => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const round2 = (n) => Math.round(n * 100 + 1e-6) / 100

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/(\d)\s*(?:"|”|inches|inch)(?![a-z])/g, '$1 inch ')
    .replace(/(\d)\s*mm/g, '$1 mm ')
    .replace(/[^a-z0-9.\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
const stem = (w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)
const words = (s) => norm(s).split(' ').filter(Boolean).map(stem)
const has = (list, w) => list.some((x) => x === w || (w.length > 4 && x.length > 4 && close(x, w)))

// One wrong, missing or extra letter still counts ("electrod", "helmat").
function close(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  let x = a.length - 1
  let y = b.length - 1
  while (x >= i && y >= i && a[x] === b[y]) {
    x--
    y--
  }
  return x - i <= 0 && y - i <= 0
}

function match(phrase) {
  const q = words(phrase)
  if (!q.length) return { hits: [] }
  const nums = q.filter((w) => /^\d/.test(w))
  const text = q.filter((w) => !/^\d/.test(w) && !['mm', 'inch'].includes(w))
  if (!text.length && !nums.length) return { hits: [] }
  const scored = CATALOG.map((p) => {
    const all = words([p.name, ...p.alias].join(' '))
    const covered = text.length ? text.filter((w) => has(all, w)).length / text.length : 1
    const digits = all.join(' ')
    const numsOk = nums.every((n) => new RegExp(`(?<![\\d.])e?${n.replace('.', '\\.')}(?![\\d.])`).test(digits))
    const alias = p.alias.some((a) => words(a).every((w) => has(q, w)))
    return { p, covered, numsOk, alias }
  })
  const full = scored.filter((s) => s.numsOk && (s.covered === 1 || (s.alias && s.covered >= 0.6)))
  const named = full.filter((s) => s.alias)
  return { hits: (named.length ? named : full).map((s) => s.p) }
}

export function readMessage(text) {
  const clean = text
    .replace(/[૦-૯]/g, (d) => String(d.charCodeAt(0) - 0x0ae6))
    .replace(/(\d),(?=\d{2,3}(?:,\d{3})*\s*[\p{L}])/gu, '$1')
  const parts = clean
    .split(/[\n,;]+|\s+(?:and|aur|અને)\s+|\s[&+]\s|(?<=[\p{L}\p{M}])(?<!\d\s*(?:nos|no|pcs|pc|doz))[.!?]\s+/iu)
    .flatMap((s) => {
      const at = [...s.matchAll(new RegExp(QTY.source, 'giu'))].map((m) => m.index)
      return at.length < 2 ? [s] : at.map((x, i) => s.slice(i ? x : 0, at[i + 1]))
    })
  const lines = []
  for (const part of parts) {
    const m = part.match(QTY)
    const lead = !m && part.trim().match(/^(\d+)\s+(?=[a-z]{3})(?!mm|inch)/i)
    let qty = m ? Number(m[1]) : lead ? Number(lead[1]) : null
    let unit = m ? UNIT[m[2].toLowerCase()] : null
    if (unit === 'dozen') {
      qty *= 12
      unit = 'nos'
    }
    const rest = m ? part.replace(m[0], ' ') : lead ? part.trim().slice(lead[0].length) : part
    const asked = norm(rest)
      .split(' ')
      .filter((w) => w && !NOISE.has(w) && !CITIES.some((c) => c.toLowerCase() === w))
      .join(' ')
    if (asked.replace(/[^a-z]/g, '').length < 3 && !/\d{4}/.test(asked)) continue
    const { hits } = match(asked)
    if (qty === null && !hits.length) continue
    const p = hits[0]
    let flag = ''
    let rate = p ? p.rate : 0
    if (!p) flag = 'Not in this catalog, so it has no price yet.'
    else if (unit && unit !== p.unit) {
      rate = 0
      flag = `Sold by the ${UNIT_NAME[p.unit]} at ${inr(p.rate)}. No price per ${UNIT_NAME[unit]}, so it stays at zero until the seller sets one.`
    } else if (hits.length > 1) flag = `Could also be ${hits[1].name}. The seller should confirm.`
    else if (qty === null) flag = 'No quantity given, so 1 is assumed.'
    qty = qty || 1
    const taxable = round2(qty * rate)
    const gst = round2((taxable * (p ? p.gst : 18)) / 100)
    lines.push({ asked, name: p ? p.name : asked, sku: p?.sku, qty, unit: unit || p?.unit || 'nos', rate, taxable, gst, flag })
  }
  const taxable = round2(lines.reduce((t, l) => t + l.taxable, 0))
  const gst = round2(lines.reduce((t, l) => t + l.gst, 0))
  const city = CITIES.find((c) => new RegExp(`\\b${c}\\b`, 'i').test(clean)) || ''
  return { lines, taxable, gst, total: round2(taxable + gst), city }
}
