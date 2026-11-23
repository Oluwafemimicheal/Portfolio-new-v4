import { Route, Routes } from "react-router-dom"
import { AdminDashboard, LayoutLandingPage, LayoutAdmin, Homepage, LayoutCurriculum, CurriculumPage, TaskPage, LayoutTask, Categories, Courses, Users, Reports, Certifications, EmailCenter } from "./index"
import { SidebarProvider } from "./components/ui/sidebar"

const App = () => {
  return (

    <div className="lg:overflow-x-hidden">

      {/* Landing-page */}
      <Routes>
        <Route element={<LayoutLandingPage />}>
          <Route index path="/" element={<Homepage />} />
        </Route>
      </Routes>

      {/* Curriculum */}
      <Routes>
        <Route element={<LayoutCurriculum />}>
          <Route index path="/curriculum" element={<CurriculumPage />} />
        </Route>
      </Routes>

      {/* Task */}
      <Routes>
        <Route element={<LayoutTask />}>
          <Route index path="/task" element={<TaskPage />} />
        </Route>
      </Routes>


      {/* AdminDashboard */}
      <SidebarProvider>
        <Routes>
          <Route element={<LayoutAdmin />}>
            <Route path="/dashboard" element={<AdminDashboard />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/users" element={<Users />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route path="/email-center" element={<EmailCenter />} />
          </Route>
        </Routes>
      </SidebarProvider>
    </div>
  )
}

export default App
