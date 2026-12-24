import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Process } from './components/Process'
import { Tools } from './components/Tools'
import { Work } from './components/Work'
import { useReveal } from './hooks/useReveal'

export default function App() {
  useReveal()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <About />
        <Process />
        <Tools />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
