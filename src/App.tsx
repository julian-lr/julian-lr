import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Highlights from './components/Highlights/Highlights'
import About from './components/About/About'
import Experience from './components/Experience/Experience'
import SelectedWork from './components/SelectedWork/SelectedWork'
import Skills from './components/Skills/Skills'
import WorkWithMe from './components/WorkWithMe/WorkWithMe'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import IntroLoader from './components/IntroLoader/IntroLoader'
import useLanguage from './hooks/useLanguage'

export default function App() {
  const { t } = useLanguage()

  return (
    <>
      <a href="#main" className="skip-link">
        {t.nav.skip}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Highlights />
        <About />
        <Experience />
        <SelectedWork />
        <Skills />
        <WorkWithMe />
        <Contact />
      </main>
      <Footer />
      <IntroLoader />
    </>
  )
}
