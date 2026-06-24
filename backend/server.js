console.log("MY SERVER FILE IS RUNNING");
const express = require("express");
const cors = require("cors");
const authRoutes = require("./src/routes/authRoutes");
const dbTest = require("./src/routes/dbTest");
const dsaRoutes = require("./src/routes/dsaRoutes");
const oaRoutes =require("./src/routes/oaRoutes");
const interviewRoutes =require("./src/routes/interviewRoutes");
const applicationRoutes =require("./src/routes/applicationRoutes");
const resumeRoutes =require("./src/routes/resumeRoutes");
const dashboardRoutes =require("./src/routes/dashboardRoutes");
const aiCoachRoutes =require("./src/routes/aiCoachRoutes");


require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/dbtest", dbTest);
app.use("/api/dsa", dsaRoutes);
app.use("/api/oa", oaRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/ai-coach", aiCoachRoutes);


app.get("/", (req, res) => {
  res.send("SURYA PLACEMENTHUB 999");
});
app.get("/surya-test", (req, res) => {
  res.send("SURYA TEST WORKING");
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});