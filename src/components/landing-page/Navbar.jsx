import React, { useEffect, useState } from 'react'
import { ModeToggle } from '../ui/ModeToggle'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { Button } from '../ui/button'
import { Menu } from 'lucide-react'
import { Badge } from '../ui/badge'

export const links = [
  {
    id: "about",
    title: "About"
  },
  {
    id: "skills",
    title: "Skills"
  },
  {
    id: "projects",
    title: "Projects"
  },
  {
    id: "experience",
    title: "Experience"
  },
  {
    id: "contact",
    title: "Contact"
  }
]

const Navbar = () => {
  const [scroll, setScroll] = useState(false)

  const flexStyle = "flex justify-between items-center"


  useEffect(() => {
    function scroll() {
      return window.scrollY < 50 ? setScroll(true) : setScroll(false)
    }

    window.addEventListener("scroll", scroll)

    return () => {
      window.removeEventListener("scroll", scroll)
    }

  }, [])

  return (
    <header className={`${scroll ? "fixed" : "fixed backdrop-blur-sm shadow"} top-0 left-0 w-full z-60`}>
      <nav className={`${flexStyle} px-5 lg:px-0 lg:w-300 mx-auto py-3`}>
        <div className='w-14 lg:w-20 flex items-center gap-10'>


          <a href='#home' div className='flex items-center gap-1 lg:gap-2'>
            <div className='w-7 h-7 lg:w-8 lg:h-8 bg-orange-500 rounded-sm flex  text-xs lg:text-sm justify-center items-center font-bold text-white'>OM</div>
            <h1 className='text-xs lg:text-lg'>Michael.<span className='text-orange-500 font-bold'>Dev</span></h1>
          </a>


          <Badge className={"lg:flex hidden bg-green-500/5 border border-green-500/30 py-2.5 text-green-500 backdrop-blur-sm "}><div className="w-2 h-2 rounded-full bg-green-500"><div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div></div>Available for jobs</Badge>
        </div>

        <div className={`${flexStyle} gap-2 `}>
          <ul className='hidden lg:flex items-center gap-10 lg:mr-10 bg-gray-500/10 shadow backdrop-blur-xs px-3 py-2 rounded-2xl'>
            {
              links.map((link) => (
                <li key={link.id} className='text-xs'><a href={`#${link.id}`}>{link.title}</a></li>
              ))
            }
          </ul>



          <div className='lg:hidden block space-x-'>

            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" size='sm' className={"bg-transparent!"} />}>
                <Menu />
              </DropdownMenuTrigger>
              <DropdownMenuContent className={"z-99 mt-5"}>
                <DropdownMenuGroup>
                  {
                    links.map((link) => (
                      <DropdownMenuItem key={link.id}><a href={`#${link.id}`}>{link.title}</a></DropdownMenuItem>
                    ))
                  }
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <ModeToggle />
        </div>
      </nav>
    </header>
  )
}

export default Navbar
