import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function Applications() {
  const [applications, setApplications] = useState([]);

  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [appliedDate, setAppliedDate] = useState("");

  const fetchApplications = () => {
    axios
      .get(
      `http://localhost:5000/api/applications?userId=${localStorage.getItem("userId")}`
      )
      .then((res) => {
        setApplications(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const addApplication = () => {
    if (
      !companyName ||
      !role ||
      !status ||
      !appliedDate
    ) {
      alert("Please fill all fields");
      return;
    }

    axios
      .post("http://localhost:5000/api/applications", {
        user_id:localStorage.getItem("userId"),
        company_name: companyName,
        role,
        status,
        applied_date: appliedDate,
      })
      .then(() => {
        setCompanyName("");
        setRole("");
        setStatus("");
        setAppliedDate("");

        fetchApplications();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const deleteApplication = (id) => {
    axios
      .delete(`http://localhost:5000/api/applications/${id}`)
      .then(() => {
        fetchApplications();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const getStatusColor = (status) => {
    const s = status.toLowerCase();

    if (s === "selected") return "#d4edda";
    if (s === "rejected") return "#f8d7da";
    if (s === "interview scheduled") return "#ffe5b4";
    if (s === "oa cleared") return "#fff3cd";

    return "#dbeafe";
  };

  return (
    <>
      <Sidebar />

      <div
        style={{
          marginLeft: "270px",
          padding: "30px",
          background: "#f4f7fc",
          minHeight: "100vh",
        }}
      >
        <h1>📋 Applications Tracker</h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
            marginBottom: "30px",
          }}
        >
          <div style={statsCard}>
            <h3>Total Applications</h3>
            <h1>{applications.length}</h1>
          </div>

          <div style={statsCard}>
            <h3>Interview Scheduled</h3>
            <h1>
              {
                applications.filter(
                  (a) =>
                    a.status &&
                    a.status.toLowerCase() ===
                      "interview scheduled"
                ).length
              }
            </h1>
          </div>

          <div style={statsCard}>
            <h3>Selected</h3>
            <h1>
              {
                applications.filter(
                  (a) =>
                    a.status &&
                    a.status.toLowerCase() ===
                      "selected"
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
            maxWidth: "450px",
          }}
        >
          <h2>Add Application</h2>

          <input
            style={inputStyle}
            placeholder="Company Name"
            value={companyName}
            onChange={(e) =>
              setCompanyName(e.target.value)
            }
          />

          <br />
          <br />

          <input
            style={inputStyle}
            placeholder="Role"
            value={role}
            onChange={(e) =>
              setRole(e.target.value)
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
            value={appliedDate}
            onChange={(e) =>
              setAppliedDate(e.target.value)
            }
          />

          <br />
          <br />

          <button
            style={addButtonStyle}
            onClick={addApplication}
          >
            Add Application
          </button>
        </div>

        <div style={{ marginTop: "30px" }}>
          <h2>
            Applications (
            {applications.length})
          </h2>

          {applications.map((app) => (
            <div
              key={app.id}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "15px",
                marginBottom: "15px",
                boxShadow:
                  "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <h3>{app.company_name}</h3>

              <p>
                <strong>Role:</strong>{" "}
                {app.role}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    padding: "5px 10px",
                    borderRadius: "10px",
                    background:
                      getStatusColor(
                        app.status
                      ),
                  }}
                >
                  {app.status}
                </span>
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(
                  app.applied_date
                ).toLocaleDateString()}
              </p>

              <button
                onClick={() =>
                  deleteApplication(
                    app.id
                  )
                }
                style={{
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "8px",
                  cursor: "pointer",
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
    "0 4px 12px rgba(0,0,0,0.1)",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  fontSize: "14px",
  boxSizing: "border-box",
};

const addButtonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 24px",
  borderRadius: "8px",
  cursor: "pointer",
  width: "100%",
};

export default Applications;