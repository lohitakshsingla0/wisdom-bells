import { useEffect } from 'react'
import Ticker from './components/Ticker.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Strip from './components/Strip.jsx'
import Programs from './components/Programs.jsx'
import Mentor from './components/Mentor.jsx'
import Why from './components/Why.jsx'
import FutureRichMinds from './components/FutureRichMinds.jsx'
import Books from './components/Books.jsx'
import Reviews from './components/Reviews.jsx'
import Visit from './components/Visit.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  // Scroll-reveal animation
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Robust in-page navigation (works even where default anchor jumps are blocked)
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const el = document.getElementById(a.getAttribute('href').slice(1))
      if (el) {
        e.preventDefault()
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        if (history.replaceState) history.replaceState(null, '', a.getAttribute('href'))
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <Ticker />
      <Header />
      <Hero />
      <Strip />
      <Programs />
      <Mentor />
      <Why />
      <FutureRichMinds />
      <Books />
      <Reviews />
      <Visit />
      <Footer />
    </>
  )
}
