import { Code2 } from "lucide-react"
import { Button } from "../ui/button"
import { CoursesList } from "@/data/curriculum/data"

const Heading = () => {
  return (
    <header className="py-5">
      <nav className="px-5 lg:px-0 lg:w-200 mx-auto flex flex-col justify-center gap-2">
        <span className="flex justify-center items-center gap-2 border rounded-sm p-2 font-bold">
          <Code2 />
          <h1 className="lg:text-2xl">Full Stack Web Development Curriculum</h1>
        </span>

        <p className="text-sm lg:text-md text-center text-muted-foreground">Understanding the act of web development which leads to building a scalable robust website and web application for industrial based and real world experience.</p>

        
      </nav>

    </header>
  )
}

export default Heading
