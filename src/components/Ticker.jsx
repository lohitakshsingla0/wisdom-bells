const ITEMS = [
  'Stay tuned — new book releases from Wisdom Bells are coming soon',
  'Upcoming exhibitions — dates and venues will be announced shortly',
  'Follow @wisdombellsnabha & @booksbywisdombells on Instagram for the latest updates',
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
