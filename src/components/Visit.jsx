import { useState } from 'react'
import { waLink, PHONE_DISPLAY, IG_MAIN, IG_BOOKS, ADDRESS } from '../lib.js'
import { WhatsAppIcon, InstagramIcon, PinIcon, ClockIcon } from './Icons.jsx'

export default function Visit() {
  const [name, setName] = useState('')
  const [cls, setCls] = useState('')
  const [msg, setMsg] = useState('')

  const send = () => {
    const lines = ["Hi Wisdom Bells, I'd like to enquire about classes."]
    if (name.trim()) lines.push('Name: ' + name.trim())
    if (cls.trim()) lines.push('Interested in: ' + cls.trim())
    if (msg.trim()) lines.push('Message: ' + msg.trim())
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <section className="section" id="visit">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="eyebrow">Visit us</span>
          <h2>Come say hello</h2>
          <p>
            Drop by, call, or send a quick message on WhatsApp — we'll help you find the right
            batch for your child.
          </p>
        </div>
        <div className="contact-grid">
          <div className="info reveal">
            <div className="row">
              <div className="ic"><PinIcon /></div>
              <div>
                <b>Wisdom Bells Commerce Institute</b>
                <span>{ADDRESS}</span>
              </div>
            </div>
            <div className="row">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <b>Call or WhatsApp</b>
                <a href="tel:+917888879982">{PHONE_DISPLAY}</a>
              </div>
            </div>
            <div className="row">
              <div className="ic"><ClockIcon /></div>
              <div>
                <b>Class timings</b>
                <span>Monday – Saturday · Call for current batch times</span>
              </div>
            </div>
            <div className="row">
              <div className="ic"><InstagramIcon /></div>
              <div>
                <b>Instagram</b>
                <a href={IG_MAIN} target="_blank" rel="noopener noreferrer">@wisdombellsnabha</a>
                {' · '}
                <a href={IG_BOOKS} target="_blank" rel="noopener noreferrer">@booksbywisdombells</a>
              </div>
            </div>

            <div className="enquire">
              <h3>Send a quick enquiry</h3>
              <p>Fill this in and we'll open WhatsApp with your message ready to send.</p>
              <div className="field">
                <label htmlFor="pname">Parent / student name</label>
                <input id="pname" type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="pclass">Class / age &amp; interest</label>
                <input id="pclass" type="text" placeholder="e.g. Class 11 Commerce, or phonics for age 5" value={cls} onChange={(e) => setCls(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="pmsg">
                  Message <span className="opt">(optional)</span>
                </label>
                <textarea id="pmsg" placeholder="Anything you'd like us to know" value={msg} onChange={(e) => setMsg(e.target.value)} />
              </div>
              <button className="btn btn-gold wfull" onClick={send}>
                <WhatsAppIcon /> Send on WhatsApp
              </button>
            </div>
          </div>
          <div className="mapwrap reveal">
            <iframe
              title="Wisdom Bells Commerce Institute location on map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=30.3807468,76.1522001&z=16&output=embed"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
