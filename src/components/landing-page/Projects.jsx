import { Grid2X2, List, Search, Wifi } from "lucide-react";
import { GrSystem } from "react-icons/gr";
import Heading from "../common/heading";
import ProjectCard from "../common/ProjectCard";
import { useState } from "react";
import { VscLayers } from "react-icons/vsc";
import project1 from "../../assets/image.png"
import project2 from "../../assets/Screenshot 2026-12-06 153733.png"
import { cn } from "cn";

const projectData = [
  {
    projectName: "Instructor Hub",
    desc: "Developed a full-stack SaaS platform for freelancers to manage clients, track projects, and monitor revenue. Built with React and Node.js, featuring secure email verification, dynamic data visualization, and automated workflows",
    image: project1,
    projectType: "Frontend Architecture",
    priorityLevel: "1",
    category: "frontend",
    liveLink: "https://instructorhub.netlify.app/",
    githubRepositoryLink: "https://github.com/Oluwafemimicheal/instructor-hub",
    interfaceClient: ["React", "Tailwind", "Shacn UI", "Zustand"],
    apiServices: [],
    dataInfrastructure: []
  },
  {
    projectName: "NextAcademy",
    desc: "Developed a full-stack SaaS platform for freelancers to manage clients, track projects, and monitor revenue. Built with React and Node.js, featuring secure email verification, dynamic data visualization, and automated workflows",
    image: "",
    projectType: "Frontend Architecture",
    priorityLevel: "2",
    category: "backend",
    liveLink: "",
    githubRepositoryLink: "",
    interfaceClient: ["React", "TypeScript", "Tailwind", "Tanstack"],
    apiServices: ["Node.js", "Nest.js"],
    dataInfrastructure: ["PostgresSQL", "Redis"]
  },
  {
    projectName: "Ella Oil & Nut (E-commerce)",
    desc: "Developed a full-stack SaaS platform for freelancers to manage clients, track projects, and monitor revenue. Built with React and Node.js, featuring secure email verification, dynamic data visualization, and automated workflows",
    image: project2,
    projectType: "Frontend Architecture",
    priorityLevel: "3",
    category: "frontend",
    liveLink: "https://ellanutsandoil.com",
    githubRepositoryLink: "",
    interfaceClient: ["Wordpress", "CSS3", "HTML3"],
    apiServices: ["PHP"],
    dataInfrastructure: ["MySQL", "Hostinger"]
  }
]


const Projects = () => {
  const [category, setCategory] = useState("all")
  const [displayMode, setDisplayMode] = useState(false)

  const projects = category === "all" ? projectData : projectData.filter((data) => data.category === category)
  const backend = projectData.filter((data) => data.category === "backend")
  const frontend = projectData.filter((data) => data.category === "frontend")

  return (
    <section className="py-20 space-y-10 lg:w-300 w-full px-5 lg:px-0 mx-auto" id="projects">

      {/* Heading  */}
      <Heading
        topText={"SYSTEMS & ARCHITECTURE PRODUCTION PLATFORMS"}
        sectionText={"Featured Full-Stack Developed Systems"}
        desc={"Production ready web applications, low-latency messaging platforms, and distributed microservices managed live through my administrative control plane."}
      />

      {/* project summary plane */}
      <div className="lg:w-260 w-full mx-auto hidden lg:flex justify-between items-center border p-3 border-orange-500/20 bg-orange-500/10 backdrop-blur-xs rounded-lg text-muted-foreground">

        <div className="flex items-center text-xs gap-5">
          <div className="flex items-center gap-1"><div className="w-2.5 h-2.5 bg-green-500 animate-pulse rounded-full"></div>Control Plane: Active Sync</div>
          <span className="flex items-center gap-1"><GrSystem size={14} /> Total System: {projectData.length}</span>
          <span className="flex items-center gap-1"><Wifi size={14} /> Live Developments: {projectData.length} </span>
        </div>

        <div>
          <p className="text-xs">View Mode: <span>{!displayMode ? "Dual Mode" : "Grid Mode"}</span></p>
        </div>
      </div>

      {/* project selection */}
      <div className="flex lg:flex-row flex-col justify-between items-center gap-5">

        <div className="lg:w-max w-full flex justify-between items-center gap-1 border p-1.5 border-orange-500/20 bg-orange-500/10 backdrop-blur-xs rounded-lg">

          <button onClick={() => setCategory("all")} className={`${category === "all" ? "bg-orange-500" : "bg-transparent"} text-xs w-max hover:bg-orange-500/40 p-1.5 lg:px-3 px-5 rounded-sm transition cursor-pointer`}>
            All <span className=" px-1 rounded-full bg-orange-500/20 text-xs">{projectData.length}</span>
          </button>

          <button onClick={() => setCategory("frontend")} className={`${category === "frontend" ? "bg-orange-500" : "bg-transparent"} text-xs w-max hover:bg-orange-500/40 p-1.5 lg:px-3 px-5 rounded-sm transition cursor-pointer`}>
            Frontend <span className=" px-1 rounded-full bg-orange-500/20 text-xs">{frontend.length}</span>
          </button>

          <button onClick={() => setCategory("backend")} className={`${category === "backend" ? "bg-orange-500" : "bg-transparent"} text-xs w-max hover:bg-orange-500/40 p-1.5 lg:px-3 px-5 rounded-sm transition cursor-pointer`}>
            Backend <span className=" px-1 rounded-full bg-orange-500/20 text-xs">{backend.length}</span>
          </button>

        </div>

        <div className="hidden lg:flex items-center gap-3 lg:w-auto w-full ">
          <div className="lg:w-auto w-full">
            <div className="flex items-center gap-2 border p-2 border-orange-500/20 bg-orange-500/10 backdrop-blur-xs rounded-lg">
              <Search size={14} className="text-muted-foreground" />
              <input type="search" placeholder="filter by tech (e.g, React, Node.js)" className="w-full lg:w-59 text-sm outline-none " />
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-1 border p-1 border-orange-500/20 bg-orange-500/10 backdrop-blur-xs rounded-lg">
            <button onClick={() => setDisplayMode(false)} className={cn(!displayMode && "bg-orange-500", "hover:bg-orange-500/30 p-1.5 rounded-sm cursor-pointer")}><List size={16} /></button>
            <button onClick={() => setDisplayMode(true)} className={cn(displayMode && "bg-orange-500", "hover:bg-orange-500/30 p-1.5 rounded-sm cursor-pointer")}><Grid2X2 size={16} /></button>
          </div>
        </div>

      </div>

      {/* Project view */}
      <div>
        <div>
          {
            projects.length === 0 ?
              <div className="w-full flex flex-col h-80 justify-center items-center bg-orange-500/10 border-orange-500/30 backdrop-blur-xs rounded-2xl border-2 border-dotted">
                <div className="flex flex-col h-80 justify-center items-center lg:p-0 p-10 gap-2 w-80  mx-auto text-center">
                  <VscLayers size={50} className="text-muted-foreground " />
                  <h4 className="text-md font-semibold">No systems matching category “All”</h4>
                  <p className="text-xs text-muted-foreground">Try adjusting your search query or switch categories to explore other production systems.</p>
                </div>
              </div>
              :
              <div className={cn(displayMode ? "grid grid-cols-3 gap-5" : "space-y-5")}>
                {
                  projects.map((data, index) => (
                    <ProjectCard key={index} project={data} mode={displayMode} />
                  ))
                }
              </div>
          }
        </div>
      </div>

    </section>

  )
}

export default Projects;