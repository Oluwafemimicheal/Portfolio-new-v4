import { Route, Routes } from "react-router-dom"
import { LayoutLandingPage, Homepage, LayoutCurriculum, CurriculumPage, TaskPage, LayoutTask } from "./index"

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

    </div>
  )
}

export default App
