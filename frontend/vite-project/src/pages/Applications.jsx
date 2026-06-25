import { useEffect, useState } from "react";

function Applications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    const res = await fetch(
      "http://localhost:5000/api/applications"
    );

    const data = await res.json();
    setApplications(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Applications 📄</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Student</th>
            <th>Company</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td>{app.studentName}</td>
              <td>{app.companyName}</td>
              <td>{app.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Applications;