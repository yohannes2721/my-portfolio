import About from '../sections/About.jsx'
import Contact from '../sections/Contact.jsx'
import Education from '../sections/Education.jsx'
import Experience from '../sections/Experience.jsx'
import Hero from '../sections/Hero.jsx'
import Projects from '../sections/Projects.jsx'
import Skills from '../sections/Skills.jsx'

function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects limit={3} />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </main>
  )
}

export default Home
