import { useEffect, useState } from "react";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const res = await fetch("http://localhost:5000/api/jobs");
    const data = await res.json();
    setJobs(data);
  };

  const applyJob = async (job) => {
    await fetch("http://localhost:5000/api/applications/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentName: "nitya",
        companyName: job.companyName,
        role: job.role,
      }),
    });

    alert("Application Submitted Successfully 🚀");
  };

  const deleteJob = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    await fetch(`http://localhost:5000/api/jobs/${id}`, {
      method: "DELETE",
    });

    alert("Job Deleted Successfully 🗑️");

    fetchJobs();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Placement Portal 💼</h1>

      {jobs.map((job) => (
        <div
          key={job._id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h2>{job.companyName}</h2>

          <p>Role: {job.role}</p>
          <p>Package: {job.package}</p>
          <p>Location: {job.location}</p>
          <p>Eligibility: {job.eligibility}</p>

          <button onClick={() => applyJob(job)}>
            Apply
          </button>

          <button
            style={{ marginLeft: "10px" }}
            onClick={() => deleteJob(job._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Jobs;