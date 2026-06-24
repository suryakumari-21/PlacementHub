const pool = require("../config/db");

const addResume = async (req, res) => {
  try {
    const {
      user_id,
      version_name,
      file_url
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO resumes
      (user_id, version_name, file_url)
      VALUES($1,$2,$3)
      RETURNING *
      `,
      [
        user_id,
        version_name,
        file_url
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
};

const getResumes = async (req, res) => {
  try {

    const userId = req.query.userId;

    const result = await pool.query(
      `
      SELECT *
      FROM resumes
      WHERE user_id = $1
      ORDER BY id DESC
      `,
      [userId]
    );

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }
};

const deleteResume = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM resumes WHERE id=$1",
      [id]
    );

    res.json({
      message: "Resume Deleted"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  addResume,
  getResumes,
  deleteResume
};