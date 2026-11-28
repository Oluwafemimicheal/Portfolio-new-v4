import { Database, List, Server } from "lucide-react"
import Heading from "../common/heading"
import { FaTools } from "react-icons/fa"
import { TechCard } from "../common/Card"

const techData = [
  {
    icon: <List/>,
    title: "Frontend Architecture",
    desc: "Component design, reactive state, responsive UX"
  },
  {
    icon: <Server/>,
    title: "Backend & API Systems",
    desc: "REST APIs, real-time messaging, auth & security"
  },
  {
    icon: <Database/>,
    title: "Data Persistence & Storage",
    desc: "Relational SQL, document databases, caching & ORMs"
  },
  {
    icon: <FaTools/>,
    title: "DevOps & Workflow Tooling",
    desc: "Containerization, CI/CD, Git workflows & environments"
  },
]

const Skills = () => {
  return (
    <section className="space-y-10 lg:py-20 py-10 lg:w-280 lg:px-0 px-5 mx-auto">
      <Heading topText={"Technical Stack & Competencies"} sectionText={"Technologies I Build Production Software With"} desc={"Comprehensive full-stack engineering toolkit honed across real-time applications, commercial platforms, and scalable web architectures."} />


      <div className="grid lg:grid-cols-2 lg:gap-10 gap-5">
        {
          techData.map((data, index)=> (
            <TechCard key={index} data={data}/>
          ))
        }
      </div>
    </section>
  )
}

export default Skills
