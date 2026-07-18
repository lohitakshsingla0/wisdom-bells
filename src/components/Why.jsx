const CARDS = [
  {
    title: 'Small, focused batches',
    text: 'Limited seats per class so every student is known by name and never lost in the crowd.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3 3-5 6-5s6 2 6 5" strokeLinecap="round" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M15.5 14.5c3 .4 5 2.2 5 5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Concept-first teaching',
    text: 'We build real understanding before exam tricks — so learning stays, long after the test.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3l2.5 5 5.5.8-4 3.9 1 5.5L12 21l-5-2.8 1-5.5-4-3.9 5.5-.8z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'One mentor, all the way',
    text: "A familiar guiding hand from a child's first phonics class to their final commerce papers.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Skills beyond the syllabus',
    text: 'Confident speaking, money sense and real-world thinking — preparation for life, not just marks.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 19V9l8-5 8 5v10" strokeLinejoin="round" />
        <path d="M9 19v-6h6v6" />
        <path d="M3 19h18" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function Why() {
  return (
    <section className="section" id="why">
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow center">Why Wisdom Bells</span>
          <h2>Small classes. Strong foundations.</h2>
          <p>The reasons families in Nabha keep coming back — and keep recommending us.</p>
        </div>
        <div className="why-grid">
          {CARDS.map((c) => (
            <div className="why-card reveal" key={c.title}>
              <div className="ic">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
