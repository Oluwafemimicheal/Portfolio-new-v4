import { ArrowRight } from "lucide-react"
import { Button } from "../ui/button"
import { links } from "./Navbar"
import { CgArrowTopLeft } from "react-icons/cg"


const Footer = () => {
  return (
    <section id="footer" className="pt-20 flex justify-between items-center">
      <div className="flex items-center gap-5px">
        <h1>Oluwafemi Michael | <span>&copy; {new Date().getFullYear()} All rights reserved. Designed & built for production.</span></h1>
      </div>
      <div>
        <ul className='hidden lg:flex items-center gap-10 lg:mr-10'>
          {
            links.map((link) => (
              <li key={link.id}><a href={`#${link.id}`}>{link.title}</a></li>
            ))
          }
        </ul>
        <button><a href="#top"><CgArrowTopLeft /></a></button>
      </div>
    </section>
  )
}

export default Footer
