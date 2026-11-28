import { ArrowDown, Award, BoxesLinked, BoxesLinkedIcon, GitBranch, Link2, } from "lucide-react"
import { Link } from "react-router-dom"
import picture from "../../assets/IMG-20261123-WA0021.jpg"
import { PrimaryBtn, SecondaryBtn } from "../common/button"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { Badge } from "../ui/badge"

const Hero = () => {
  return (

    <section className=" hero overflow-hidden!">
      <div className="overlay lg:pt-16 lg:pb-30 lg:h-auto h-screen  flex justify-center items-center">
        <div className="z-30 px-5 lg:px-0 lg:w-200 mx-auto flex flex-col justify-center items-center text-center space-y-8 pt-20 relative ">

          <Badge className={"lg:hidden  bg-green-500/5 border border-green-500/30 py-2.5 text-green-500 backdrop-blur-sm "}><div className="w-2 h-2 rounded-full bg-green-500"><div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div></div>Available for work</Badge>

          <div className="lg:w-130 h-80 blur-3xl -right-100 -top-40 absolute rounded-full bg-blue-800/10"></div>
          <div className="lg:w-130 h-80 blur-3xl -left-100 -bottom-10 absolute rounded-full bg-blue-800/10"></div>

          <div className="flex lg:-70 gap-2 border border-orange-500/30 rounded-full p-2 bg-orange-500/10 backdrop-blur-xs">

            <div className="w-10 h-10 rounded-full border-3 border-orange-500 overflow-hidden flex justify-center items-center relative">
              <img src={picture} alt="my-image" className="absolute scale-150 top-2" />
            </div>

            <div className="text-left">
              <h1 className="text-sm">Oluwafemi Michael</h1>
              <p className="text-orange-400 text-xs tracking-wider">1,000+ Platform Users Served</p>
            </div>

          </div>


          <div className="space-y-2" >
            <h1 className="font-bold text-2xl lg:text-3xl">I Don't Just Build Frontend / Backends - I Solve the Problems Behind Every User Journey.</h1>
            <p className="text-muted-foreground lg:text-lg">I build web and mobile applications and the scalable systems behind them. From a first interaction in <b className="text-foreground">TypeScript, React & Next.js</b> to resilient APIs, real-time messaging, and data layers with <b className="text-foreground">Node.js, Express, Nest, MongoDB and PostgreSQL</b>
            </p>
          </div>


          {/* <div className="border border-muted-foreground rounded-md lg:w-120 w-full">
          <Tabs defaultValue="overview" className="lg:px-0">
            <TabsList className={"m-1 bg-transparent!"}>
              <TabsTrigger value="agency">AGENCY MAIL</TabsTrigger>
              <TabsTrigger value="personal">PERSONAL MAIL</TabsTrigger>
            </TabsList>
            <TabsContent value="agency">
              <Card className={"bg-transparent! rounded-none! p-2"}>
                <div className="border border-muted-foreground rounded-md px-3 py-1 inline-flex justify-between items-center text-sm text-muted-foreground">
                  <span className="flex items-center"> <ChevronRight className="text-accent-foreground" size={14} /> <p>femi4410@gmail.com</p></span>
                  <Button variant="ghost" className="cursor-pointer"><Copy className="text-accent-foreground" size={14} /></Button>
                </div>
              </Card>
            </TabsContent>
            <TabsContent value="personal">
              <Card className={"bg-transparent! rounded-none! p-2"}>
                <div className="border border-muted-foreground rounded-md px-3 py-1 inline-flex justify-between items-center text-sm text-muted-foreground">
                  <span className="flex items-center"> <ChevronRight className="text-accent-foreground" size={14} /> <p>oluwafemicu@gmail.com</p></span>
                  <Button variant="ghost" className="cursor-pointer"><Copy className="text-accent-foreground" size={14} /></Button>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div> */}

          <div className="flex items-center justify-center flex-wrap gap-5">
            <PrimaryBtn text="Explore my project" icon={<ArrowDown size={16} />} />
            <SecondaryBtn text="View CV" icon={<Link2 size={16} />} />

            <Link to={'https//googlegrive.com'} className="flex items-center  text-muted-foreground p-2 font-semibold text-md hover:text-orange-400"><Award size={16} />Credentials</Link>
          </div>

          <div className="flex items-center gap-5">
            <h3 className="uppercase font-semibold lg:text-sm text-xs text-muted-foreground">Verified Profile:</h3>
            <Link to={"github"} className="flex items-center gap-1 text-muted-foreground hover:text-orange-400"><FaGithub size={18} />Github</Link>
            <Link to={"github"} className="flex items-center gap-1 text-muted-foreground hover:text-orange-400"><FaLinkedin size={18} />LinkedIn</Link>
          </div>

        </div>
      </div>


    </section>
  )
}

export default Hero
