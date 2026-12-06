import { ArrowDown, Award, BoxesLinked, BoxesLinkedIcon, Briefcase, Code2Icon, Folder, GitBranch, Link2, ProjectorIcon, } from "lucide-react"
import { Link } from "react-router-dom"
import picture from "../../assets/IMG-20261123-WA0021.jpg"
import { PrimaryBtn, SecondaryBtn } from "../common/button"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { Badge } from "../ui/badge"
import { HeroCard } from "../common/HeroCard"
import { PiStudent } from "react-icons/pi"

const Hero = () => {
  return (

    <section className=" hero overflow-hidden! -z-10" id="home">
      <div className="overlay lg:pt-16 lg:pb-24 lg:h-auto h-screen  flex justify-center items-center">
        <div className="lg:w-300 mx-auto w-full lg:px-0 flex justify-between">

          <div className="flex-3 z-30 px-5 lg:px-0 mx-auto flex flex-col lg:justify-start justify-center lg:items-start items-center lg:text-left text-center space-y-8 pt-20 relative">

            <Badge className={"lg:hidden  bg-green-500/5 border border-green-500/30 py-2.5 text-green-500 backdrop-blur-sm "}><div className="w-2 h-2 rounded-full bg-green-500"><div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div></div>Available for work</Badge>

            <div className="lg:w-130 h-80 blur-3xl -right-100 -top-40 absolute rounded-full bg-blue-800/10"></div>
            <div className="lg:w-130 h-80 blur-3xl -left-100 -bottom-10 absolute rounded-full bg-blue-800/10"></div>

            <div className="flex lg:w-70 gap-2 border border-orange-500/30 rounded-full p-2 bg-orange-500/10 backdrop-blur-xs">

              <div className="lg:w-10 lg:h-10 w-8 h-8 rounded-full border-3 border-orange-500 overflow-hidden flex justify-center items-center relative">
                <img src={picture} alt="my-image" className="absolute scale-150 top-2" />
              </div>

              <div className="text-left">
                <h1 className="text-xs lg:text-sm font-bold">Oluwafemi Michael</h1>
                <p className="text-orange-400 text-xs tracking-wider">1,000+ Platform Users Served</p>
              </div>

            </div>


            <div className="space-y-2" >
              <h1 className="font-bold text-lg lg:text-3xl">I Don't Just Build Frontend / Backends - I Solve the Problems Behind Every User Journey.</h1>
              <p className="text-muted-foreground lg:text-lg">I build web and mobile applications and the scalable systems behind them. From a first interaction in <b className="text-foreground">TypeScript, React & Next.js</b> to resilient APIs, real-time messaging, and data layers with <b className="text-foreground">Node.js, Express, Nest, MongoDB and PostgreSQL</b>
              </p>
            </div>

            <div className="flex items-center justify-center flex-wrap gap-5">
              <a href="#projects">
                <PrimaryBtn text="Explore my project" icon={<ArrowDown size={16} />} />
              </a>

              <a href="/public/OLUWAFEMI MICHAEL JINADU - PROFESSIONAL RESUME.pdf" target="_blank" download="/public/OLUWAFEMI MICHAEL JINADU - PROFESSIONAL RESUME.pdf">
                <SecondaryBtn text="View CV" icon={<Link2 size={16} />} />
              </a>



              {/* <Link to={'https//googlegrive.com'} className="flex items-center text-muted-foreground p-2 font-semibold text-sm lg:text-lg  lg:text-md hover:text-orange-400"><Award />Credentials</Link> */}
            </div>


            {/* Social CTA */}
            <div className="flex items-center gap-5">
              <h3 className="uppercase font-semibold lg:text-sm text-xs text-muted-foreground">Verified Profile:</h3>
              <a href={"https://github.com/Oluwafemimicheal"} target="_blank" className="flex items-center gap-1 text-muted-foreground text-sm lg:text-lg hover:text-orange-400"><FaGithub />Github</a>
              <a href={"https://www.linkedin.com/in/oluwafemi-michael-17227b245"} target="_blank" className="flex items-center gap-1 text-muted-foreground text-sm lg:text-lg  hover:text-orange-400"><FaLinkedin />LinkedIn</a>
            </div>

          </div>

          <div className="hidden flex-3 lg:flex justify-end items-center relative overflow-hidden">
            <div className="relative">
              <HeroCard
                position={"-left-120 -top-30"}
                icon={<Folder size={30} />}
                htext={"Projects"}
                firstText={"Instructor Hub Application Dashboard"}
                secondText={"NextMark Dashboard System"}
                thirdText={"Ella Nut and Oil E-commence Platform"} />


              <HeroCard
                position={"-left-100"}
                icon={<PiStudent size={30} />}
                htext={"Students"}
                firstText={"I have also trained and mentored 36 students"}
                secondText={"I have also trained and mentored 36 students"}
                thirdText={"I have also trained and mentored 36 students"} />


              <HeroCard
                position={"-left-120 -bottom-54"}
                icon={<Briefcase size={30} />}
                htext={"Career Path"} firstText={"Software Engineer"}
                secondText={"Full-stack Instructor"}
                thirdText={"Full-stack Developer"} />

            </div>
          </div>
        </div>
      </div>


    </section>
  )
}

export default Hero
