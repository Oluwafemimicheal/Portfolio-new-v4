import { Code2 } from "lucide-react"
import { Button } from "../ui/button"
import { CoursesList } from "@/data/curriculum/data"

const Heading = () => {
  return (
    <header className="py-5">
      <nav className="w-200 mx-auto flex flex-col justify-center gap-2">
        <span className="flex justify-center items-center gap-2 border rounded-sm p-2 font-bold">
          <Code2 />
          <h1 className="text-2xl">Full Stack Web Development Curriculum</h1>
        </span>

        <p className="text-center text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus tempore dicta incidunt ipsam porro? Veritatis assumenda quam dignissimos voluptas unde consequatur</p>

        
      </nav>

    </header>
  )
}

export default Heading
