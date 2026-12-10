import { Routes, Route } from "react-router";
import HomePage from "./pages/Homepage";
import StudentsPage from "./pages/StudentsPage";
import ViewStudentDetails from "./pages/ViewStudentDetails";

function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/students" element={<StudentsPage />} />
      <Route path="/students/:id" element={<ViewStudentDetails />} />
    </Routes>
  )
}

export default App;
