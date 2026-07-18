import { WA_FREE_CLASS } from '../lib.js'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-watermark imgbox" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-brand">
          <div className="hero-emblem imgbox" role="img" aria-label="Wisdom Bells — tree of knowledge emblem" />
          <h1 className="hero-word">
            Wisdom Bells<span className="sr"> — Commerce Institute, Nabha, Punjab</span>
          </h1>
          <p className="hero-tagline">A Wise Investment for Future</p>
        </div>
        <p className="lede">
          A calm, caring place in Nabha where curious minds grow — from a child's first phonics
          sounds to confident commerce graduates. Guiding minds, building futures.
        </p>
        <div className="hero-cta">
          <a className="btn btn-gold" href={WA_FREE_CLASS} target="_blank" rel="noopener noreferrer">Book a free class</a>
          <a className="btn btn-ghost" href="#programs">Explore programs</a>
        </div>
        <div className="hero-trust">
          <span>Money Skills</span>
          <span>Phonics</span>
          <span>English Language </span>
          <span>Commerce & Economics </span>
          <span>Holistic Development </span>
        </div>
      </div>
    </section>
  )
}
