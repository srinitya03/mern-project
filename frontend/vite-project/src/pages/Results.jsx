import { useEffect, useState } from "react";

function Results() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    const res = await fetch("http://localhost:5000/api/results");
    const data = await res.json();
    setResults(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Results 📊</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Student</th>
            <th>Exam</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {results.map((result) => (
            <tr key={result._id}>
              <td>{result.studentName}</td>
              <td>{result.examTitle}</td>
              <td>
                {result.score}/{result.totalQuestions}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Results;