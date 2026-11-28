import { Database, List, Server } from "lucide-react"
import Heading from "../common/heading"
import { FaTools } from "react-icons/fa"
import { TechCard } from "../common/Card"
import { FaCss3, FaHtml5, FaJs, FaReact, FaTrailer } from "react-icons/fa6"
import { FcNext } from "react-icons/fc"

const techData = [
  {
    icon: <List/>,
    title: "Frontend Architecture",
    desc: "Component design, reactive state, responsive UX",
    stack: [
      {
        stackIcon: <FaJs />,
        stackName: "JavaScript"
      },
      {
        stackIcon: <FaReact />,
        stackName: "React"
      },
      {
        stackIcon: <FcNext />,
        stackName: "Next.js"
      },
      {
        stackIcon: <FaTrailer />,
        stackName: "Tailwind CSS"
      },
      {
        stackIcon: <FaHtml5 />,
        stackName: "HTML5/Semantic UI"
      },
      {
        stackIcon: <FaCss3 />,
        stackName: "CSS/SCSS"
      },
    ]
  },
  {
    icon: <Server/>,
    title: "Backend & API Systems",
    desc: "REST APIs, real-time messaging, auth & security",
    stack: [
      {
        stackIcon: <FaJs />,
        stackName: "Node.js"
      },
      {
        stackIcon: <FaReact />,
        stackName: "Nest.js"
      },
      {
        stackIcon: <FcNext />,
        stackName: "Express.js"
      },
      {
        stackIcon: <FaCss3 />,
        stackName: "RESTful APIs"
      },
      {
        stackIcon: <FaCss3 />,
        stackName: "JWT Auth & RBAC"
      },
    ]
  },
  {
    icon: <Database />,
    title: "Data Persistence & Storage",
    desc: "Relational SQL, document databases, caching & ORMs",
    stack: [
      {
        stackIcon: <FaJs />,
        stackName: "JavaScript"
      },
      {
        stackIcon: <FaReact />,
        stackName: "React"
      },
      {
        stackIcon: <FcNext />,
        stackName: "Next.js"
      },
      {
        stackIcon: <FaTrailer />,
        stackName: "Tailwind CSS"
      },
      {
        stackIcon: <FaHtml5 />,
        stackName: "HTML5/Semantic UI"
      },
      {
        stackIcon: <FaCss3 />,
        stackName: "CSS/SCSS"
      },
    ]
  },
  {
    icon: <FaTools/>,
    title: "DevOps & Workflow Tooling",
    desc: "Containerization, CI/CD, Git workflows & environments",
    stack: [
      {
        stackIcon: <FaJs />,
        stackName: "JavaScript"
      },
      {
        stackIcon: <FaReact />,
        stackName: "React"
      },
      {
        stackIcon: <FcNext />,
        stackName: "Next.js"
      },
      {
        stackIcon: <FaTrailer />,
        stackName: "Tailwind CSS"
      },
      {
        stackIcon: <FaHtml5 />,
        stackName: "HTML5/Semantic UI"
      },
      {
        stackIcon: <FaCss3 />,
        stackName: "CSS/SCSS"
      },
    ]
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
