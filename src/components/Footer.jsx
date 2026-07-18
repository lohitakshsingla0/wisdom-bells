import { WA_NUMBER, PHONE_DISPLAY, MAPS_URL, IG_MAIN, IG_BOOKS } from '../lib.js'
import { WhatsAppIcon, InstagramIcon, PinIcon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="foot-emblem imgbox" role="img" aria-label="Wisdom Bells emblem" />
            <div className="foot-word">Wisdom Bells</div>
            <div className="foot-tagline">A Wise Investment for Future</div>
            <p>
              A commerce &amp; language institute in Nabha, Punjab — nurturing curious minds from
              their first words to their first ledgers, in class and in print.
            </p>
          </div>
          <div className="foot-col">
            <h4>Explore</h4>
            <a href="#programs">Programs</a>
            <a href="#mentor">Meet the mentor</a>
            <a href="#why">Why Wisdom Bells</a>
            <a href="#future">Future Rich Minds</a>
            <a href="#books">Kidpreneur books</a>
            <a href="#visit">Visit us</a>
          </div>
          <div className="foot-col">
            <h4>Reach us</h4>
            <a href="tel:+917888879982">{PHONE_DISPLAY}</a>
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={IG_MAIN} target="_blank" rel="noopener noreferrer">@wisdombellsnabha</a>
            <a href={IG_BOOKS} target="_blank" rel="noopener noreferrer">@booksbywisdombells</a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">Bedian Street, Near Alohran Gate, Nabha – 147201</a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">View on Google Maps →</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Wisdom Bells Commerce Institute, Nabha. All rights reserved.</span>
          <div className="social">
            <a href={IG_MAIN} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon /></a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" aria-label="Map"><PinIcon /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
