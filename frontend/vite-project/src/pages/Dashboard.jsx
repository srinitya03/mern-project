import { useEffect, useState } from "react";

function Dashboard() {
  const [examCount, setExamCount] = useState(0);
  const [jobCount, setJobCount] = useState(0);
  const [resultCount, setResultCount] = useState(0);
  const [applicationCount, setApplicationCount] = useState(0);

  const loadData = async () => {
    try {
      const exams = await fetch("http://localhost:5000/api/exams").then((r) =>
        r.json()
      );

      const jobs = await fetch("http://localhost:5000/api/jobs").then((r) =>
        r.json()
      );

      const results = await fetch("http://localhost:5000/api/results").then(
        (r) => r.json()
      );

      const apps = await fetch(
        "http://localhost:5000/api/applications"
      ).then((r) => r.json());

      setExamCount(Array.isArray(exams) ? exams.length : 0);
      setJobCount(Array.isArray(jobs) ? jobs.length : 0);
      setResultCount(Array.isArray(results) ? results.length : 0);
      setApplicationCount(Array.isArray(apps) ? apps.length : 0);
    } catch (err) {
      console.log("Dashboard error:", err);
    }
  };

  useEffect(() => {
    loadData();

    const interval = setInterval(() => {
      loadData();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h2>Dashboard 📊</h2>

      <div className="dashboard">
        <div className="dashboard-box">
          <h3>{examCount}</h3>
          <p>Exams</p>
        </div>

        <div className="dashboard-box">
          <h3>{jobCount}</h3>
          <p>Jobs</p>
        </div>

        <div className="dashboard-box">
          <h3>{resultCount}</h3>
          <p>Results</p>
        </div>

        <div className="dashboard-box">
          <h3>{applicationCount}</h3>
          <p>Applications</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;