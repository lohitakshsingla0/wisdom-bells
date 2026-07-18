import { GradCapIcon, ClockIcon } from './Icons.jsx'
import mentorPhoto from '../assets/mentor.jpg'

export default function Mentor() {
  return (
    <section className="section alt" id="mentor">
      <div className="wrap">
        <div className="mentor">
          <div className="reveal">
            <div className="medallion">
              <div className="ring photo">
                <img src={mentorPhoto} alt="Himanchali Singla, founder and mentor of Wisdom Bells, holding the Tiny Talkers Phonics Guide" />
              </div>
            </div>
          </div>
          <div className="reveal">
            <span className="eyebrow">Meet your mentor</span>
            <h2>Himanchali Singla</h2>
            <p className="role">Founder · Commerce &amp; Language Educator · Author, Kidpreneur Series</p>
            <p className="bio">
              For over a decade, Himanchali has guided students through their first words and their
              final board exams alike. Her classroom is small by design — so every child is seen,
              every doubt is welcome, and understanding always comes before memorising.
            </p>
            <ul className="creds">
              <li>
                <GradCapIcon />
                <div><b>M.Com, B.Com &amp; M.Phil</b><small>University of Delhi</small></div>
              </li>
              <li>
                <GradCapIcon />
                <div><b>B.Ed &amp; M.Ed</b><small>Punjabi University</small></div>
              </li>
              <li>
                <ClockIcon />
                <div><b>10+ years of teaching</b><small>Commerce &amp; language education</small></div>
              </li>
            </ul>
            <p className="quote">
              "Every child carries a seed of confidence. My job is simply to give it good soil,
              light, and a little time."
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
