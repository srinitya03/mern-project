import { useState } from "react";

function AddJob() {
  const [formData, setFormData] = useState({
    companyName: "",
    role: "",
    package: "",
    location: "",
    eligibility: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addJob = async (e) => {
    e.preventDefault();

    const res = await fetch(
      "http://localhost:5000/api/jobs/add",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    const data = await res.json();

    alert(data.message);

    setFormData({
      companyName: "",
      role: "",
      package: "",
      location: "",
      eligibility: "",
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Add Job 💼</h1>

      <form onSubmit={addJob}>
        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={formData.companyName}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="package"
          placeholder="Package"
          value={formData.package}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="eligibility"
          placeholder="Eligibility"
          value={formData.eligibility}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Add Job
        </button>
      </form>
    </div>
  );
}

export default AddJob;