import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import StudentForm from "./page/StudentForm";
import StudentPanel from "./page/StudentPanel";

function App() {
  return (
    <Router>
      <nav className="bg-black text-white p-4 flex justify-end gap-6">
        <Link to="/" className="hover:underline">Student Panel</Link>
        <Link to="/form" className="hover:underline">Student Form</Link>
      </nav>

      <Routes>
  <Route path="/" element={<StudentPanel />} />
  <Route path="/form" element={<StudentForm />} />
  <Route path="/form/:id" element={<StudentForm />} />
</Routes>

    </Router>
  );
}

export default App;
