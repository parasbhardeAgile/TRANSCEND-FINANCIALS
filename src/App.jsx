import { useState } from 'react'
import useLenis from './lib/useLenis'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Mission from './components/Mission'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Team from './components/Team'
import Clients from './components/Clients'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  useLenis()

  return (
    <>
      <Preloader onDone={() => setLoaded(true)} />
      <div className={loaded ? '' : 'pointer-events-none'}>
        <Navbar />
        <main>
          <Hero />
          <Mission />
          <Services />
          <WhyUs />
          <Team />
          <Clients />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
