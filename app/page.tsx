import Hero from '@/components/Hero'
import About from '@/components/About'
import NetworkTopology from '@/components/NetworkTopology'
import Skills from '@/components/Skills'
import WorldMap from '@/components/WorldMap'
import Experience from '@/components/Experience'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <NetworkTopology />
      <Skills />
      <WorldMap />
      <Experience />
      <Contact />
      <Footer />
    </>
  )
}
