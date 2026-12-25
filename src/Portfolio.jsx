import './styles/base.css'
import './styles/hero.css'
import './styles/story.css'
import './styles/work.css'
import './styles/sections.css'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Try from './components/Try.jsx'
import Projects from './components/Projects.jsx'
import Work from './components/Work.jsx'
import Maple from './components/Maple.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function Portfolio() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Try />
        <Projects />
        <Work />
        <Maple />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
