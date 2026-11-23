import { CoursesContent, CoursesList } from "@/data/curriculum/data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Bolt, Notebook } from "lucide-react"
import { SidebarSeparator } from "../ui/sidebar"

const ContentDisplay = () => {
  return (
    <div className="w-full px-5 lg:px-0 lg:w-300 mx-auto flex justify-center">
      <Tabs defaultValue="html" className="w-full flex flex-wrap justify-center items-center">

        <TabsList className="bg-transparent!">
          <div className="lg:hidden text-sm flex items-center text-white gap-2 bg-blue-800 p-2 rounded-md shadow font-semibold"><Notebook size={20} /> View Course List</div>
          <div className="hidden lg:flex justify-center gap-3">
            {
              CoursesList.map((course, index) => (
                <TabsTrigger key={index} value={course.tab} className={"cursor-pointer bg-blue-900 text-white! px-5"}>{course.title}</TabsTrigger>
              ))
            }
          </div>

        </TabsList>

        <div className={"w-full mt-5"}>
          {
            CoursesContent.map((course, index) => (
              <TabsContent key={index} value={course.tab}>
                <Card className={"bg-transparent!"}>
                  <CardHeader className={"flex flex-col gap-2 items-start"}>
                    <div className={"flex mb-3 gap-2 items-start"}>
                      {/* <Bolt size={18} className="text-blue-900" /> */}
                      <div>
                        <CardTitle className={"flex items-center gap-2"}>
                          {course.title}</CardTitle>
                        <CardDescription>
                          {course.desc}
                        </CardDescription>
                      </div>
                    </div>

                    <SidebarSeparator />
                  </CardHeader>
                  <CardContent >
                    <h2 className="text-md text-semibold space-y-0.5">Course Modules</h2>
                    <div className=" grid lg:grid-cols-3 md:grid-cols-2 gap-5">
                      {course.modules.map((module, index) => (
                        <div key={index} >
                          {module.length === 0 ? <p>No data</p>
                            :
                            <Card key={index} className={"bg-transparent rounded-sm"}>
                              <CardHeader>
                                <CardTitle>{module.title}</CardTitle>
                                <CardDescription>{module.description}</CardDescription>
                              </CardHeader>
                            </Card>
                          }

                        </div>
                      ))}
                    </div>

                  </CardContent>
                </Card>
              </TabsContent>
            ))
          }
        </div>


      </Tabs>
    </div>
  )
}

export default ContentDisplay
