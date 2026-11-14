import { CoursesContent, CoursesList } from "@/data/curriculum/data"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { Button } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"

const ContentDisplay = () => {
  return (
    <div className="lg:w-300 mx-auto flex justify-center">
      <Tabs defaultValue="html" className="w-full flex flex-wrap justify-center items-center">

        <TabsList className="bg-transparent!">
          <div className="flex flex-wrap justify-center gap-3">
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
                  <CardHeader>
                    <CardTitle>{course.title}</CardTitle>
                    <CardDescription>
                      {course.desc}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    {course.modules[0]}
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
