const PROGRAMS = [
  {
    age: 'Ages 3 – 6 · Early years',
    title: 'Phonics & Early Reading',
    promise: 'The joyful first step — sounds, letters and little words, taught with songs, stories and lots of patience.',
    gains: ['Letter sounds & blending', 'Confident first words', 'A love of books'],
    marker: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 21c0-5 0-7 0-9" strokeLinecap="round" />
        <path d="M12 12c-2.2 0-4-1.8-4-4 2.2 0 4 1.8 4 4z" fill="currentColor" stroke="none" />
        <path d="M12 13c2.2 0 4-1.8 4-4-2.2 0-4 1.8-4 4z" fill="currentColor" stroke="none" />
        <path d="M8 21h8" strokeLinecap="round" />
      </svg>
    ),
    art: (
      <svg viewBox="0 0 120 90" fill="none" stroke="var(--steel)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 30c-12-8-26-8-38-3v44c12-5 26-5 38 3 12-8 26-8 38-3V27c-12-5-26-5-38 3z" />
        <path d="M60 30v44" />
        <text x="33" y="24" fontFamily="Fraunces,serif" fontSize="13" fill="var(--gold)" stroke="none" fontWeight="600">A</text>
        <text x="73" y="22" fontFamily="Fraunces,serif" fontSize="13" fill="var(--gold)" stroke="none" fontWeight="600">B</text>
        <path d="M88 16c2-4 6-4 8 0" stroke="var(--gold)" />
      </svg>
    ),
  },
  {
    age: 'Ages 7 – 14 · Foundation',
    title: 'Grammar & Sentence Formation',
    promise: 'Where words become well-built sentences — clear grammar, real writing practice and the confidence to express an idea properly.',
    gains: ['Strong grammar basics', 'Sentence & paragraph craft', 'Clear written expression'],
    marker: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 21V10" strokeLinecap="round" />
        <path d="M12 11c-3 0-5-2-5-5 3 0 5 2 5 5z" fill="currentColor" stroke="none" />
        <path d="M12 13c3 0 5-2 5-5-3 0-5 2-5 5z" fill="currentColor" stroke="none" />
        <path d="M8 21h8" strokeLinecap="round" />
      </svg>
    ),
    art: (
      <svg viewBox="0 0 120 90" fill="none" stroke="var(--steel)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 64h44M24 52h54M24 40h40" />
        <path d="M70 70l30-30-10-10-30 30-3 13z" />
        <path d="M84 36l10 10" stroke="var(--gold)" />
      </svg>
    ),
  },
  {
    age: 'Class 6 – 10 · Language skills',
    title: 'Language & Spoken English',
    promise: "Fluency that's felt, not feared — vocabulary, pronunciation and the everyday confidence to speak up in class and beyond.",
    gains: ['Spoken fluency', 'Rich vocabulary', 'Public-speaking confidence'],
    marker: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 20V12" strokeLinecap="round" />
        <path d="M12 13C8 13 5 10 5 5c4 0 7 3 7 8z" fill="currentColor" stroke="none" />
        <path d="M12 15c4 0 7-3 7-8-4 0-7 3-7 8z" fill="currentColor" stroke="none" />
        <path d="M8 20h8" strokeLinecap="round" />
      </svg>
    ),
    art: (
      <svg viewBox="0 0 120 90" fill="none" stroke="var(--steel)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 26h44a6 6 0 016 6v18a6 6 0 01-6 6H40l-12 10V56h-8a6 6 0 01-6-6V32a6 6 0 016-6z" />
        <path d="M34 41h28M34 49h18" stroke="var(--gold)" />
        <circle cx="90" cy="34" r="10" stroke="var(--gold)" />
        <path d="M90 44v10M84 58h12" stroke="var(--gold)" />
      </svg>
    ),
  },
  {
    age: 'Ages 9 – 13 · Workshops',
    title: 'Future Rich Minds',
    promise: 'Young entrepreneurs & money skills — saving, smart choices and turning bright ideas into real value. Dream big, plan smart.',
    gains: ['Money & saving sense', 'Startup challenges', 'Pitch & lead with confidence'],
    marker: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 19v-7" strokeLinecap="round" />
        <path d="M12 13C7 13 4 9 4 4c5 0 8 4 8 9z" fill="currentColor" stroke="none" />
        <path d="M12 15c5 0 8-4 8-9-5 0-8 4-8 9z" fill="currentColor" stroke="none" />
        <path d="M9 11c1-2 5-2 6 0" stroke="currentColor" />
        <path d="M8 19h8" strokeLinecap="round" />
      </svg>
    ),
    art: (
      <svg viewBox="0 0 120 90" fill="none" stroke="var(--steel)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 70V52M46 70V44M62 70V36" />
        <path d="M30 52l16-8 16-8 22-18" stroke="var(--gold)" />
        <path d="M86 18h8v8" stroke="var(--gold)" />
        <circle cx="36" cy="30" r="8" />
        <path d="M36 26v8M33 30h6" stroke="var(--gold)" />
      </svg>
    ),
  },
]

