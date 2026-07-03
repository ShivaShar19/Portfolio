import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";

import JobPortal from "./pages/project-details/JobPortal";
import Ecommerce from "./pages/project-details/Ecommerce";
import ExpenseTracker from "./pages/project-details/ExpenseTracker";
// import CollegeManagement from "./pages/project-details/CollegeManagement";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/projects/job-portal" element={<JobPortal />} />
        <Route path="/projects/ecommerce" element={<Ecommerce />} />
        {/* <Route path="/projects/college-management" element={<CollegeManagement />} /> */}
        <Route
          path="/projects/expense-tracker"
          element={<ExpenseTracker />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;