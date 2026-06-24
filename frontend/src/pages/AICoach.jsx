import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function AICoach() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(
      `http://localhost:5000/api/ai-coach?userId=${localStorage.getItem("userId")}`
      )
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  if (!data) {
    return (
      <>
        <Sidebar />
        <div
          style={{
            marginLeft: "270px",
            padding: "30px"
          }}
        >
          <h2>Loading...</h2>
        </div>
      </>
    );
  }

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
        <h1>🤖 Placement Mentor Agent</h1>

        {/* Top Stats */}

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginTop: "20px",
            marginBottom: "30px"
          }}
        >
          <div style={statsCard}>
            <h3>Readiness</h3>
            <h1>{data.readiness}%</h1>
          </div>

          <div style={statsCard}>
            <h3>Target Role</h3>
            <h2>{data.targetRole}</h2>
          </div>

        </div>

        {/* Focus Areas */}

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.1)",
            marginBottom: "25px"
          }}
        >
          <h2>🎯 Focus Areas</h2>

          <ul>
            {data.focusAreas.map(
              (item, index) => (
                <li
                  key={index}
                  style={{
                    marginBottom: "10px",
                    fontSize: "16px"
                  }}
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* Weekly Plan */}

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.1)"
          }}
        >
          <h2>📅 7-Day Plan</h2>

          <ol>
            {data.plan.map(
              (day, index) => (
                <li
                  key={index}
                  style={{
                    marginBottom: "12px",
                    fontSize: "16px"
                  }}
                >
                  Day {index + 1} → {day}
                </li>
              )
            )}
          </ol>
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

export default AICoach;