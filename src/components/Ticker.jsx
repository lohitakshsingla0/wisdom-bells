const ITEMS = [
  'New — The Kidpreneur Book Set: financial literacy for ages 5–8. Order on WhatsApp',
  'Patiala! Money Skills Bootcamp at Tiny Trails · 25 & 26 July · 5–7 PM · DM "PATIALA" on Instagram',
  'Admissions open — Commerce (XI–XII & B.Com), Spoken English, Grammar & Phonics · Call +91 78888 79982',
]

export default function Ticker() {
  // Content is duplicated once so the -50% keyframe loops seamlessly
  return (
    <div className="ticker" aria-label="Announcements">
      <div className="ticker-track">
        {[...ITEMS, ...ITEMS].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  )
}
