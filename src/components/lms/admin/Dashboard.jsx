import { Card, CardContent, CardHeader } from "@/components/ui/card"
import Heading from "../common/heading"
import { Notebook, User, User2Icon, UserCheck2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Activity from "../common/activity"

const statData = [
  {
    icon: <User />,
    title: "Users",
    desc: "Total users"
  },
  {
    icon: <User2Icon />,
    title: "Instructors",
    desc: "Total instructors"
  },
  {
    icon: <Notebook />,
    title: "Courses",
    desc: "Total courses"
  },
  {
    icon: <UserCheck2 />,
    title: "Students",
    desc: "Total student"
  },

]

const Dashboard = () => {
  return (
    <div className="w-full space-y-5">
      <Heading title="Dashboard" />

      <div className="grid lg:grid-cols-4 gap-5">
        {statData.map((data, index) => (
          <Card key={index} className={"bg-transparent!"}>
            <CardHeader>
              {data.icon}
            </CardHeader>
            <CardContent>
              <Badge>{data.desc}</Badge>
              <h3>{data.title}</h3>
            </CardContent>
           
          </Card>
        ))}
      </div>

      <Activity/>
    </div>
  )
}

export default Dashboard
