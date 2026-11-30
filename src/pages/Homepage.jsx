import About from "@/components/landing-page/About"
import BackgroundEx from "@/components/landing-page/BackgroundEx"
import Contact from "@/components/landing-page/Contact"
import Hero from "@/components/landing-page/Hero"
import Projects from "@/components/landing-page/Projects"
import Skills from "@/components/landing-page/Skills"


const Homepage = () => {
  return (
    <div>
      <Hero/>
      <About />
      <Skills />
      <Projects />
      <BackgroundEx />
      <Contact />
    </div>
  )
}

export default Homepage
