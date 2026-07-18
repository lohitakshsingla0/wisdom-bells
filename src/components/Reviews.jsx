import { MAPS_URL, IG_MAIN } from '../lib.js'
import studentsPhoto from '../assets/students.jpg'

export default function Reviews() {
  return (
    <section className="section alt trustband" id="reviews">
      <div className="wrap reveal">
        <span className="eyebrow center">Loved in Nabha</span>
        <div className="stars">★ ★ ★ ★ ★</div>
        <h2>Families across Nabha trust Wisdom Bells</h2>
        <p>
          From first phonics sounds to board-exam results, parents return year after year — and
          bring their friends with them. Read what they're saying, or share your own experience.
        </p>
        <figure className="trust-photo">
          <img src={studentsPhoto} alt="Wisdom Bells commerce students in institute t-shirts, standing in front of the Wisdom Bells banner" />
          <figcaption>Our commerce batch — proud faces of Wisdom Bells, Nabha</figcaption>
        </figure>
        <div className="links">
          <a className="btn btn-ink" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            Read &amp; write Google reviews
          </a>
          <a className="btn btn-ghost" href={IG_MAIN} target="_blank" rel="noopener noreferrer">
            Follow on Instagram
          </a>
        </div>
        {/* When real reviews arrive, render them as cards here. */}
      </div>
    </section>
  )
}
