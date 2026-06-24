const pool = require("../config/db");

const getAdvice = async (req, res) => {
  try {

    const userId = req.query.userId;

    const applicationResult = await pool.query(
      `
      SELECT role
      FROM applications
      WHERE user_id = $1
      `,
      [userId]
    );
    const dsaResult = await pool.query(
  `
  SELECT COUNT(*)
  FROM dsa_progress
  WHERE user_id = $1
  `,
  [userId]
);

const interviewResult = await pool.query(
  `
  SELECT COUNT(*)
  FROM interview_tracker
  WHERE user_id = $1
  `,
  [userId]
);

const resumeResult = await pool.query(
  `
  SELECT COUNT(*)
  FROM resumes
  WHERE user_id = $1
  `,
  [userId]
);
    const applications =
      applicationResult.rows;
    const dsaCount =
  Number(
    dsaResult.rows[0].count
  );

const applicationCount =
  applications.length;

const interviewCount =
  Number(
    interviewResult.rows[0].count
  );

const resumeCount =
  Number(
    resumeResult.rows[0].count
  );

    let targetRole =
      "SDE Intern";

    const roleCount = {};

    applications.forEach((app) => {
      roleCount[app.role] =
        (roleCount[app.role] || 0) + 1;
    });

    let maxCount = 0;

    for (const role in roleCount) {
      if (roleCount[role] > maxCount) {
        maxCount = roleCount[role];
        targetRole = role;
      }
    }

    let focusAreas = [];
    let plan = [];

    if (
      targetRole
        .toLowerCase()
        .includes("backend")
    ) {

      focusAreas = [
        "Backend Development",
        "DBMS",
        "Operating Systems",
        "Interview Preparation"
      ];

      plan = [
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "REST APIs",
        "DBMS",
        "Operating Systems",
        "Mock Interview"
      ];

    } else if (
      targetRole
        .toLowerCase()
        .includes("full stack")
    ) {

      focusAreas = [
        "React",
        "Node.js",
        "Projects",
        "Interview Preparation"
      ];

      plan = [
        "React",
        "JavaScript",
        "Node.js",
        "Express.js",
        "Authentication",
        "DBMS",
        "Mock Interview"
      ];

    } else {

      focusAreas = [
        "DSA",
        "DBMS",
        "Operating Systems",
        "Interview Preparation"
      ];

      plan = [
        "Arrays",
        "Strings",
        "Linked List",
        "Trees",
        "Graphs",
        "DBMS",
        "Mock Interview"
      ];
    }

  let readiness =

  dsaCount * 5 +

  applicationCount * 2 +

  interviewCount * 10 +

  resumeCount * 5;

readiness = Math.min(
  readiness,
  100
);
res.json({
  readiness,
  targetRole,
  focusAreas,
  plan
});
  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

module.exports = {
  getAdvice
};