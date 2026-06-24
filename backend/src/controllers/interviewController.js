const pool = require("../config/db");

const addInterview = async (req, res) => {
  try {
    const {
      user_id,
      company,
      round_name,
      interview_date,
      result
    } = req.body;

    const data = await pool.query(
      `
      INSERT INTO interview_tracker
      (user_id, company, round_name, interview_date, result)
      VALUES($1,$2,$3,$4,$5)
      RETURNING *
      `,
      [
        user_id,
        company,
        round_name,
        interview_date,
        result
      ]
    );

    res.status(201).json(data.rows[0]);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
};

const getInterviews = async (req, res) => {
  try {

    const userId = req.query.userId;

    const data = await pool.query(
      `
      SELECT *
      FROM interview_tracker
      WHERE user_id = $1
      ORDER BY id DESC
      `,
      [userId]
    );

    res.json(data.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }
};

const deleteInterview = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM interview_tracker WHERE id=$1",
      [id]
    );

    res.json({
      message: "Interview Deleted"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  addInterview,
  getInterviews,
  deleteInterview
};