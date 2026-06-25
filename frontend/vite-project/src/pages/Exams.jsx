import { useEffect, useState } from "react";

function Exams() {
  const [exams, setExams] = useState([]);
  const [results, setResults] = useState([]);
  const [selectedExam, setSelectedExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    const res = await fetch("http://localhost:5000/api/exams");
    const data = await res.json();
    setExams(data);
  };

  const fetchResults = async () => {
    const res = await fetch("http://localhost:5000/api/results");
    const data = await res.json();
    setResults(data);
    setShowResults(true);
  };

  const deleteExam = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this exam?"
    );

    if (!confirmDelete) return;

    await fetch(`http://localhost:5000/api/exams/${id}`, {
      method: "DELETE",
    });

    alert("Exam Deleted Successfully 🗑️");

    fetchExams();
  };

  const handleOptionChange = (questionIndex, option) => {
    setAnswers({
      ...answers,
      [questionIndex]: option,
    });
  };

  const submitExam = async () => {
    let marks = 0;

    selectedExam.questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        marks++;
      }
    });

    setScore(marks);

    await fetch("http://localhost:5000/api/results/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentName: "nitya",
        examTitle: selectedExam.title,
        score: marks,
        totalQuestions: selectedExam.questions.length,
      }),
    });
  };

  if (showResults) {
    return (
      <div>
        <h1>Results 📊</h1>

        <button onClick={() => setShowResults(false)}>
          Back to Exams
        </button>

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

  if (selectedExam) {
    return (
      <div>
        <h1>{selectedExam.title}</h1>

        {selectedExam.questions.map((q, index) => (
          <div key={index}>
            <h3>
              Q{index + 1}. {q.question}
            </h3>

            {q.options.map((option, i) => (
              <div key={i}>
                <label>
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={option}
                    onChange={() =>
                      handleOptionChange(index, option)
                    }
                  />
                  {option}
                </label>
              </div>
            ))}
          </div>
        ))}

        <button onClick={submitExam}>
          Submit Exam
        </button>

        <button
          style={{ marginLeft: "10px" }}
          onClick={fetchResults}
        >
          View Results
        </button>

        {score !== null && (
          <h2>
            Your Score: {score} / {selectedExam.questions.length}
          </h2>
        )}
      </div>
    );
  }

  return (
    <div>
      <h1>Online Exam Portal 🚀</h1>

      <button onClick={fetchResults}>
        View Results
      </button>

      <br />
      <br />

      {exams.map((exam) => (
        <div
          key={exam._id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h2>{exam.title}</h2>

          <p>Questions: {exam.questions.length}</p>

          <button
            onClick={() => {
              setSelectedExam(exam);
              setScore(null);
              setAnswers({});
            }}
          >
            Start Exam
          </button>

          <button
            style={{ marginLeft: "10px" }}
            onClick={() => deleteExam(exam._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Exams;