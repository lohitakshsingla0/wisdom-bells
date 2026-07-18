import { useState } from 'react'
import { waLink, IG_BOOKS } from '../lib.js'
import { WhatsAppIcon, TrophyIcon } from './Icons.jsx'

const BOOKS = [
  {
    name: 'Kidpreneur Storybook',
    coverClass: 'cov-story',
    title: 'STORYBOOK',
    text: 'Warm, relatable tales that bring money to life — earning, sharing and smart choices, told the way children love to listen.',
  },
  {
    name: 'Kidpreneur Workbook',
    coverClass: 'cov-work',
    title: 'WORKBOOK',
    text: 'Hands-on exercises, puzzles and challenges that turn financial ideas into skills children actually practise.',
  },
  {
    name: 'Kidpreneur Sticker Book',
    coverClass: 'cov-sticker',
    title: 'STICKER BOOK',
    text: 'Money lessons that peel, stick and stay — playful sticker activities that make saving and spending choices memorable.',
  },
  {
    name: 'Kidpreneur Passbook',
    coverClass: 'cov-pass',
    title: 'PASSBOOK',
    text: 'Their very own passbook — children record savings, goals and "deposits", building a real banking habit early.',
  },
]

export default function Books() {
  const [selected, setSelected] = useState([])
  const [name, setName] = useState('')
  const [age, setAge] = useState('')

  const toggle = (bookName) =>
    setSelected((s) => (s.includes(bookName) ? s.filter((b) => b !== bookName) : [...s, bookName]))

  const selectAll = () => setSelected(BOOKS.map((b) => b.name))

  const order = () => {
    const lines = []
    if (selected.length === 0) {
      lines.push("Hi Wisdom Bells, I'd like to know more about the Kidpreneur Book Set (all 4 books).")
    } else if (selected.length === BOOKS.length) {
      lines.push("Hi Wisdom Bells, I'd like to order the complete Kidpreneur Book Set (all 4 books):")
      selected.forEach((b) => lines.push('• ' + b))
    } else {
      lines.push("Hi Wisdom Bells, I'd like to order these Kidpreneur books:")
      selected.forEach((b) => lines.push('• ' + b))
    }
    if (name.trim()) lines.push('Name: ' + name.trim())
    if (age.trim()) lines.push("Child's age: " + age.trim())
    lines.push('Please share the price and delivery details.')
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <section className="section books" id="books">
      <div className="wrap">
        <div className="sec-head center reveal">
          <span className="eyebrow center">New from Wisdom Bells</span>
          <h2>The <span className="setname">Kidpreneur</span> Book Set</h2>
          <p>
            A child's first journey into the world of money — four interactive books for ages 5–8
            that teach financial literacy through stories, stickers, activities and hands-on play.
            Because money skills aren't a one-day lesson; they're a lifelong journey, and every
            great journey begins with the right first step.
          </p>
        </div>

        <div className="bookshelf">
          {BOOKS.map((b) => {
            const isOn = selected.includes(b.name)
            return (
              <div className="book reveal" key={b.name}>
                <div className={`cover ${b.coverClass}`} aria-hidden="true">
                  <div className="cov-brand">WISDOM BELLS</div>
                  <div className="cov-rule" />
                  <div className="cov-kicker">Kidpreneur</div>
                  <div className="cov-title">{b.title}</div>
                  <div className="cov-band">FINANCIAL LITERACY &amp; MONEY SKILLS</div>
                  <div className="cov-trophy"><TrophyIcon /></div>
                  <div className="cov-age">AGE 5–8 YEARS</div>
                </div>
                <div className="book-info">
                  <h3>{b.name}</h3>
                  <p>{b.text}</p>
                  <button className="book-add" aria-pressed={isOn} onClick={() => toggle(b.name)}>
                    {isOn ? 'Added ✓' : 'Add to order'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        <div className="order-panel reveal" id="order">
          <div className="op-left">
            <h3>Order for your child</h3>
            <p>
              Building money skills through play. Pick individual books above, or take the complete
              set of four — we'll open WhatsApp with your order ready to send, and confirm price
              &amp; delivery with you personally.
            </p>
            <button className="btn btn-ghost" type="button" onClick={selectAll}>
              Select the complete set (4 books)
            </button>
            <p className="op-note">
              Tip: the four books are designed to work together — stories to spark, activities to
              practise, stickers to reward, and a passbook to make it real.
            </p>
          </div>
          <div className="op-right">
            <div className="op-list">
              {selected.length === 0 ? (
                'No books selected yet — tap "Add to order" on any book.'
              ) : (
                <>
                  {selected.map((b) => (
                    <span key={b}>✓ <b>{b}</b></span>
                  ))}
                  {selected.length === BOOKS.length && (
                    <span style={{ color: 'var(--gold)', fontWeight: 700 }}>
                      Complete set — the full Kidpreneur journey!
                    </span>
                  )}
                </>
              )}
            </div>
            <div className="field">
              <label htmlFor="oname">Your name</label>
              <input id="oname" type="text" placeholder="Parent's name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="oage">
                Child's age <span className="opt">(optional)</span>
              </label>
              <input id="oage" type="text" placeholder="e.g. 6 years" value={age} onChange={(e) => setAge(e.target.value)} />
            </div>
            <button className="btn btn-gold" type="button" onClick={order}>
              <WhatsAppIcon /> Order on WhatsApp
            </button>
          </div>
        </div>

        <p className="books-insta reveal">
          Peek inside the books on Instagram →{' '}
          <a href={IG_BOOKS} target="_blank" rel="noopener noreferrer">@booksbywisdombells</a>
        </p>
      </div>
    </section>
  )
}
