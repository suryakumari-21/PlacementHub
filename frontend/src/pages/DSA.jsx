import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function DSA() {
  const [problems, setProblems] = useState([]);

  const [problemName, setProblemName] = useState("");
  const [platform, setPlatform] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [status, setStatus] = useState("");
  const [topic, setTopic] = useState("");

  const fetchProblems = () => {
    axios
      .get(
      `http://localhost:5000/api/dsa?userId=${localStorage.getItem("userId")}`
        )
      .then((response) => {
        setProblems(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchProblems();
  }, []);

  const addProblem = () => {
    if (
      !problemName ||
      !platform ||
      !difficulty ||
      !status
    ) {
      alert("Please fill all fields");
      return;
    }

    axios
      .post("http://localhost:5000/api/dsa", {
        user_id: localStorage.getItem("userId"),
        problem_name: problemName,
        platform,
        difficulty,
        status,
        topic,
      })
      .then(() => {
        setProblemName("");
        setPlatform("");
        setDifficulty("");
        setStatus("");
        setTopic("");

        fetchProblems();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const deleteProblem = (id) => {
    axios
      .delete(`http://localhost:5000/api/dsa/${id}`)
      .then(() => {
        fetchProblems();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <Sidebar />

      <div
        style={{
          marginLeft: "270px",
          padding: "30px",
          background: "#f4f7fc",
          minHeight: "100vh"
        }}
      >
        <h1>💻 DSA Tracker</h1>
        <div
  style={{
    display: "flex",
    gap: "20px",
    marginTop: "20px",
    marginBottom: "30px"
  }}
>
  <div style={statsCard}>
    <h3>Total Problems</h3>
    <h1>{problems.length}</h1>
  </div>

  <div style={statsCard}>
    <h3>Solved</h3>
    <h1>
      {
        problems.filter(
          (p) =>
            p.status &&
            p.status.toLowerCase() ===
              "solved"
        ).length
      }
    </h1>
  </div>

  <div style={statsCard}>
    <h3>Topics Covered</h3>
    <h1>
      {
        new Set(
          problems.map(
            (p) => p.topic
          )
        ).size
      }
    </h1>
  </div>
</div>
        <div
          style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          marginTop: "20px",
          maxWidth: "450px"
          }}
      >
          <h2>Add Problem</h2>

          <input
            style={inputStyle}
            placeholder="Problem Name"
            value={problemName}
            onChange={(e) =>
              setProblemName(e.target.value)
            }
          />
          <br /><br />

          <input
            style={inputStyle}
            placeholder="Platform"
            value={platform}
            onChange={(e) =>
              setPlatform(e.target.value)
            }
          />
          <br /><br />

          <input
            style={inputStyle}
            placeholder="Difficulty"
            value={difficulty}
            onChange={(e) =>
              setDifficulty(e.target.value)
            }
          />
          <br /><br />

          <input
            style={inputStyle}
            placeholder="Status"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          />
          <br /><br />

          <input
            style={inputStyle}
            placeholder="Topic"
            value={topic}
            onChange={(e) =>
              setTopic(e.target.value)
            }
          />
          <br /><br />

          <button style={addButtonStyle}
           onClick={addProblem}>
            Add Problem
          </button>
        </div>

        <div
          style={{
            marginTop: "30px"
          }}
        >
          <h2>
            Problems ({problems.length})
          </h2>

          {problems.map((problem) => (
            <div
              key={problem.id}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "15px",
                marginBottom: "15px",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.1)"
              }}
            >
              <h3>
                {problem.problem_name}
              </h3>

              <p>
                <strong>Platform:</strong>{" "}
                {problem.platform}
              </p>

              <p>
  <strong>Difficulty:</strong>{" "}
  <span
    style={{
      padding: "5px 10px",
      borderRadius: "10px",
      background:
        problem.difficulty.toLowerCase() === "easy"
          ? "#d4edda"
          : problem.difficulty.toLowerCase() === "medium"
          ? "#fff3cd"
          : "#f8d7da"
    }}
  >
    {problem.difficulty}
  </span>
</p>

<p>
  <strong>Status:</strong>{" "}
  <span
    style={{
      padding: "5px 10px",
      borderRadius: "10px",
      background:
        problem.status.toLowerCase() === "solved"
          ? "#d4edda"
          : "#fff3cd"
    }}
  >
    {problem.status}
  </span>
</p>

              <p>
                <strong>Topic:</strong>{" "}
                {problem.topic}
              </p>

              <button
  onClick={() =>
    deleteProblem(problem.id)
  }
  style={{
    background: "#dc3545",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px"
  }}
>
  Delete
</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}


const statsCard = {
  background: "white",
  padding: "20px",
  borderRadius: "15px",
  minWidth: "180px",
  textAlign: "center",
  boxShadow:
    "0 4px 12px rgba(0,0,0,0.1)"
};
const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box"
};
const addButtonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 24px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  width: "100%"
};

export default DSA;