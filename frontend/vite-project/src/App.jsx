import "./styles.css";
import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Exams from "./pages/Exams";
import Results from "./pages/Results";
import Jobs from "./pages/Jobs";
import Applications from "./pages/Applications";
import AddJob from "./pages/AddJob";
import AddExam from "./pages/AddExam";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Online Exam & Placement Portal 🚀</h1>

      <button onClick={() => setPage("dashboard")}>
        Dashboard
      </button>

      <button
        onClick={() => setPage("exams")}
        style={{ marginLeft: "10px" }}
      >
        Exams
      </button>

      <button
        onClick={() => setPage("results")}
        style={{ marginLeft: "10px" }}
      >
        Results
      </button>

      <button
        onClick={() => setPage("jobs")}
        style={{ marginLeft: "10px" }}
      >
        Jobs
      </button>

      <button
        onClick={() => setPage("applications")}
        style={{ marginLeft: "10px" }}
      >
        Applications
      </button>

      <button
        onClick={() => setPage("addjob")}
        style={{ marginLeft: "10px" }}
      >
        Add Job
      </button>

      <button
        onClick={() => setPage("addexam")}
        style={{ marginLeft: "10px" }}
      >
        Add Exam
      </button>

      <hr />

      {page === "dashboard" && <Dashboard />}
      {page === "exams" && <Exams />}
      {page === "results" && <Results />}
      {page === "jobs" && <Jobs />}
      {page === "applications" && <Applications />}
      {page === "addjob" && <AddJob />}
      {page === "addexam" && <AddExam />}
    </div>
  );
}

export default App;