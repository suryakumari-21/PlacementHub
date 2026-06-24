import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";

import {
  FaCode,
  FaClipboardCheck,
  FaUserTie,
  FaBriefcase,
  FaFileAlt,
  FaRobot
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({});

  useEffect(() => {
  axios
    .get(
      `http://localhost:5000/api/dashboard?userId=${localStorage.getItem("userId")}`
    )
    .then((res) => {
      console.log(res.data);
      setStats(res.data);
    })
    .catch((err) => {
      console.log(err);
    });
}, []);

  return (
    <>
      <Sidebar />

      <div
        style={{
          minHeight: "100vh",
          background: "#f4f7fc",
          padding: "30px",
          marginLeft: "270px"
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "40px"
          }}
        >
          🚀 PlacementHub Dashboard
        </h1>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "25px",
            justifyContent: "center"
          }}
        >
          <Card
            icon={<FaCode size={30} />}
            title="DSA Problems"
            count={stats.dsa || 0}
            onClick={() => navigate("/dsa")}
          />

          <Card
            icon={<FaClipboardCheck size={30} />}
            title="OA Attempts"
            count={stats.oa || 0}
            onClick={() => navigate("/oa")}
          />

          <Card
            icon={<FaUserTie size={30} />}
            title="Interviews"
            count={stats.interviews || 0}
            onClick={() => navigate("/interview")}
          />

          <Card
            icon={<FaBriefcase size={30} />}
            title="Applications"
            count={stats.applications || 0}
            onClick={() => navigate("/applications")}
          />

          <Card
            icon={<FaFileAlt size={30} />}
            title="Resumes"
            count={stats.resumes || 0}
            onClick={() => navigate("/resumes")}
          />

          <Card
            icon={<FaRobot size={30} />}
            title="AI Coach"
            count="🤖"
            onClick={() => navigate("/ai-coach")}
          />
        </div>
      </div>
    </>
  );
}

function Card({
  icon,
  title,
  count,
  onClick
}) {
  return (
    <div
      onClick={onClick}
      style={{
        width: "220px",
        background: "white",
        borderRadius: "15px",
        padding: "25px",
        textAlign: "center",
        cursor: "pointer",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
      }}
    >
      <div
        style={{
          marginBottom: "15px"
        }}
      >
        {icon}
      </div>

      <h3>{title}</h3>

      <h1>{count}</h1>
    </div>
  );
}

export default Dashboard;