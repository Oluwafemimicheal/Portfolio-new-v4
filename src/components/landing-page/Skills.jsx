import { Database } from "lucide-react"
import Heading from "../common/heading"
import { TechCard } from "../common/Card"
import { FaJs, FaReact, FaTrailer } from "react-icons/fa6"
import { SiNextdotjs } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { TiHtml5 } from "react-icons/ti";
import { BsCss } from "react-icons/bs";
import { FaServer } from "react-icons/fa6";
import { FaNode } from "react-icons/fa";
import { SiNestjs } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { HiServer } from "react-icons/hi";
import { GrSettingsOption } from "react-icons/gr";
import { VscLayers } from "react-icons/vsc";
import { BiLogoPostgresql } from "react-icons/bi";
import { SiPrisma } from "react-icons/si";
import { SiMongodb } from "react-icons/si";
import { IoLogoFirebase } from "react-icons/io5";
import { SiCloudinary } from "react-icons/si";
import { SiRedis } from "react-icons/si";
import { useRef } from "react";
import { useScrollReveal } from "@/lib/reveal";

const techData = [
  {
    icon: <VscLayers size={24} />,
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
        stackIcon: <SiNextdotjs />,
        stackName: "Next.js"
      },
      {
        stackIcon: <RiTailwindCssFill />,
        stackName: "Tailwind CSS"
      },
      {
        stackIcon: <TiHtml5 className="lg:text-2xl" />,
        stackName: "HTML5/Semantic"
      },
      {
        stackIcon: <BsCss />,
        stackName: "CSS/SCSS"
      },
    ]
  },
  {
    icon: <FaServer />,
    title: "Backend & API Systems",
    desc: "REST APIs, real-time messaging, auth & security",
    stack: [
      {
        stackIcon: <FaNode size={24} />,
        stackName: "Node.js"
      },
      {
        stackIcon: <SiNestjs />,
        stackName: "Nest.js"
      },
      {
        stackIcon: <SiExpress />,
        stackName: "Express.js"
      },
      {
        stackIcon: <HiServer />,
        stackName: "RESTful APIs"
      },
      {
        stackIcon: <GrSettingsOption />,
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
        stackIcon: <BiLogoPostgresql />,
        stackName: "PostgresSQL"
      },
      {
        stackIcon: <SiPrisma />,
        stackName: "PrismaORM"
      },
      {
        stackIcon: <SiMongodb />,
        stackName: "MongoDB"
      },
      {
        stackIcon: <SiRedis />,
        stackName: "Redis"
      },
      {
        stackIcon: <IoLogoFirebase />,
        stackName: "Firebase Firestore"
      },
      {
        stackIcon: <SiCloudinary />,
        stackName: "Cloudinary CDN"
      },
    ]
  },
  // {
  //   icon: <FaTools/>,
  //   title: "DevOps & Workflow Tooling",
  //   desc: "Containerization, CI/CD, Git workflows & environments",
  //   stack: [
  //     {
  //       stackIcon: <FaJs />,
  //       stackName: "Docker"
  //     },
  //     {
  //       stackIcon: <FaReact />,
  //       stackName: "Git"
  //     },
  //     {
  //       stackIcon: <FcNext />,
  //       stackName: "Github Workflow"
  //     },
  //     {
  //       stackIcon: <FaTrailer />,
  //       stackName: "Vercel Deployments"
  //     },
  //     {
  //       stackIcon: <FaHtml5 />,
  //       stackName: "Render Cloud"
  //     },
  //     {
  //       stackIcon: <FaCss3 />,
  //       stackName: "Linux / Bash CLI"
  //     },
  //   ]
  // },
]

const Skills = () => {
  const ref = useRef(null);
  useScrollReveal(ref, { selector: ".card", interval: 120 });
  return (
    <section className="space-y-10 lg:py-20 py-10 lg:w-280 lg:px-0 px-5 mx-auto" id="skills">
      <Heading topText={"Technical Stack & Competencies"} sectionText={"Technologies I Build Production Software With"} desc={"Comprehensive full-stack engineering toolkit honed across real-time applications, commercial platforms, and scalable web architectures."} />


      <div className="grid lg:grid-cols-2 lg:gap-10 gap-5" ref={ref}>
        {
          techData.map((data, index)=> (
            <TechCard cardScroll="card" key={index} data={data} />
          ))
        }
      </div>
    </section>
  )
}

export default Skills
