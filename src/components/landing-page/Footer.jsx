import { ArrowRight } from "lucide-react"
import { Button } from "../ui/button"
import { links } from "./Navbar"
import { CgArrowTopLeft } from "react-icons/cg"


const Footer = () => {
  return (
    <section id="footer" className="pt-20 flex flex-wrap lg:flex-row flex-col-reverse justify-between items-center  px-5 lg:px-0 lg:w-300 mx-auto py-10">
      <div className="flex items-center gap-5 ">
        <h1 className="text-muted-foreground text-xs"> <span className="text-white">Oluwafemi Michael</span>  | <span>&copy; {new Date().getFullYear()} All rights reserved. Designed & built for production.</span></h1>
      </div>

      <div className="inline-flex">
        <ul className='hidden lg:flex items-center gap-5 lg:mr-10 text-sm'>
          {
            links.map((link) => (
              <li key={link.id}><a href={`#${link.id}`}>{link.title}</a></li>
            ))
          }
        </ul>
        <button className="w-8 h-8 bg-orange-500/20 flex justify-center items-center hover:bg-amber-500/40 backdrop-blur-xs rounded-sm"><a href="#top"><CgArrowTopLeft /></a></button>
      </div>
    </section>
  )
}

export default Footer
