import { waLink } from '../lib.js'
import workshop1 from '../assets/workshop-1.jpg'
import workshop2 from '../assets/workshop-2.jpg'

const PILLARS = [
  ['Learn', 'How money really works — earning, spending and the value of choices.'],
  ['Save', 'Building habits and a passbook of their own, one goal at a time.'],
  ['Create', 'Turning a simple idea into a product worth sharing — and selling.'],
  ['Grow', 'Pitching, teamwork and the confidence to invest in themselves.'],
]

export default function FutureRichMinds() {
  return (
    <section className="section frm" id="future">
      <div className="emb-wm imgbox" aria-hidden="true" />
      <div className="wrap">
        <div className="frm-grid">
          <div className="sec-head reveal">
            <span className="eyebrow">Workshops &amp; Bootcamps</span>
            <h2>Future Rich Minds</h2>
            <p className="sub">
              A young entrepreneurs &amp; money-skills bootcamp. Children learn how money works,
              build a product, pitch an idea, and grow the mindset to turn dreams into plans. Now
              travelling beyond Nabha — recently announced in Patiala with Tiny Trails. Dream big.
              Plan smart. Build your future.
            </p>
          </div>
          <div className="frm-gallery reveal" aria-label="Workshop moments at Wisdom Bells">
            <figure>
              <img src={workshop1} alt="Children proudly holding their star awards with Himanchali at the Tiny Talkers grand finale, Wisdom Bells classroom" />
            </figure>
            <figure>
              <img src={workshop2} alt="Happy children celebrating a Wisdom Bells workshop with a cake" />
            </figure>
          </div>
        </div>
        <div className="pillars">
          {PILLARS.map(([k, t]) => (
            <div className="pillar reveal" key={k}>
              <div className="pk">{k}</div>
              <p>{t}</p>
            </div>
          ))}
        </div>
        <div className="frm-cta reveal">
          <a
            className="btn btn-gold"
            href={waLink('Hi Wisdom Bells, please share details about the Money Skills Bootcamp.')}
            target="_blank" rel="noopener noreferrer"
          >
            Reserve a seat
          </a>
          <span className="meta">Storytelling · Role play · Games · Hands-on challenges · Limited seats per batch</span>
        </div>
      </div>
    </section>
  )
}
