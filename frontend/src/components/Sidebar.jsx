import { Link } from "react-router-dom";

function Sidebar() {

  const userName =
    localStorage.getItem("userName");

  const logout = () => {

    localStorage.clear();

    window.location.href = "/";
  };

  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#111827",
        color: "white",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}
    >
      <div>

        <h2>🚀 PlacementHub</h2>

        <div
          style={{
            background: "#1f2937",
            padding: "12px",
            borderRadius: "10px",
            marginTop: "20px",
            marginBottom: "30px"
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "14px",
              color: "#9ca3af"
            }}
          >
            Logged in as
          </p>

          <h3
            style={{
              marginTop: "5px"
            }}
          >
            👤 {userName}
          </h3>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}
        >
          <Link
            style={linkStyle}
            to="/dashboard"
          >
            🏠 Dashboard
          </Link>

          <Link
            style={linkStyle}
            to="/dsa"
          >
            💻 DSA Tracker
          </Link>

          <Link
            style={linkStyle}
            to="/oa"
          >
            📝 OA Tracker
          </Link>

          <Link
            style={linkStyle}
            to="/interview"
          >
            🎤 Interview Tracker
          </Link>

          <Link
            style={linkStyle}
            to="/applications"
          >
            📋 Applications
          </Link>

          <Link
            style={linkStyle}
            to="/resumes"
          >
            📄 Resume Tracker
          </Link>

          <Link
            style={linkStyle}
            to="/ai-coach"
          >
            🤖 AI Coach
          </Link>
        </div>

      </div>

      <button
        onClick={logout}
        style={{
          background: "#dc2626",
          color: "white",
          border: "none",
          padding: "12px",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "16px"
        }}
      >
        🚪 Logout
      </button>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px"
};

export default Sidebar;