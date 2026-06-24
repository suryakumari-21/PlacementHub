import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function Interview() {
  const [interviews, setInterviews] = useState([]);

  const [company, setCompany] = useState("");
  const [roundName, setRoundName] = useState("");
  const [result, setResult] = useState("");
  const [interviewDate, setInterviewDate] = useState("");

  const fetchInterviews = () => {
    axios
      .get(
      `http://localhost:5000/api/interview?userId=${localStorage.getItem("userId")}`
      )
      .then((res) => {
        setInterviews(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  const addInterview = () => {
    if (
      !company ||
      !roundName ||
      !result ||
      !interviewDate
    ) {
      alert("Please fill all fields");
      return;
    }

    axios
      .post("http://localhost:5000/api/interview", {
        user_id: localStorage.getItem("userId"),
        company,
        round_name: roundName,
        interview_date: interviewDate,
        result,
      })
      .then(() => {
        setCompany("");
        setRoundName("");
        setResult("");
        setInterviewDate("");

        fetchInterviews();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const deleteInterview = (id) => {
    axios
      .delete(`http://localhost:5000/api/interview/${id}`)
      .then(() => {
        fetchInterviews();
      })
      .catch((err) => {
        console.log(err);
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
        <h1>🎤 Interview Tracker</h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
            marginBottom: "30px"
          }}
        >
          <div style={statsCard}>
            <h3>Total Interviews</h3>
            <h1>{interviews.length}</h1>
          </div>

          <div style={statsCard}>
            <h3>Selected</h3>
            <h1>
              {
                interviews.filter(
                  (i) =>
                    i.result &&
                    i.result.toLowerCase() ===
                      "selected"
                ).length
              }
            </h1>
          </div>

          <div style={statsCard}>
            <h3>Rejected</h3>
            <h1>
              {
                interviews.filter(
                  (i) =>
                    i.result &&
                    i.result.toLowerCase() ===
                      "rejected"
                ).length
              }
            </h1>
          </div>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.1)",
            maxWidth: "450px"
          }}
        >
          <h2>Add Interview</h2>

          <input
            style={inputStyle}
            placeholder="Company"
            value={company}
            onChange={(e) =>
              setCompany(e.target.value)
            }
          />

          <br />
          <br />

          <input
            style={inputStyle}
            placeholder="Round Name"
            value={roundName}
            onChange={(e) =>
              setRoundName(e.target.value)
            }
          />

          <br />
          <br />

          <input
            style={inputStyle}
            placeholder="Result"
            value={result}
            onChange={(e) =>
              setResult(e.target.value)
            }
          />

          <br />
          <br />

          <input
            style={inputStyle}
            type="date"
            value={interviewDate}
            onChange={(e) =>
              setInterviewDate(
                e.target.value
              )
            }
          />

          <br />
          <br />

          <button
            style={addButtonStyle}
            onClick={addInterview}
          >
            Add Interview
          </button>
        </div>

        <div style={{ marginTop: "30px" }}>
          <h2>
            Interview History (
            {interviews.length})
          </h2>

          {interviews.map((item) => (
            <div
              key={item.id}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "15px",
                marginBottom: "15px",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.1)"
              }}
            >
              <h3>{item.company}</h3>

              <p>
                <strong>Round:</strong>{" "}
                {item.round_name}
              </p>

              <p>
                <strong>Result:</strong>{" "}
                <span
                  style={{
                    padding: "5px 10px",
                    borderRadius: "10px",
                    background:
                      item.result &&
                      item.result.toLowerCase() ===
                        "selected"
                        ? "#d4edda"
                        : "#f8d7da"
                  }}
                >
                  {item.result}
                </span>
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(
                  item.interview_date
                ).toLocaleDateString()}
              </p>

              <button
                onClick={() =>
                  deleteInterview(item.id)
                }
                style={{
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "8px",
                  cursor: "pointer"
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
  boxSizing: "border-box"
};

const addButtonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 24px",
  borderRadius: "8px",
  cursor: "pointer",
  width: "100%"
};

export default Interview;