import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function ResumeTracker() {
  const [resumes, setResumes] = useState([]);

  const [versionName, setVersionName] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  const fetchResumes = () => {
    axios
      .get(`http://localhost:5000/api/resumes?userId=${localStorage.getItem("userId")}`)
      .then((res) => {
        setResumes(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const addResume = () => {
    if (!versionName || !fileUrl) {
      alert("Please fill all fields");
      return;
    }

    axios
      .post("http://localhost:5000/api/resumes", {
        user_id: localStorage.getItem("userId"),
        version_name: versionName,
        file_url: fileUrl,
      })
      .then(() => {
        setVersionName("");
        setFileUrl("");
        fetchResumes();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const deleteResume = (id) => {
    axios
      .delete(`http://localhost:5000/api/resumes/${id}`)
      .then(() => {
        fetchResumes();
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
        <h1>📄 Resume Tracker</h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
            marginBottom: "30px"
          }}
        >
          <div style={statsCard}>
            <h3>Total Resumes</h3>
            <h1>{resumes.length}</h1>
          </div>

          <div style={statsCard}>
            <h3>Latest Version</h3>
            <h1>
              {resumes.length > 0
                ? resumes[resumes.length - 1].id
                : 0}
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
          <h2>Add Resume</h2>

          <input
            style={inputStyle}
            placeholder="Version Name"
            value={versionName}
            onChange={(e) =>
              setVersionName(e.target.value)
            }
          />

          <br />
          <br />

          <input
            style={inputStyle}
            placeholder="Resume URL"
            value={fileUrl}
            onChange={(e) =>
              setFileUrl(e.target.value)
            }
          />

          <br />
          <br />

          <button
            style={addButtonStyle}
            onClick={addResume}
          >
            Add Resume
          </button>
        </div>

        <div style={{ marginTop: "30px" }}>
          <h2>
            Resume Versions ({resumes.length})
          </h2>

          {resumes.map((resume) => (
            <div
              key={resume.id}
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
                {resume.version_name}
              </h3>

              <a
                href={resume.file_url}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#2563eb",
                  fontWeight: "bold"
                }}
              >
                Open Resume
              </a>

              <br />
              <br />

              <button
                onClick={() =>
                  deleteResume(resume.id)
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

export default ResumeTracker;