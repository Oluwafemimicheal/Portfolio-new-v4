import { Bar, BarChart, CartesianGrid, XAxis, PieChart, Pie, YAxis, Cell} from "recharts"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent} from "@/components/ui/chart"
import { chartData, chartDataPie } from "@/data/lms/data"
import { Button } from "@/components/ui/button"

const chartConfig = {
  students: {
    label: "Student",
    color: "#2563eb",
  },
  "newly-student": {
    label: "Newly-student",
    color: "#60a5fa",
  },
}


const chartConfigPie = {
  instructors: {
    label: "Instructor",
    color: "#2563eb",
  },
  courses: {
    label: "Existing Students",
    color: "#40f708",
  },
  Departments: {
    label: "Departments",
    color: "#60a5fa",
  },
};



const Activity = () => {
  return (
    <section className="grid lg:grid-cols-7 gap-5 items-start">
      <div className="lg:col-span-4 border rounded-sm p-3 space-y-5 overflow-hidden">
      <div className="flex justify-between">
          <p className="text-muted-foreground text-xs">Activity</p>
        <Button variant="outline" size="xs" className={"cursor-pointer"}>Student details</Button>
      </div>
        <ChartContainer config={chartConfig} className="h-80 w-full">
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={2}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <ChartTooltip content={<ChartTooltipContent className={"w-40"}/>} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="students" fill="var(--color-students)" radius={4} />
          <Bar dataKey="newly-student" fill="var(--color-newly-student)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>


      <div className="lg:col-span-3 border rounded-sm p-3 cursor-pointer">
        <div className="flex justify-between">
          <p className="text-muted-foreground text-xs">Activity</p>
          <Button variant="outline" size="xs" className={"cursor-pointer"}>Instructor</Button>
        </div>
        <ChartContainer config={chartConfigPie} className="min-h-50 w-full">
          <CartesianGrid vertical={false} />
          <PieChart accessibilityLayer>
            <Pie
              data={chartDataPie}
              dataKey="students"
              cx="50%"
              cy="50%"
              outerRadius={80}
              strokeWidth={2}
            >
              {chartDataPie.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                />
              ))}
            </Pie>

            <ChartTooltip
              content={<ChartTooltipContent className="w-40" />}
            />
            <ChartTooltip content={<ChartTooltipContent className={"w-40"} />} />
            
          </PieChart>
        </ChartContainer>
    </div>

    </section>
  )
}

export default Activity
