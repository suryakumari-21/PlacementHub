import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function OA() {
  const [oas, setOAs] = useState([]);

  const [company, setCompany] = useState("");
  const [score, setScore] = useState("");
  const [status, setStatus] = useState("");
  const [oaDate, setOaDate] = useState("");

  const fetchOAs = () => {
    axios
      .get(
      `http://localhost:5000/api/oa?userId=${localStorage.getItem("userId")}`
      )
      .then((res) => {
        setOAs(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchOAs();
  }, []);

  const addOA = () => {
    if (!company || !score || !status || !oaDate) {
      alert("Please fill all fields");
      return;
    }

    axios
      .post("http://localhost:5000/api/oa", {
        user_id: localStorage.getItem("userId"),
        company,
        score,
        status,
        oa_date: oaDate,
      })
      .then(() => {
        setCompany("");
        setScore("");
        setStatus("");
        setOaDate("");

        fetchOAs();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const deleteOA = (id) => {
    axios
      .delete(`http://localhost:5000/api/oa/${id}`)
      .then(() => {
        fetchOAs();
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
        <h1>📝 OA Tracker</h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
            marginBottom: "30px"
          }}
        >
          <div style={statsCard}>
            <h3>Total OA</h3>
            <h1>{oas.length}</h1>
          </div>

          <div style={statsCard}>
            <h3>Completed</h3>
            <h1>
              {
                oas.filter(
                  (o) =>
                    o.status &&
                    o.status.toLowerCase() ===
                      "completed"
                ).length
              }
            </h1>
          </div>

          <div style={statsCard}>
            <h3>Average Score</h3>
            <h1>
              {
                oas.length
                  ? Math.round(
                      oas.reduce(
                        (sum, o) =>
                          sum + Number(o.score),
                        0
                      ) / oas.length
                    )
                  : 0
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
          <h2>Add OA</h2>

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
            placeholder="Score"
            value={score}
            onChange={(e) =>
              setScore(e.target.value)
            }
          />

          <br />
          <br />

          <input
            style={inputStyle}
            placeholder="Status"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          />

          <br />
          <br />

          <input
            style={inputStyle}
            type="date"
            value={oaDate}
            onChange={(e) =>
              setOaDate(e.target.value)
            }
          />

          <br />
          <br />

          <button
            style={addButtonStyle}
            onClick={addOA}
          >
            Add OA
          </button>
        </div>

        <div style={{ marginTop: "30px" }}>
          <h2>
            OA Attempts ({oas.length})
          </h2>

          {oas.map((oa) => (
            <div
              key={oa.id}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "15px",
                marginBottom: "15px",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.1)"
              }}
            >
              <h3>{oa.company}</h3>

              <p>
                <strong>Score:</strong>{" "}
                {oa.score}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    padding: "5px 10px",
                    borderRadius: "10px",
                    background:
                      oa.status.toLowerCase() ===
                      "completed"
                        ? "#d4edda"
                        : "#fff3cd"
                  }}
                >
                  {oa.status}
                </span>
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(
                  oa.oa_date
                ).toLocaleDateString()}
              </p>

              <button
                onClick={() =>
                  deleteOA(oa.id)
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

export default OA;