const FLAGSHIP = {
  age: 'Class XI – XII & B.Com · Flagship',
  title: 'Commerce Coaching',
  promise: 'The heart of Wisdom Bells. Accountancy, Economics and Business Studies taught concept-first — clear fundamentals, exam-ready practice and a head start for B.Com and beyond.',
  gains: ['Accountancy', 'Economics', 'Business Studies', 'Board exam mastery', 'B.Com readiness'],
  marker: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21v-8" strokeLinecap="round" />
      <path d="M12 14C6 14 2 9 2 3c6 0 10 5 10 11z" fill="currentColor" stroke="none" />
      <path d="M12 14c6 0 10-5 10-11-6 0-10 5-10 11z" fill="currentColor" stroke="none" />
      <path d="M7 12c2-3 8-3 10 0M9 8c1-1.5 5-1.5 6 0" stroke="currentColor" />
      <path d="M7 21h10" strokeLinecap="round" />
    </svg>
  ),
  art: (
    <svg viewBox="0 0 120 90" fill="none" stroke="var(--steel)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="22" y="20" width="50" height="50" rx="4" />
      <path d="M30 30h34M30 40h20M30 50h26M30 60h16" />
      <circle cx="86" cy="56" r="14" stroke="var(--gold)" />
      <path d="M86 49v14M82 53h8a3 3 0 010 6h-8" stroke="var(--gold)" />
      <path d="M84 22l14 0-7-8z" fill="var(--gold)" stroke="var(--gold)" />
      <path d="M91 22v8" stroke="var(--gold)" />
    </svg>
  ),
}

function Prog({ p, flagship = false }) {
  const body = (
    <>
      <span className="age">{p.age}</span>
      <h3>
        {p.title}
        {flagship && <span className="star"> ★ FLAGSHIP</span>}
      </h3>
      <p className="promise">{p.promise}</p>
      <ul className="gains">
        {p.gains.map((g) => <li key={g}>{g}</li>)}
      </ul>
    </>
  )
  return (
    <article className="prog reveal">
      <div className="marker" aria-hidden="true">{p.marker}</div>
      <div className="body">{flagship ? <div className="flagship">{body}</div> : body}</div>
      <div className="art" aria-hidden="true">
        <div className="tile">{p.art}</div>
      </div>
    </article>
  )
}

export default function Programs() {
  return (
    <section className="section" id="programs">
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow center">Our Programs</span>
          <h2>A path that grows with your child</h2>
          <p>
            Five focused programs, each shaped for an age and a stage — taught by one mentor who
            knows how learning builds, year after year.
          </p>
        </div>
        <div className="journey">
          <div className="spine" aria-hidden="true" />
          {PROGRAMS.map((p) => <Prog key={p.title} p={p} />)}
          <Prog p={FLAGSHIP} flagship />
        </div>
      </div>
    </section>
  )
}
