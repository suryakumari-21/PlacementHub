const pool = require("../config/db");

const getStats = async (req, res) => {
  try {

    const userId = req.query.userId;

    const dsa = await pool.query(
      `
      SELECT COUNT(*)
      FROM dsa_progress
      WHERE user_id = $1
      `,
      [userId]
    );

    const oa = await pool.query(
      `
      SELECT COUNT(*)
      FROM oa_tracker
      WHERE user_id = $1
      `,
      [userId]
    );

    const interviews = await pool.query(
      `
      SELECT COUNT(*)
      FROM interview_tracker
      WHERE user_id = $1
      `,
      [userId]
    );

    const applications = await pool.query(
      `
      SELECT COUNT(*)
      FROM applications
      WHERE user_id = $1
      `,
      [userId]
    );

    const resumes = await pool.query(
      `
      SELECT COUNT(*)
      FROM resumes
      WHERE user_id = $1
      `,
      [userId]
    );

    res.json({
      dsa: dsa.rows[0].count,
      oa: oa.rows[0].count,
      interviews: interviews.rows[0].count,
      applications: applications.rows[0].count,
      resumes: resumes.rows[0].count
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }
};

module.exports = {
  getStats
};